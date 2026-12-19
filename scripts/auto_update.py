#!/usr/bin/env python3
"""
sgai 数据自动更新 — 统一包装脚本（registry-driven）。

读取 scripts/refresh/registry.json，按 --schedule 过滤要跑的管线。
每条管线分两类：
  - python-builtin: hansard / videos（保留原 in-process scan-only 调用）
  - tsx: 新管线（voices / policies / ecosystem / github-stars / levers /
    legal-ai / talent / startups / tracker / benchmarking），通过
    `npx tsx <script>` 子进程执行；脚本在末尾 print 一行 JSON 报告，
    被本脚本捕获并汇入通知。

用法:
  python auto_update.py                              # 运行所有管线
  python auto_update.py --schedule=weekly            # 仅 schedule=weekly 的
  python auto_update.py --schedule=monthly
  python auto_update.py --only videos,policies       # 多个管线（逗号分隔）
  python auto_update.py --dry-run                    # 不发邮件、不写盘
  python auto_update.py --verbose                    # 详细输出

定期运行（推荐——一条 cron 心跳驱动所有 cadence）:
  python auto_update.py --due                        # 跑所有「已到期」的 schedule（按 state 里上次成功时间判断）
  python auto_update.py --status                     # 看每个 schedule 上次跑/是否到期/cron 是否装好
  python auto_update.py --install-cron               # 装 launchd 调度（07:50 doctor + 08:00 --due，唤醒补跑），幂等
  python auto_update.py --uninstall-cron             # 移除 launchd 调度

为什么用 --due 而不是给每个 cadence 配一条精确 cron：纯 cron 在 Mac 睡眠时会
静默跳过那一分钟的触发（比如 1 号月度刷新——合盖了就永远不跑）。--due 把 cadence
逻辑搬进脚本，按「距上次成功是否超过间隔」判断，一条每日心跳就能自愈式驱动
weekly/monthly/quarterly/half-yearly，掉电/睡眠后下次开机补跑。
"""

import argparse
import html as _html
import json
import logging
import os
import pwd
import re
import sys
import time
import traceback
from datetime import datetime, timedelta
from pathlib import Path

# ── 路径设置 ──────────────────────────────────────────────────────────────────
SCRIPT_DIR = Path(__file__).parent.resolve()
PROJECT_ROOT = SCRIPT_DIR.parent
DATA_DIR = SCRIPT_DIR / "data"
LOG_DIR = SCRIPT_DIR / "logs"
STATE_FILE = DATA_DIR / "last_scan_state.json"
REGISTRY_FILE = SCRIPT_DIR / "refresh" / "registry.json"
LOG_RETENTION_DAYS = 30
# Fallback gh credential for cron runs — see ensure_gh_token(). Lives outside
# the repo (never committed); create via `gh auth token > <file> && chmod 600`.
GH_TOKEN_FILE = Path.home() / ".config" / "sgai" / "gh-token"

# ── --due 调度间隔 ────────────────────────────────────────────────────────────
# Each schedule level maps to how often it should fire. --due reads the
# per-schedule last-success timestamp from state and runs any level whose
# elapsed time >= interval - GRACE. GRACE absorbs the gap between cron's
# 08:00 trigger and the previous run's slightly-different clock time so a
# weekly job that ran at 08:03 last Monday still fires at 08:00 this Monday.
SCHEDULE_INTERVALS = {
    "daily": timedelta(days=1),
    "weekly": timedelta(days=7),
    "monthly": timedelta(days=30),
    "quarterly": timedelta(days=91),
    "half-yearly": timedelta(days=182),
}
DUE_GRACE = timedelta(hours=12)

# ── managed crontab 标记 ──────────────────────────────────────────────────────
# install/uninstall edit only the lines between these two markers, so a
# re-install is idempotent and never clobbers the user's other cron entries.
CRON_BEGIN = "# >>> sgai auto_update (managed) >>>"
CRON_END = "# <<< sgai auto_update (managed) <<<"
DEFAULT_CRON_HOUR = 8


def load_registry() -> dict:
    """读取 scripts/refresh/registry.json。"""
    if not REGISTRY_FILE.exists():
        return {"pipelines": []}
    return json.loads(REGISTRY_FILE.read_text(encoding="utf-8"))

# 确保 scripts/ 在 sys.path 中，以便 import 子目录模块
sys.path.insert(0, str(SCRIPT_DIR))

# ── Hansard 配置 ──────────────────────────────────────────────────────────────
SPRS_API = "https://sprs.parl.gov.sg/search/getHansardTopic/"
# Per-prefix scan ranges. Tuned to actual SPRS publishing cadence:
#   oral-answer:    ~50/sitting; 80 covers ~1.5 sittings
#   written-answer: ~200/sitting; 300 covers ~1.5 sittings (was 50, missed 4× sittings)
#   budget:         only during Committee of Supply (Feb–Mar); 30 is generous
HANSARD_ORAL_RANGE = 80
HANSARD_WRITTEN_RANGE = 300
# written-answer-na: "Written Answers to Questions for Oral Answer Not Answered
# by End of Question Time". Shares the written-answer number space but is a
# separate id family — the 2026-08-04/05 sitting had 14 AI-related items here
# that the written-answer scan could never see.
HANSARD_WRITTEN_NA_RANGE = 300
HANSARD_BUDGET_RANGE = 30
# A sitting can outgrow one window (8-10 Sep 2026 used written-answer ids
# 24171..24897, ~730). If ids still exist in the last quarter of a window,
# scan the next one too; capped so a runaway id space can't loop forever.
HANSARD_MAX_WINDOWS = 5
# IDs below the high-water mark that are re-checked every scan. SPRS ids are
# not published in order (oral-answer-4241 is a 2022 record that resolved
# before the 7 Oct 2026 frontier-AI answer 4231 was published), so a
# mark-only scan misses late items for good. Already-seen ids are skipped.
HANSARD_LOOKBACK = {"oral-answer": 40, "written-answer": 150, "written-answer-na": 150, "budget": 10}
# A report id known to exist; probed before every scan. If SPRS stops
# answering (as it did 2026-08 when it started requiring the id in the JSON
# body), the scan fails loudly instead of reporting "0 new" for weeks.
HANSARD_SENTINEL_ID = "oral-answer-4156"
# Title-only keyword matching missed Q's whose title hides the AI angle
# (e.g. "Safeguards to Ensure Citizen Data Is Not Disclosed..." → about
# foreign-headquartered AI vendors). We now also scan the first
# CONTENT_SCAN_CHARS chars of the body. Bigger == catches more, but more
# false positives from substring "AI" inside other words (mitigated by
# word-boundary regex).
HANSARD_CONTENT_SCAN_CHARS = 3000

AI_TITLE_KEYWORDS = [
    r"\bartificial intelligence\b",
    r"\bAI\b",
    r"\bdeepfake",
    r"\bdata centre",
    r"\bmachine learning\b",
    r"\bGPT\b",
    r"\bgenerative\b",
    r"\bLLM\b",
    r"\bsmart nation\b",
    r"\bdigital economy\b",
    r"\bcompute\b",
    r"\brobotic",
    r"\bautonomous\b",
    r"\bcybersecurity\b",
    r"\bdata protect",
    # Added: foreign-vendor / data-sovereignty signals — title may not
    # contain "AI" but body cites AI platforms / extraterritorial reach.
    r"\bcritical information infrastructure\b",
    r"\bdata sovereignty\b",
    r"\bdata residency\b",
    r"\bCLOUD Act\b",
    r"\bagentic\b",
]

# ── 日志 ──────────────────────────────────────────────────────────────────────
def setup_logging(verbose: bool = False):
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    log_file = LOG_DIR / f"auto_update_{datetime.now().strftime('%Y-%m-%d')}.log"
    level = logging.DEBUG if verbose else logging.INFO
    logging.basicConfig(
        level=level,
        format="%(asctime)s [%(levelname)s] %(message)s",
        handlers=[
            logging.FileHandler(log_file, encoding="utf-8"),
            logging.StreamHandler(),
        ],
    )
    return logging.getLogger("auto_update")


# ── 状态管理 ──────────────────────────────────────────────────────────────────
def load_state() -> dict:
    if STATE_FILE.exists():
        return json.loads(STATE_FILE.read_text(encoding="utf-8"))
    # 默认初始状态（基于 debates.ts 中的最高 ID）
    return {
        "last_run": None,
        # Per-schedule last-success timestamp, consumed by --due. Empty on a
        # fresh state means "everything is due" → first --due run does a full sweep.
        "schedule_runs": {},
        "domains": {
            "videos": {"video_ids": []},
            "voices": {"urls": []},
            "hansard": {"max_oral_id": 4117, "max_written_id": 22056, "max_budget_id": 2937},
        },
    }


def merge_state_for_save(memory: dict, disk: dict, owned: set[str]) -> dict:
    """State to write at the end of a run.

    The dispatcher reads the state once at start. TS pipelines save their own
    domain state while it runs (videos emitted ids, voices urls, …); writing
    the start-of-run copy back erased those updates. Keep the disk copy of
    every domain except the ones this process owns (python-builtin pipelines
    that ran); top-level keys (schedule_runs, retry_pipelines) come from memory.
    """
    merged = dict(memory)
    domains = dict(disk.get("domains", {}))
    for name in owned:
        if name in memory.get("domains", {}):
            domains[name] = memory["domains"][name]
    merged["domains"] = domains
    return merged


def save_state(state: dict):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    state["last_run"] = datetime.now().isoformat()
    STATE_FILE.write_text(
        json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8"
    )


# ── 管线 1: YouTube 视频 ─────────────────────────────────────────────────────
# Removed: videos is now type=tsx + mode=auto-pr (scripts/refresh/videos/run.ts).
# The tsx pipeline chains scan (python) → emit (LLM fields + 4-language
# transcripts) → commit → PR, closing the audit-P1 "scan-only + manual emit"
# gap that lost videos twice (2026-07-07, 2026-07-28). Dispatched by
# run_tsx_pipeline() below; state lives in domains.videos.video_ids.


# ── 管线 2: MDDI 演讲 ────────────────────────────────────────────────────────
# Removed: voices is now type=tsx + mode=auto-pr (scripts/refresh/voices/run.ts).
# The tsx pipeline handles scan + fetch + translate + emit + commit + PR end-to-end
# and is dispatched by run_tsx_pipeline() below.


# ── 管线 3: 国会辩论 (轻量 API 扫描) ─────────────────────────────────────────
def matches_ai_keywords(title: str, content: str = "") -> bool:
    """Match against title plus first HANSARD_CONTENT_SCAN_CHARS of content."""
    blob = title + " " + (content[:HANSARD_CONTENT_SCAN_CHARS] if content else "")
    return any(re.search(p, blob, re.IGNORECASE) for p in AI_TITLE_KEYWORDS)


def _strip_html(html: str) -> str:
    """Cheap HTML→text for keyword matching only (no parser dependency)."""
    text = re.sub(r"<[^>]+>", " ", html)
    text = text.replace("&nbsp;", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def _sprs_post(rid: str):
    """POST getHansardTopic. SPRS (2026-08 onwards) reads the id from the JSON
    body; the query-string-only form returns 400 for every id."""
    import requests

    return requests.post(
        SPRS_API,
        params={"id": rid},
        headers={"Content-Type": "application/json"},
        json={"id": rid},
        timeout=10,
    )


def probe_sprs(logger) -> None:
    """Raise if SPRS cannot serve a known-good id (API change / outage)."""
    resp = _sprs_post(HANSARD_SENTINEL_ID)
    rh = resp.json().get("resultHTML") if resp.status_code == 200 else None
    if not rh or not rh.get("title"):
        raise RuntimeError(
            f"SPRS sentinel {HANSARD_SENTINEL_ID} returned HTTP {resp.status_code} "
            f"without a title — API changed or down; refusing to report '0 new'"
        )
    logger.info(f"SPRS 探针 OK: {HANSARD_SENTINEL_ID} → {rh['title'][:50]}")


def scan_hansard_range(prefix: str, start: int, end: int, logger) -> list[dict]:
    """扫描 SPRS API 指定 ID 范围，返回有效条目（title + content 双扫）"""
    import requests

    results = []
    for i in range(start + 1, end + 1):
        rid = f"{prefix}-{i}"
        try:
            resp = _sprs_post(rid)
            if resp.status_code != 200:
                continue
            rh = resp.json().get("resultHTML")
            if not rh or not rh.get("title"):
                continue
            title = rh["title"]
            content_text = _strip_html(rh.get("content", ""))
            date_raw = rh.get("sittingDate", "")
            results.append(
                {
                    "id": rid,
                    "title": title,
                    "date": date_raw,
                    "ai_related": matches_ai_keywords(title, content_text),
                }
            )
            logger.debug(f"  {rid}: {title[:60]}")
            time.sleep(0.3)
        except Exception as e:
            logger.debug(f"  {rid}: error — {e}")
    return results


def scan_hansard_window(prefix: str, start: int, window: int, logger) -> list[dict]:
    """scan_hansard_range, extended window by window while ids reach the tail."""
    results: list[dict] = []
    for _ in range(HANSARD_MAX_WINDOWS):
        end = start + window
        batch = scan_hansard_range(prefix, start, end, logger)
        results += batch
        top = max((int(r["id"].split("-")[-1]) for r in batch), default=start)
        if top <= end - window // 4:
            break
        logger.info(f"Hansard 扫描: {prefix} 窗口末段仍有记录，续扫 {end + 1}..{end + window}")
        start = end
    return results


def scan_with_lookback(prefix: str, max_id: int, window: int, lookback: int, seen: set[int], logger) -> list[dict]:
    """Forward window scan above max_id plus a re-check of lookback ids below
    it; drops ids in `seen` (already reported or already in debates.ts)."""
    results = scan_hansard_range(prefix, max(0, max_id - lookback), max_id, logger)
    results += scan_hansard_window(prefix, max_id, window, logger)
    out, have = [], set()
    for r in results:
        n = int(r["id"].split("-")[-1])
        if n in seen or n in have:
            continue
        have.add(n)
        out.append(r)
    return out


def _ids_in_debates() -> set[str]:
    path = PROJECT_ROOT / "src" / "data" / "debates.ts"
    if not path.exists():
        return set()
    return set(re.findall(r"id: ['\"]((?:oral-answer|written-answer(?:-na)?|budget)-\d+)['\"]", path.read_text(encoding="utf-8")))


def run_hansard(state: dict, logger) -> dict:
    hansard_state = state.setdefault("domains", {}).setdefault(
        "hansard",
        {"max_oral_id": 4117, "max_written_id": 22056, "max_budget_id": 2937},
    )
    probe_sprs(logger)
    max_oral = hansard_state["max_oral_id"]
    max_written = hansard_state["max_written_id"]
    max_budget = hansard_state.get("max_budget_id", 2937)  # default seeded from prior emit
    # seeded at the last id of the 2026-08-05 sitting (ingested manually, PR 2026-09-04)
    max_written_na = hansard_state.get("max_written_na_id", 24297)

    # Ids already reported or already in debates.ts are skipped by the lookback.
    seen_ids = set(hansard_state.get("seen_ids", [])) | _ids_in_debates()

    def seen_for(prefix: str) -> set[int]:
        pat = re.compile(rf"^{re.escape(prefix)}-(\d+)$")
        return {int(m.group(1)) for i in seen_ids if (m := pat.match(i))}

    def scan(prefix: str, mx: int, window: int) -> list[dict]:
        lb = HANSARD_LOOKBACK[prefix]
        logger.info(f"Hansard 扫描: {prefix}-{mx - lb + 1}..{mx + window}（含已过高水位的 {lb} 个回看）")
        return scan_with_lookback(prefix, mx, window, lb, seen_for(prefix), logger)

    oral_results = scan("oral-answer", max_oral, HANSARD_ORAL_RANGE)
    written_results = scan("written-answer", max_written, HANSARD_WRITTEN_RANGE)
    written_na_results = scan("written-answer-na", max_written_na, HANSARD_WRITTEN_NA_RANGE)
    budget_results = scan("budget", max_budget, HANSARD_BUDGET_RANGE)

    all_results = oral_results + written_results + written_na_results + budget_results
    ai_results = [r for r in all_results if r["ai_related"]]

    # 更新最高 ID
    def _update_max(results, current):
        m = current
        for r in results:
            try:
                m = max(m, int(r["id"].split("-")[-1]))
            except ValueError:
                pass  # cos-{ministry}-{year} ids — skip numeric bump
        return m

    new_max_oral = _update_max(oral_results, max_oral)
    new_max_written = _update_max(written_results, max_written)
    new_max_written_na = _update_max(written_na_results, max_written_na)
    new_max_budget = _update_max(budget_results, max_budget)

    logger.info(f"Hansard 扫描完成: {len(all_results)} 条新记录, {len(ai_results)} 条 AI 相关")

    return {
        "count": len(ai_results),
        "total_scanned": len(all_results),
        "scan_range": (
            f"oral {max_oral + 1}..{max_oral + HANSARD_ORAL_RANGE}, "
            f"written {max_written + 1}..{max_written + HANSARD_WRITTEN_RANGE}, "
            f"written-na {max_written_na + 1}..{max_written_na + HANSARD_WRITTEN_NA_RANGE}, "
            f"budget {max_budget + 1}..{max_budget + HANSARD_BUDGET_RANGE}"
        ),
        "items": [
            {"id": r["id"], "title": r["title"], "date": r["date"]}
            for r in ai_results
        ],
        "new_max_oral": new_max_oral,
        "new_max_written": new_max_written,
        "new_max_written_na": new_max_written_na,
        "new_max_budget": new_max_budget,
        # AI items already reported; the lookback skips them next time.
        "seen_ids": sorted(set(hansard_state.get("seen_ids", [])) | {r["id"] for r in ai_results}),
    }


# ── 邮件 ──────────────────────────────────────────────────────────────────────
def compose_email(results: dict, errors: list[str], elapsed: float) -> tuple[str, str]:
    """生成邮件标题和 HTML 正文"""
    date_str = datetime.now().strftime("%Y-%m-%d")

    # Subject: include any opened PRs first (the actionable bit), then counts.
    pr_results = [(pid, r) for pid, r in results.items() if r.get("pr_url")]
    counts = []
    for pid, r in results.items():
        c = r.get("count", 0) or 0
        if c > 0:
            counts.append(f"{pid} +{c}")
    if errors:
        counts.append(f"{len(errors)} failed")
    summary = ", ".join(counts) if counts else "no new data"
    if pr_results:
        subject = f"[sgai] data-refresh {date_str}: {summary} — review {len(pr_results)} PR(s)"
    else:
        subject = f"[sgai] data-refresh {date_str}: {summary}"

    lines = [f"<h2>sgai data-refresh — {date_str}</h2>"]

    # PR-aware section first (actionable).
    if pr_results:
        lines.append("<h3>📬 PRs awaiting review</h3><ul>")
        for pid, r in pr_results:
            url = r.get("pr_url")
            branch = r.get("branch", "?")
            lines.append(
                f"  <li><strong>{pid}</strong> +{r.get('count', 0)} · branch <code>{branch}</code> · "
                f"<a href='{url}'>{url}</a></li>"
            )
        lines.append("</ul>")

    # Per-pipeline blocks.
    # videos + voices are tsx auto-pr pipelines now — rendered by the
    # generic tsx block at the bottom (the PR link is the action).

    if "hansard" in results:
        r = results["hansard"]
        total = r.get("total_scanned", 0)
        lines.append(f"<h3>国会辩论: {r.get('count', 0)} 条 AI 相关 (共扫描 {total} 条)</h3>")
        if r.get("items"):
            lines.append("<ul>")
            for d in r["items"]:
                lines.append(f"  <li>[{d.get('date','?')}] {d.get('id','?')}: {d.get('title','?')}</li>")
            lines.append("</ul>")
        elif not r.get("error"):
            lines.append(f"<p>无新内容 (扫描范围: {r.get('scan_range','N/A')})</p>")

    # New tsx pipelines block (no items detail; PR link is the action).
    for pid, r in results.items():
        if pid == "hansard":
            continue
        c = r.get("count", 0) or 0
        f = r.get("failures", 0) or 0
        err = r.get("error")
        if err:
            # <pre> (not <p>): the signal is now multi-line (eval summary
            # block + stderr tail) and may contain angle brackets from TS
            # error messages — escape it, and html_to_markdown converts the
            # block to a fenced ``` region that GitHub renders verbatim.
            lines.append(f"<h3>[{pid}] ⚠ failed</h3><pre>{_html.escape(str(err))}</pre>")
        elif r.get("pr_url"):
            lines.append(f"<h3>[{pid}] {c} new entries · PR opened · {f} failures</h3>")
        else:
            lines.append(f"<h3>[{pid}] {c} new entries · {f} failures</h3>")

    if errors:
        lines.append("<h3>错误</h3>")
        for e in errors:
            # <pre> per error, not <li>: multi-line signals collapse into an
            # unreadable run-on inside a list item.
            lines.append(f"<pre>{_html.escape(str(e))}</pre>")

    lines.append(f"<hr><p>运行耗时: {elapsed:.0f}s | 错误: {len(errors)} 个</p>")
    return subject, "\n".join(lines)


def ensure_user_env(logger) -> None:
    """Fill USER for every child process when the environment lacks it.

    cron starts jobs with LOGNAME and HOME but without USER (`man 5
    crontab`). The claude CLI resolves its keychain credential through
    $USER, so under cron it answered "Not logged in · Please run /login"
    although the login keychain held a valid token. Every LLM-backed
    pipeline (videos daily, voices / reg-lookahead weekly, research-digest
    monthly, evals) failed at the auth preflight from 2026-10-02 to
    2026-10-16; the non-LLM ones (github-stars, jobs-index) kept working,
    which hid the pattern. scripts/lib/llm.ts claudeEnv() applies the same
    fallback for pipelines started by hand; this covers `gh`, python and
    anything else the dispatcher spawns.
    """
    if os.environ.get("USER"):
        return
    name = os.environ.get("LOGNAME") or pwd.getpwuid(os.getuid()).pw_name
    os.environ["USER"] = name
    logger.info(f"USER 未设置，已按进程属主注入 USER={name}（claude CLI 靠它定位 keychain 凭证）")


def ensure_gh_token(logger) -> None:
    """Inject GH_TOKEN from GH_TOKEN_FILE when the environment doesn't have one.

    `gh auth login` stores its token in the macOS keychain, which is
    unavailable to cron during locked-screen / no-login-session windows —
    every `gh` call then fails with 401 and notifications are silently lost
    (audit 2026-07-07 #16: the 07-07 videos scan found 3 candidates but the
    issue never opened). Reading the token from a chmod-600 file removes the
    keychain dependency entirely.

    Setting os.environ here covers every child process: `gh issue create`
    (this script), `gh pr create` (scripts/lib/auto-commit.ts via tsx
    pipelines), and `git push` (credential helper is `gh auth git-credential`,
    which also honours GH_TOKEN).

    Create the file with:  gh auth token > ~/.config/sgai/gh-token
                           chmod 600 ~/.config/sgai/gh-token
    (or put a fine-grained PAT with repo+issues permissions in it — see
    scripts/SETUP.md §3.)
    """
    if os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN"):
        return
    try:
        token = GH_TOKEN_FILE.read_text(encoding="utf-8").strip()
    except OSError:
        logger.warning(
            f"⚠ GH_TOKEN 未设置且 {GH_TOKEN_FILE} 不存在——锁屏/无登录会话时段 "
            f"gh 会 401，通知会静默丢失。修复: gh auth token > {GH_TOKEN_FILE} "
            f"&& chmod 600 {GH_TOKEN_FILE}（详见 scripts/SETUP.md §3）"
        )
        return
    if not token:
        logger.warning(f"⚠ {GH_TOKEN_FILE} 为空，跳过 GH_TOKEN 注入。")
        return
    os.environ["GH_TOKEN"] = token
    logger.info(f"GH_TOKEN 已从 {GH_TOKEN_FILE} 注入（gh/git 不再依赖 keychain）")


def notify_via_github_issue(title: str, body: str, logger, labels: list[str] | None = None) -> bool:
    """通过 `gh issue create` 开 GitHub Issue 通知（assigned to @me）。

    取代旧的 SMTP 邮件路径——cron-running user 的 GitHub 通知（邮件 / web）会自动收到。
    `gh` CLI 需已认证：环境有 GH_TOKEN（cron 路径，见 ensure_gh_token），
    或 `gh auth login` keychain 凭据（交互式路径）。
    """
    import subprocess

    args = ["gh", "issue", "create", "--title", title, "--body", body, "--assignee", "@me"]
    for label in labels or []:
        args.extend(["--label", label])

    try:
        result = subprocess.run(
            args, cwd=PROJECT_ROOT, capture_output=True, text=True, encoding="utf-8"
        )
    except FileNotFoundError:
        logger.error("`gh` CLI 未安装；无法发通知。`brew install gh && gh auth login`")
        return False

    if result.returncode != 0:
        logger.error(f"gh issue create 失败: {result.stderr.strip()[:300]}")
        return False
    url = result.stdout.strip().splitlines()[-1] if result.stdout.strip() else ""
    if url:
        logger.info(f"已开 GitHub issue: {url}")
    return True


def html_to_markdown(html: str) -> str:
    """非常 lightweight 的 HTML → Markdown 转换，仅覆盖 compose_email 用到的标签。"""
    import re as _re

    s = html

    # <pre> FIRST, stashed behind placeholders: the content is an escaped
    # error signal that may contain <angle-bracket> fragments the generic
    # tag-stripper below would otherwise eat, and its newlines must survive
    # to render as a fenced block on GitHub. DOTALL because the signal is
    # multi-line (the old <p> rule silently failed to match it at all).
    pre_blocks: list[str] = []

    def _stash_pre(m: "_re.Match[str]") -> str:
        pre_blocks.append(m.group(1))
        return f"\n\x00PRE{len(pre_blocks) - 1}\x00\n"

    s = _re.sub(r"<pre>(.*?)</pre>", _stash_pre, s, flags=_re.DOTALL)

    s = _re.sub(r"<h2>(.*?)</h2>", r"## \1\n", s)
    s = _re.sub(r"<h3>(.*?)</h3>", r"### \1\n", s)
    s = _re.sub(r"<p[^>]*>(.*?)</p>", r"\1\n", s, flags=_re.DOTALL)
    s = _re.sub(r"<ul>", "", s)
    s = _re.sub(r"</ul>", "\n", s)
    s = _re.sub(r"<li[^>]*>(.*?)</li>", r"- \1", s)
    s = _re.sub(r"<a href=['\"]([^'\"]+)['\"]>([^<]+)</a>", r"[\2](\1)", s)
    s = _re.sub(r"<strong>(.*?)</strong>", r"**\1**", s)
    s = _re.sub(r"<code>(.*?)</code>", r"`\1`", s)
    s = _re.sub(r"<hr>", "---", s)
    s = _re.sub(r"<[^>]+>", "", s)
    s = _re.sub(r"\n{3,}", "\n\n", s)

    for i, block in enumerate(pre_blocks):
        fenced = "```\n" + _html.unescape(block).strip("\n") + "\n```"
        s = s.replace(f"\x00PRE{i}\x00", fenced)

    return s.strip()


# ── 日志清理 ──────────────────────────────────────────────────────────────────
def cleanup_old_logs(logger):
    cutoff = datetime.now() - timedelta(days=LOG_RETENTION_DAYS)
    count = 0
    for f in LOG_DIR.glob("auto_update_*.log"):
        try:
            date_str = f.stem.replace("auto_update_", "")
            file_date = datetime.strptime(date_str, "%Y-%m-%d")
            if file_date < cutoff:
                f.unlink()
                count += 1
        except (ValueError, OSError):
            pass
    if count:
        logger.info(f"清理了 {count} 个过期日志文件")


# ── 失败信号提取 ──────────────────────────────────────────────────────────────
# npm writes notice/warn/fund chatter to stderr on virtually every command
# (the bogus pnpm-only `shamefully-hoist` key in .npmrc makes at least one
# warn line a certainty). Three generations of this bug (#134 → #137 fix,
# #138 → #139 fix, #162/#165) all came from that chatter crowding the real
# error out of the issue body.
NPM_NOISE_PREFIXES = ("npm warn", "npm notice", "npm fund", "npm err!")

# Environment for tsx subprocesses: silence npm's own chatter at the source.
# Inherited by the nested `npx` children that run-all.ts spawns with
# stdio:'inherit', which is the interleaving path a stderr filter can't
# reliably win against.
NPM_QUIET_ENV = {
    "NPM_CONFIG_UPDATE_NOTIFIER": "false",
    "NO_UPDATE_NOTIFIER": "1",
    "NPM_CONFIG_LOGLEVEL": "error",
    "NPM_CONFIG_FUND": "false",
}

EVAL_SUMMARY_MARKER = "=== Eval Summary ==="
ERROR_HEADER_RE = re.compile(r"^\s*(?:Uncaught )?(?:[A-Z]\w*)?Error(?: \[\w+\])?: ")


def extract_failure_signal(returncode: int, stdout: str, stderr: str) -> str:
    """Distill a failed subprocess's output down to what a human must see.

    Rules (each one is the fix for a past regression):
    - stdout is harvested UNCONDITIONALLY. Evals print their verdict to
      stdout (`=== Eval Summary ===` block, run-all.ts); issue #165 happened
      because the stdout fallback was gated on stderr being empty and one
      surviving `npm notice` line suppressed it.
    - stderr drops npm notice/warn/fund noise lines, then keeps the tail.
      When stderr holds a Node `Error:` header, keep from that header on
      and trim the stack to 2 frames (#333-#338 lost the header).
    - The combined signal is TAIL-sliced ([-1500:]), never head-sliced —
      real errors live at the end of the stream ([:300] hid them).
    """
    parts: list[str] = []

    stdout_lines = [ln for ln in stdout.splitlines() if ln.strip()]
    marker_idx = None
    for i, ln in enumerate(stdout_lines):
        if EVAL_SUMMARY_MARKER in ln:
            marker_idx = i  # keep the LAST occurrence
    if marker_idx is not None:
        parts.append("\n".join(stdout_lines[marker_idx:]))
    elif stdout_lines:
        signal_lines = [ln for ln in stdout_lines if "FAIL" in ln or "Error" in ln or "error" in ln]
        parts.append("\n".join((signal_lines or stdout_lines)[-5:]))

    stderr_lines = [
        ln
        for ln in stderr.splitlines()
        if ln.strip() and not ln.lstrip().lower().startswith(NPM_NOISE_PREFIXES)
    ]
    if stderr_lines:
        # A thrown Node Error prints its header line, a multi-line message,
        # then the stack. Keep from the last header on and trim the stack,
        # or a plain last-10 cut drops the header (#333-#338).
        header_idx = None
        for i, ln in enumerate(stderr_lines):
            if ERROR_HEADER_RE.match(ln):
                header_idx = i
        if header_idx is None:
            parts.append("\n".join(stderr_lines[-10:]))
        else:
            kept: list[str] = []
            frames = 0
            for ln in stderr_lines[header_idx:]:
                if ln.lstrip().startswith("at "):
                    frames += 1
                    if frames > 2:
                        continue
                kept.append(ln)
            parts.append("\n".join(kept))

    signal = "\n".join(p for p in parts if p).strip()
    return f"exit {returncode}: {signal[-1500:]}"


# ── 主流程 ────────────────────────────────────────────────────────────────────
def run_tsx_pipeline(pipeline: dict, logger, dry_run: bool = False) -> dict:
    """运行一条 type=tsx 管线（subprocess npx tsx <script>）。

    新管线在 stdout 末尾 print 一行 JSON 报告（{domain, added/changed, pr_url, ...}）。
    本函数捕获最后一个有效 JSON 行，转成 results 字典。其他 stdout 直接转发到日志。
    """
    import subprocess

    script = pipeline.get("script")
    extra_args = pipeline.get("args", []) or []
    if not script:
        return {"count": 0, "items": [], "error": "registry entry missing script"}

    cmd = ["npx", "tsx", script, *extra_args]
    # Propagate --dry-run into the tsx subprocess. Without this, a top-level
    # --dry-run only suppressed this script's own email/issue (see main below)
    # while the tsx pipeline still ran scan→emit→commit→push→PR — which opened
    # an accidental PR on 2026-06-28. Every tsx run.ts honours --dry-run
    # (CLAUDE.md "添加新管线" requires --dry-run / --limit / --no-commit / --no-push).
    if dry_run and "--dry-run" not in cmd:
        cmd.append("--dry-run")
    logger.info(f"  [{pipeline['id']}] $ {' '.join(cmd)}")
    proc = subprocess.run(
        cmd,
        cwd=PROJECT_ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        env={
            **os.environ,
            **NPM_QUIET_ENV,
            # Let tsx pipelines reuse this interpreter for their nested python
            # scans (videos scan needs the venv's requests/feedparser; a bare
            # `python3` under cron resolves to the system python and silently
            # fails — see scripts/refresh/videos/run.ts resolveScanPython()).
            "SGAI_PIPELINE_PYTHON": sys.executable,
        },
    )
    if proc.stdout:
        for line in proc.stdout.splitlines():
            logger.info(f"    | {line}")
    if proc.stderr:
        for line in proc.stderr.splitlines():
            logger.debug(f"    | err: {line}")
    if proc.returncode != 0:
        return {
            "count": 0,
            "items": [],
            "error": extract_failure_signal(proc.returncode, proc.stdout, proc.stderr),
        }

    # Find last JSON line in stdout
    last_json = None
    for line in proc.stdout.splitlines():
        s = line.strip()
        if s.startswith("{") and s.endswith("}"):
            try:
                last_json = json.loads(s)
            except json.JSONDecodeError:
                continue
    if not last_json:
        # 干净退出 (exit 0) 但没打 JSON report = 零结果早退（候选全被质量闸门
        # 丢弃等）。这不是失败——真崩溃会以非零 exit code 走上面的分支。
        # 2026-07-06/07-12 两轮跑批把 5 条健康管线误报成 "⚠ failed"，与真失败
        # 无法区分，此处放行。（run-template.ts 现在所有路径都打 JSON，
        # 自有 run.ts 的旧管线零结果路径仍可能不打——同样适用本契约。）
        return {"count": 0, "items": [], "note": "zero-result exit (no JSON report)"}

    count = last_json.get("added", last_json.get("changed", 0)) or 0
    items = []
    if last_json.get("pr_url"):
        items.append({
            "title": f"PR opened",
            "url": last_json.get("pr_url"),
            "branch": last_json.get("branch"),
        })
    return {
        "count": count,
        "items": items,
        "pr_url": last_json.get("pr_url"),
        "branch": last_json.get("branch"),
        "failures": last_json.get("failures", 0),
    }


# ── --due 调度判定 ────────────────────────────────────────────────────────────
def registry_schedules(registry: dict) -> set[str]:
    """Schedules that at least one registry pipeline actually uses."""
    return {e.get("schedule") for e in registry.get("pipelines", []) if e.get("schedule")}


def compute_due_schedules(registry: dict, state: dict, now: datetime | None = None) -> set[str]:
    """Schedules whose elapsed-since-last-success >= interval - grace.

    A schedule that has never run (no entry in state.schedule_runs) is always due.
    """
    now = now or datetime.now()
    runs = state.get("schedule_runs", {})
    due = set()
    for sched in registry_schedules(registry):
        interval = SCHEDULE_INTERVALS.get(sched)
        if interval is None:
            continue  # unknown schedule label — leave it to explicit --schedule
        last = runs.get(sched)
        if not last:
            due.add(sched)
            continue
        try:
            last_dt = datetime.fromisoformat(last)
        except ValueError:
            due.add(sched)
            continue
        if now - last_dt >= interval - DUE_GRACE:
            due.add(sched)
    return due


def record_schedule_runs(state: dict, schedules: set[str]):
    """Stamp the given schedule levels as having just succeeded (for --due math)."""
    if not schedules:
        return
    runs = state.setdefault("schedule_runs", {})
    stamp = datetime.now().isoformat()
    for s in schedules:
        runs[s] = stamp


# ── checkout 卫生 ─────────────────────────────────────────────────────────────
def _git_current_branch() -> str:
    """当前 checkout 的分支名（detached/失败返回 ''）。"""
    import subprocess

    r = subprocess.run(
        ["git", "rev-parse", "--abbrev-ref", "HEAD"],
        cwd=PROJECT_ROOT,
        capture_output=True,
        text=True,
    )
    return r.stdout.strip() if r.returncode == 0 else ""


def _restore_checkout(branch: str, logger):
    """把 checkout 恢复到 `branch`（管线跑完停在自己的 data-refresh 分支上）。

    不恢复的话：(1) 串行跑批时下一条管线从上一条的分支切分支——PR 互相夹带
    （2026-07-12 全量跑实测，5 个 PR 堆叠）；(2) 整轮跑完 checkout 留在最后
    一个管线分支，第二天 cron 从错误分支跑（audit 2026-07-07 #16 同款）。
    恢复失败只 warning 不抛——脏工作树等场景下宁可留现场也别毁掉数据。
    """
    import subprocess

    current = _git_current_branch()
    if not branch or not current or current == branch:
        return
    r = subprocess.run(
        ["git", "checkout", branch],
        cwd=PROJECT_ROOT,
        capture_output=True,
        text=True,
    )
    if r.returncode == 0:
        logger.info(f"  checkout 已从 {current} 恢复到 {branch}")
    else:
        logger.warning(f"⚠ checkout 无法从 {current} 恢复到 {branch}: {r.stderr.strip()[:200]}")


def sync_main(logger, cwd: Path = PROJECT_ROOT) -> str:
    """Fast-forward the local main to origin/main before a run.

    launchd starts the run in the local checkout and nothing pulled it, so
    every data-refresh PR branched from a stale main (2026-12-19: the Mac
    was one release behind). Only a clean main is moved, and only by a
    fast-forward; any other state is left as it is and logged.
    Returns one of: updated, current, skipped:<reason>, failed:<step>.
    """
    import subprocess

    def git(*args: str) -> "subprocess.CompletedProcess[str]":
        return subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True)

    branch = git("rev-parse", "--abbrev-ref", "HEAD").stdout.strip()
    if branch != "main":
        logger.warning(f"⚠ 未更新 main：当前在分支 {branch or '?'}")
        return "skipped:branch"
    if git("status", "--porcelain", "--untracked-files=no").stdout.strip():
        logger.warning("⚠ 未更新 main：有未提交的改动")
        return "skipped:dirty"
    before = git("rev-parse", "HEAD").stdout.strip()
    r = git("fetch", "--quiet", "origin", "main")
    if r.returncode != 0:
        logger.warning(f"⚠ 未更新 main：git fetch 失败 {r.stderr.strip()[:200]}")
        return "failed:fetch"
    r = git("merge", "--ff-only", "--quiet", "origin/main")
    if r.returncode != 0:
        logger.warning(f"⚠ 未更新 main：无法快进 {r.stderr.strip()[:200]}")
        return "failed:merge"
    after = git("rev-parse", "HEAD").stdout.strip()
    if after == before:
        logger.info("main 已是最新")
        return "current"
    logger.info(f"main 已更新 {before[:7]} → {after[:7]}")
    return "updated"


# ── 管线选择 + 运行（normal / --schedule / --due 共用）─────────────────────────
def select_pipelines(registry: dict, schedules: set[str] | None, only_set: set[str] | None) -> list[dict]:
    """Filter registry entries by schedule set (None = all) and an optional id allowlist."""
    selected = []
    for entry in registry.get("pipelines", []):
        if only_set is not None and entry["id"] not in only_set:
            continue
        if schedules is not None and entry.get("schedule") not in schedules:
            continue
        selected.append(entry)
    return selected


def next_retry_list(previous: set[str], results: dict, registry: dict) -> list[str]:
    """Pipelines to re-run on the next --due regardless of schedule.

    A schedule is stamped done after its run even when some of its pipelines
    failed (2026-10-07: policies / ecosystem / research-digest died on a
    Claude login error and would not have retried until November). Failed
    pipelines are queued here instead; a success clears the entry. Re-stamping
    is per pipeline, so the rest of a weekly batch does not rerun (and open a
    second PR) just because one member failed. 'issue-on-fail' pipelines
    (evals) report by failing, so they are never queued.
    """
    mode = {e["id"]: e.get("mode") for e in registry.get("pipelines", [])}
    out = set(previous)
    for pid, r in results.items():
        if r.get("error") and mode.get(pid) != "issue-on-fail":
            out.add(pid)
        elif not r.get("error"):
            out.discard(pid)
    return sorted(p for p in out if p in mode)


def add_retries(selected: list[dict], registry: dict, retry_ids: set[str]) -> list[dict]:
    """Append queued retry pipelines that the schedule did not already select."""
    have = {e["id"] for e in selected}
    extra = [e for e in registry.get("pipelines", []) if e["id"] in retry_ids and e["id"] not in have]
    return selected + extra


def run_pipelines(selected: list[dict], state: dict, logger, dry_run: bool) -> tuple[dict, list[str]]:
    """Run the selected pipelines, returning (results, errors)."""
    results: dict = {}
    errors: list[str] = []
    start_branch = _git_current_branch()
    if start_branch and start_branch != "main":
        logger.warning(f"⚠ checkout 起点是 {start_branch}（不是 main）——管线读到的数据可能不是线上真相")
    for entry in selected:
        pid = entry["id"]
        ptype = entry.get("type")
        try:
            if ptype == "python-builtin":
                if pid == "hansard":
                    hansard_result = run_hansard(state, logger)
                    results["hansard"] = hansard_result
                    state["domains"]["hansard"]["max_oral_id"] = hansard_result["new_max_oral"]
                    state["domains"]["hansard"]["max_written_id"] = hansard_result["new_max_written"]
                    state["domains"]["hansard"]["max_written_na_id"] = hansard_result["new_max_written_na"]
                    state["domains"]["hansard"]["max_budget_id"] = hansard_result["new_max_budget"]
                    state["domains"]["hansard"]["seen_ids"] = hansard_result["seen_ids"]
                else:
                    raise RuntimeError(f"unknown python-builtin pipeline id: {pid}")
            elif ptype == "tsx":
                results[pid] = run_tsx_pipeline(entry, logger, dry_run=dry_run)
            else:
                raise RuntimeError(f"unknown pipeline type: {ptype}")
        except Exception as e:
            logger.error(f"管线 [{pid}] 失败: {e}")
            logger.debug(traceback.format_exc())
            errors.append(f"{pid}: {e}")
            results[pid] = {"count": 0, "items": [], "error": str(e)}
        # run_tsx_pipeline reports a non-zero child exit inside its result dict
        # instead of raising, so it never reached `errors` — a failing
        # issue-on-fail pipeline (e.g. evals-monthly on 2026-07-01) was logged
        # as "无错误" and the GitHub issue was silently skipped. Surface it.
        result_error = results.get(pid, {}).get("error") if isinstance(results.get(pid), dict) else None
        if result_error and f"{pid}: {result_error}" not in errors:
            errors.append(f"{pid}: {result_error}")
        # 管线的 autoCommit 停在自己的 data-refresh 分支上——立刻恢复，
        # 让下一条管线（和明天的 cron）从跑批起点分支开始。
        _restore_checkout(start_branch, logger)
    return results, errors


# ── managed crontab 自管理 ────────────────────────────────────────────────────
def _read_crontab() -> str:
    """Current user crontab text ('' if none / not yet created)."""
    import subprocess

    r = subprocess.run(["crontab", "-l"], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else ""


def _write_crontab(content: str):
    import subprocess

    body = content.rstrip("\n") + "\n" if content.strip() else ""
    r = subprocess.run(["crontab", "-"], input=body, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"crontab write failed: {r.stderr.strip()}")


def _strip_managed_block(content: str) -> str:
    """Drop everything between CRON_BEGIN/CRON_END (inclusive), keep the rest."""
    out, skip = [], False
    for ln in content.splitlines():
        if ln.strip() == CRON_BEGIN:
            skip = True
            continue
        if ln.strip() == CRON_END:
            skip = False
            continue
        if not skip:
            out.append(ln)
    return "\n".join(out).strip("\n")


def _probe_builtin_deps() -> list[str]:
    """Which deps the hansard/videos builtin scans need but the current
    interpreter (= the one cron will use) can't import."""
    import importlib.util

    missing = []
    for mod in ("requests", "feedparser", "bs4"):
        if importlib.util.find_spec(mod) is None:
            missing.append(mod)
    return missing


# ── launchd 调度（2026-10-21 起取代 crontab）─────────────────────────────────
# cron runs outside the user's login session: the login keychain (where the
# claude CLI keeps its login since 2026-10-01) is not on its search list, so
# every LLM pipeline reported "Not logged in". cron also never runs a job that
# was missed while the Mac slept (10-19 / 10-20 had no run at all). A user
# LaunchAgent runs inside the login session and fires a missed
# StartCalendarInterval job on wake. docs/20261021-launchd-schedule.md.
LAUNCH_AGENTS_DIR = Path.home() / "Library" / "LaunchAgents"
LAUNCHD_JOBS = {
    "pipeline": "com.sgai.auto-update",
    "doctor": "com.sgai.doctor",
}


def build_launchd_plist(job: str, hour: int = DEFAULT_CRON_HOUR, path: str | None = None) -> bytes:
    """plist for one LaunchAgent. 'pipeline' runs --due at hour:00, 'doctor'
    the pre-flight 10 minutes earlier. No RunAtLoad: loading the agent (on
    install or login) must not start a run from whatever branch is checked
    out. A run missed during sleep fires on wake; a day missed while the Mac
    was off is caught up by the next --due."""
    import plistlib

    log = str(LOG_DIR / "cron.log")
    if job == "pipeline":
        args = [sys.executable, str(SCRIPT_DIR / "auto_update.py"), "--due"]
        when = {"Hour": hour, "Minute": 0}
    elif job == "doctor":
        args = ["/bin/bash", str(SCRIPT_DIR / "doctor-cron.sh")]
        when = {"Hour": hour - 1, "Minute": 50}
    else:
        raise ValueError(f"unknown launchd job: {job}")
    plist = {
        "Label": LAUNCHD_JOBS[job],
        "ProgramArguments": args,
        "WorkingDirectory": str(PROJECT_ROOT),
        "StartCalendarInterval": when,
        "EnvironmentVariables": {"PATH": path or os.environ.get("PATH", "/usr/local/bin:/usr/bin:/bin")},
        "StandardOutPath": log,
        "StandardErrorPath": log,
    }
    return plistlib.dumps(plist)


def strip_legacy_cron(content: str) -> str:
    """Drop the managed crontab block and the doctor-cron line; keep the rest."""
    kept = [ln for ln in _strip_managed_block(content).splitlines() if "doctor-cron.sh" not in ln]
    return "\n".join(kept).strip("\n")


def _launchctl(*args: str) -> "subprocess.CompletedProcess[str]":
    import subprocess

    return subprocess.run(["launchctl", *args], capture_output=True, text=True)


def launchd_loaded(label: str) -> bool:
    return _launchctl("print", f"gui/{os.getuid()}/{label}").returncode == 0


def cmd_install_cron(logger, hour: int = DEFAULT_CRON_HOUR):
    """Install the two LaunchAgents (idempotent) and remove the legacy cron lines."""
    LAUNCH_AGENTS_DIR.mkdir(parents=True, exist_ok=True)
    domain = f"gui/{os.getuid()}"
    for job, label in LAUNCHD_JOBS.items():
        plist_path = LAUNCH_AGENTS_DIR / f"{label}.plist"
        plist_path.write_bytes(build_launchd_plist(job, hour))
        _launchctl("bootout", f"{domain}/{label}")
        # bootout returns before the job is gone; bootstrap then fails with
        # "Bootstrap failed: 5" (seen 2026-10-21). Wait for the unload.
        for _ in range(50):
            if not launchd_loaded(label):
                break
            time.sleep(0.1)
        r = _launchctl("bootstrap", domain, str(plist_path))
        if r.returncode != 0:
            raise RuntimeError(f"launchctl bootstrap {label} failed: {r.stderr.strip()}")
        logger.info(f"✅ LaunchAgent {label} → {plist_path}")
    existing = _read_crontab()
    cleaned = strip_legacy_cron(existing)
    if cleaned != existing.strip("\n"):
        _write_crontab(cleaned)
        logger.info("🧹 已移除旧的 sgai crontab 行（managed 块 + doctor-cron）")
    logger.info(f"   每天 {hour - 1:02d}:50 doctor、{hour:02d}:00 --due；睡眠错过的会在唤醒后补跑")
    missing = _probe_builtin_deps()
    if missing:
        logger.warning(
            f"⚠ 当前解释器缺 {', '.join(missing)}——hansard/videos 会失败。"
            f"\n    请改用带依赖的 venv 重装：~/.venvs/sgai/bin/python scripts/auto_update.py --install-cron"
        )


def cmd_uninstall_cron(logger):
    domain = f"gui/{os.getuid()}"
    for label in LAUNCHD_JOBS.values():
        _launchctl("bootout", f"{domain}/{label}")
        (LAUNCH_AGENTS_DIR / f"{label}.plist").unlink(missing_ok=True)
        logger.info(f"🧹 已移除 LaunchAgent {label}")
    existing = _read_crontab()
    cleaned = strip_legacy_cron(existing)
    if cleaned != existing.strip("\n"):
        _write_crontab(cleaned)


def cmd_status(registry: dict, state: dict, logger):
    now = datetime.now()
    runs = state.get("schedule_runs", {})
    due = compute_due_schedules(registry, state, now)
    print(f"last full run : {state.get('last_run') or '(never)'}")
    print(f"{'schedule':<14}{'last success':<22}{'interval':<10}{'due now?'}")
    print("-" * 54)
    for sched in sorted(registry_schedules(registry)):
        last = runs.get(sched) or "(never)"
        if last != "(never)":
            last = last[:19].replace("T", " ")
        iv = SCHEDULE_INTERVALS.get(sched)
        iv_s = f"{iv.days}d" if iv else "?"
        print(f"{sched:<14}{last:<22}{iv_s:<10}{'YES' if sched in due else 'no'}")
    print("-" * 54)
    for label in LAUNCHD_JOBS.values():
        print(f"launchd {label}: {'loaded' if launchd_loaded(label) else 'NOT loaded (run --install-cron)'}")
    if CRON_BEGIN in _read_crontab():
        print("legacy crontab block: still present — run --install-cron to migrate")
    token_ok = bool(os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")) or (
        GH_TOKEN_FILE.exists() and GH_TOKEN_FILE.read_text(encoding="utf-8").strip() != ""
    )
    print(
        f"gh token (cron): {'OK' if token_ok else f'MISSING — gh auth token > {GH_TOKEN_FILE} && chmod 600 {GH_TOKEN_FILE}'}"
    )
    if due:
        print(f"\n→ `--due` would now run: {', '.join(sorted(due))}")
    else:
        print("\n→ nothing due right now.")


def main():
    parser = argparse.ArgumentParser(description="sgai 数据自动更新 (registry-driven)")
    parser.add_argument("--dry-run", action="store_true", help="不发邮件、不写盘、不开 PR（透传 --dry-run 给 tsx 子管线）")
    parser.add_argument("--only", help="只运行指定管线（逗号分隔；如 videos,policies）")
    parser.add_argument(
        "--schedule",
        choices=["daily", "weekly", "monthly", "quarterly", "half-yearly", "all"],
        default="all",
        help="仅运行匹配此 schedule 的管线",
    )
    parser.add_argument("--verbose", action="store_true", help="详细输出")
    parser.add_argument(
        "--due",
        action="store_true",
        help="跑所有「已到期」的 schedule（按 state 里上次成功时间判断）——cron 心跳用这个",
    )
    parser.add_argument("--status", action="store_true", help="打印每个 schedule 的到期状态 + cron 安装情况后退出")
    parser.add_argument("--install-cron", action="store_true", help="安装 launchd 调度（07:50 doctor、08:00 --due，唤醒补跑），并移除旧 crontab 行；幂等")
    parser.add_argument("--uninstall-cron", action="store_true", help="移除 launchd 调度（及旧 crontab 行）")
    parser.add_argument(
        "--cron-hour", type=int, default=DEFAULT_CRON_HOUR, help=f"--install-cron 的触发小时（默认 {DEFAULT_CRON_HOUR}）"
    )
    args = parser.parse_args()

    # 切换工作目录到脚本所在位置
    os.chdir(SCRIPT_DIR)

    logger = setup_logging(args.verbose)

    # cron 无 keychain 会话时 gh 会 401——启动即注入 GH_TOKEN，覆盖本进程和
    # 全部子进程（gh issue create / gh pr create / git push）。
    ensure_user_env(logger)
    ensure_gh_token(logger)

    # ── 管理类子命令（不跑管线，处理完即退出）──
    registry = load_registry()
    if args.status:
        cmd_status(registry, load_state(), logger)
        return
    if args.install_cron:
        cmd_install_cron(logger, hour=args.cron_hour)
        return
    if args.uninstall_cron:
        cmd_uninstall_cron(logger)
        return

    logger.info("=" * 50)
    logger.info("AISG 数据自动更新开始")
    logger.info("=" * 50)

    # Pipelines run the code and data of the local checkout. Bring main up to
    # date first; the registry is read again so a new pipeline list applies.
    if not args.dry_run:
        sync_main(logger)
        registry = load_registry()

    state = load_state()
    start_time = time.time()

    only_set = None
    if args.only:
        only_set = {s.strip() for s in args.only.split(",") if s.strip()}

    # ── 决定本次驱动哪些 schedule ──
    #   --due       → state 里到期的那些（cron 心跳路径）
    #   --schedule  → 指定那一个
    #   都没给       → 全部（None = 不按 schedule 过滤）
    if args.due:
        driven = compute_due_schedules(registry, state)
        retry_ids = set(state.get("retry_pipelines", []))
        if not driven and not retry_ids:
            logger.info("✅ 没有到期的 schedule，本次 --due 无事可做。")
            return
        logger.info(f"--due 到期 schedule: {sorted(driven)}")
        if retry_ids:
            logger.info(f"--due 重试上次失败的管线: {sorted(retry_ids)}")
        schedules: set[str] | None = driven
    elif args.schedule != "all":
        schedules = {args.schedule}
    else:
        schedules = None

    selected = select_pipelines(registry, schedules, only_set)
    if args.due:
        selected = add_retries(selected, registry, retry_ids)
    logger.info(f"已选 {len(selected)} 条管线: {[e['id'] for e in selected]}")

    # ── 运行各管线 ──
    results, errors = run_pipelines(selected, state, logger, dry_run=args.dry_run)

    elapsed = time.time() - start_time

    # ── 判断是否有新内容 ──
    total_new = sum(r.get("count", 0) for r in results.values())
    logger.info(f"扫描完成: 共 {total_new} 条新内容, 耗时 {elapsed:.0f}s")

    # ── 通知（GitHub Issue 取代 SMTP）──
    # 新管线（type=tsx, mode=auto-pr）已经各自开了 PR + assign @me，不需重复通知。
    # 这里只为 scan-only 旧管线（hansard / videos）和失败开 issue。
    # auto_update_config.py is optional + gitignored. Accept either NOTIFY_IF_NO_NEW
    # (current name) or the legacy SEND_IF_NO_NEW so an old local config still works.
    try:
        import auto_update_config as _cfg

        NOTIFY_IF_NO_NEW = getattr(_cfg, "NOTIFY_IF_NO_NEW", getattr(_cfg, "SEND_IF_NO_NEW", False))
    except ImportError:
        NOTIFY_IF_NO_NEW = False

    scan_only_pids = {"hansard"}
    scan_only_results = {pid: r for pid, r in results.items() if pid in scan_only_pids}
    scan_only_total = sum(r.get("count", 0) or 0 for r in scan_only_results.values())
    should_notify = scan_only_total > 0 or NOTIFY_IF_NO_NEW or errors

    if args.dry_run:
        subject, body = compose_email(results, errors, elapsed)
        logger.info(f"[DRY RUN] Issue 标题: {subject}")
        logger.info("[DRY RUN] 跳过开 Issue")
    elif should_notify:
        subject, body = compose_email(results, errors, elapsed)
        labels = ["data-refresh", "scan-result"] if not errors else ["data-refresh", "failure"]
        notify_via_github_issue(subject, html_to_markdown(body), logger, labels=labels)
    else:
        logger.info("无新 scan-only 内容、无错误，跳过 GitHub Issue（auto-PR 管线已各自 assign @me）")

    # ── 记录 schedule 成功时间（供 --due 判定）──
    # 只在「按 schedule 驱动」或「全量跑」时记账；--only 是临时手动跑，不污染 cadence。
    if not args.dry_run and not only_set:
        recorded = schedules if schedules is not None else registry_schedules(registry)
        record_schedule_runs(state, recorded)

    if not args.dry_run:
        state["retry_pipelines"] = next_retry_list(set(state.get("retry_pipelines", [])), results, registry)
        if state["retry_pipelines"]:
            logger.info(f"下次 --due 将重试: {state['retry_pipelines']}")

    # ── 保存状态 ──
    owned = {e["id"] for e in selected if e.get("type") == "python-builtin"}
    state = merge_state_for_save(state, load_state(), owned)
    save_state(state)

    # ── 清理日志 ──
    cleanup_old_logs(logger)

    logger.info("自动更新完成")


if __name__ == "__main__":
    main()
