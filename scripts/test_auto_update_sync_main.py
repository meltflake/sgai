#!/usr/bin/env python3
"""Unit tests for auto_update.sync_main (2026-12-19).

Run manually (same precedent as test_auto_update_launchd.py):

    cd scripts && python3 -m unittest test_auto_update_sync_main -v

The scheduled run starts in the local checkout and nothing pulled it, so
data-refresh PRs branched from a stale main. sync_main fast-forwards a clean
main and leaves every other state alone.
"""

import logging
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

import auto_update as au  # noqa: E402

LOG = logging.getLogger("test-sync-main")


def git(cwd: Path, *args: str) -> str:
    r = subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True, check=True)
    return r.stdout.strip()


def commit(cwd: Path, name: str) -> None:
    (cwd / name).write_text(name)
    git(cwd, "add", name)
    git(cwd, "commit", "-q", "-m", name)


class SyncMainTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        root = Path(self.tmp.name)
        self.origin = root / "origin.git"
        self.up = root / "upstream"
        self.local = root / "local"
        git(root, "init", "-q", "--bare", "-b", "main", str(self.origin))
        git(root, "clone", "-q", str(self.origin), str(self.up))
        for repo in (self.up,):
            git(repo, "config", "user.email", "t@example.com")
            git(repo, "config", "user.name", "t")
        commit(self.up, "a")
        git(self.up, "push", "-q", "origin", "main")
        git(root, "clone", "-q", str(self.origin), str(self.local))
        git(self.local, "config", "user.email", "t@example.com")
        git(self.local, "config", "user.name", "t")

    def tearDown(self):
        self.tmp.cleanup()

    def push_upstream(self, name: str) -> str:
        commit(self.up, name)
        git(self.up, "push", "-q", "origin", "main")
        return git(self.up, "rev-parse", "HEAD")

    def test_fast_forwards_clean_main(self):
        head = self.push_upstream("b")
        self.assertEqual(au.sync_main(LOG, cwd=self.local), "updated")
        self.assertEqual(git(self.local, "rev-parse", "HEAD"), head)

    def test_reports_current_when_nothing_new(self):
        self.assertEqual(au.sync_main(LOG, cwd=self.local), "current")

    def test_skips_other_branch(self):
        self.push_upstream("b")
        git(self.local, "checkout", "-q", "-b", "data-refresh/x")
        before = git(self.local, "rev-parse", "main")
        self.assertEqual(au.sync_main(LOG, cwd=self.local), "skipped:branch")
        self.assertEqual(git(self.local, "rev-parse", "main"), before)

    def test_skips_dirty_tree(self):
        self.push_upstream("b")
        (self.local / "a").write_text("edited")
        before = git(self.local, "rev-parse", "HEAD")
        self.assertEqual(au.sync_main(LOG, cwd=self.local), "skipped:dirty")
        self.assertEqual(git(self.local, "rev-parse", "HEAD"), before)
        self.assertEqual((self.local / "a").read_text(), "edited")

    def test_untracked_files_do_not_block(self):
        self.push_upstream("b")
        (self.local / "scratch.log").write_text("x")
        self.assertEqual(au.sync_main(LOG, cwd=self.local), "updated")

    def test_diverged_main_is_left_alone(self):
        self.push_upstream("b")
        commit(self.local, "local-only")
        before = git(self.local, "rev-parse", "HEAD")
        self.assertEqual(au.sync_main(LOG, cwd=self.local), "failed:merge")
        self.assertEqual(git(self.local, "rev-parse", "HEAD"), before)


if __name__ == "__main__":
    unittest.main()
