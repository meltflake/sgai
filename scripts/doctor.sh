#!/usr/bin/env bash
# scripts/doctor.sh
# ─────────────────────────────────────────────────────────────────────────
# Pre-flight check for the sgai data-refresh infrastructure. Tells you
# which step in scripts/SETUP.md still needs attention.
#
# Usage:
#   bash scripts/doctor.sh
#
# Exits non-zero if any required step is missing.

set -u

PROJECT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT"

ok=0
fail=0

print_ok()   { printf "  \033[32m✓\033[0m %s\n" "$1"; ok=$((ok+1)); }
print_fail() { printf "  \033[31m✗\033[0m %s\n" "$1"; fail=$((fail+1)); }
print_warn() { printf "  \033[33m!\033[0m %s\n" "$1"; }

echo
echo "sgai doctor — checking $PROJECT"
echo

# 1. Python venv — canonical path first (~/.venvs/sgai), then the legacy
#    /tmp location. Mirrors scripts/refresh/videos/run.ts resolveScanPython:
#    the /tmp venv evaporates on reboot, which is why it was retired.
echo "1. Python venv (~/.venvs/sgai, legacy /tmp/sgai-venv)"
venv_ok=""
for venv in "$HOME/.venvs/sgai" /tmp/sgai-venv; do
  if [ -x "$venv/bin/python" ] && "$venv/bin/python" -c "import requests, feedparser, bs4" 2>/dev/null; then
    print_ok "venv at $venv, all 3 deps importable"
    venv_ok=1
    break
  fi
done
if [ -z "$venv_ok" ]; then
  print_fail "no working venv — run: python3 -m venv ~/.venvs/sgai && ~/.venvs/sgai/bin/pip install -r scripts/requirements.txt"
fi

# 2. Node deps
echo
echo "2. Node deps (tsx + lint test)"
if [ -d node_modules/tsx ]; then
  print_ok "node_modules/tsx present"
else
  print_fail "node_modules missing — run: npm install"
fi

# 3. gh CLI
echo
echo "3. gh CLI (auto-PR)"
if command -v gh >/dev/null 2>&1; then
  if gh auth status >/dev/null 2>&1; then
    user=$(gh api user --jq .login 2>/dev/null || echo "?")
    print_ok "gh authenticated as $user"
  else
    print_fail "gh not logged in — run: gh auth login"
  fi
  # Cron token file: keychain is unreachable during locked-screen /
  # no-login-session windows, so cron's gh calls 401 without this file
  # (audit 2026-07-07 #16). auto_update.py injects it as GH_TOKEN at startup.
  tokfile="$HOME/.config/sgai/gh-token"
  if [ -s "$tokfile" ]; then
    tokuser=$(env -i HOME="$HOME" PATH="$PATH" GH_TOKEN="$(cat "$tokfile")" gh api user --jq .login 2>/dev/null || true)
    if [ -n "$tokuser" ]; then
      print_ok "cron gh token valid ($tokfile → $tokuser)"
    else
      print_fail "cron gh token INVALID/expired — refresh: gh auth token > $tokfile && chmod 600 $tokfile"
    fi
  else
    print_fail "cron gh token missing — run: gh auth token > $tokfile && chmod 600 $tokfile (else cron notifications 401 while screen is locked)"
  fi
else
  print_fail "gh missing — run: brew install gh"
fi

# 4. Claude Code CLI (LLM backend) + GITHUB_TOKEN
echo
echo "4. Claude Code CLI (LLM backend) / GITHUB_TOKEN"
# cron starts jobs without USER; the claude CLI resolves its keychain
# credential through it and reports "Not logged in" when it is absent.
# auto_update.py injects the same fallback, so check what the pipelines see.
export USER="${USER:-${LOGNAME:-$(id -un)}}"
if command -v claude >/dev/null 2>&1; then
  cv=$(claude --version 2>/dev/null | head -1)
  print_ok "claude CLI present: $cv"
  # `claude --version` exits 0 with an expired or unreadable login; only
  # `auth status` reports the real state (and it is free — no inference).
  if claude auth status 2>/dev/null | grep -Eq '"loggedIn": *true'; then
    print_ok "claude CLI logged in"
  else
    print_fail "claude CLI not logged in — run: claude auth login (or claude setup-token for headless)"
  fi
else
  print_fail "claude CLI missing — https://docs.claude.com/en/docs/claude-code/quickstart"
fi
if [ -n "${GITHUB_TOKEN:-}" ]; then
  print_ok "GITHUB_TOKEN present (${GITHUB_TOKEN:0:6}...) — github-stars 5000 req/h"
else
  print_warn "GITHUB_TOKEN unset — github-stars limited to 60 req/h (still works)"
fi

# 5. GitHub notification scope (PR assignee / Issue create)
echo
echo "5. GitHub notification (PR @assignee + Issue fallback)"
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  scopes=$(gh auth status 2>&1 | grep -i "Token scopes" | head -1)
  if echo "$scopes" | grep -qE "repo|write"; then
    print_ok "gh token scopes look sufficient: $(echo "$scopes" | sed 's/^[[:space:]]*//')"
  else
    print_warn "gh token scopes unknown — gh issue create may fail. If so, run: gh auth refresh -s repo"
  fi
else
  print_warn "gh not authenticated (already flagged in §3)"
fi
if [ -f scripts/auto_update_config.py ]; then
  print_ok "scripts/auto_update_config.py exists (optional overrides)"
else
  print_warn "scripts/auto_update_config.py absent — defaults are fine; copy example only if you want to override"
fi

# 6. schedule — launchd since 2026-10-21 (cron cannot reach the login
#    keychain and skips runs missed during sleep)
echo
echo "6. schedule (launchd)"
for label in com.sgai.auto-update com.sgai.doctor; do
  if launchctl print "gui/$(id -u)/$label" >/dev/null 2>&1; then
    print_ok "LaunchAgent $label loaded"
  else
    print_fail "LaunchAgent $label not loaded — run: ~/.venvs/sgai/bin/python scripts/auto_update.py --install-cron"
  fi
done
# A loaded agent can still fail to start: on 2026-12-19 macOS refused to
# spawn the venv python after a Homebrew upgrade (OS_REASON_CODESIGNING),
# and nothing reported it. Read the last spawn result and the log age.
agent_state="$(launchctl print "gui/$(id -u)/com.sgai.auto-update" 2>/dev/null)"
if printf '%s' "$agent_state" | grep -qE "spawn failed|OS_REASON"; then
  reason="$(printf '%s' "$agent_state" | grep -E "last exit reason|state = " | head -2 | tr -s ' ' | tr '\n' ';')"
  print_fail "com.sgai.auto-update failed to start ($reason) — rebuild the venv and run --install-cron, see scripts/SETUP.md"
fi
last_log="$(ls -t scripts/logs/auto_update_*.log 2>/dev/null | head -1)"
if [ -n "$last_log" ] && [ -n "$(find "$last_log" -mmin +2880 2>/dev/null)" ]; then
  print_fail "no pipeline run for over 2 days (last log: $(basename "$last_log")) — check launchctl print gui/$(id -u)/com.sgai.auto-update"
elif [ -n "$last_log" ]; then
  print_ok "last pipeline run log: $(basename "$last_log")"
fi
if crontab -l 2>/dev/null | grep -q "auto_update.py"; then
  print_warn "legacy sgai crontab line still present — --install-cron removes it"
fi

# 7. Dropbox sandbox sanity (sgai lives under Dropbox; build artefacts
#    must be marked dropbox-ignored or Dropbox will sync conflicted
#    copies of dist/ and silently corrupt evals that read it back).
echo
echo "7. Dropbox-ignored build artefacts"
if [ -d "$HOME/Dropbox" ] && [[ "$PROJECT" == "$HOME/Dropbox"* ]]; then
  needs_ignore=()
  for dir in dist node_modules .astro; do
    [ ! -d "$dir" ] && continue
    if [ "$(xattr -p com.dropbox.ignored "$dir" 2>/dev/null)" = "1" ]; then
      print_ok "$dir/ marked dropbox-ignored"
    else
      needs_ignore+=("$dir")
    fi
  done
  if [ ${#needs_ignore[@]} -gt 0 ]; then
    print_fail "dropbox-syncing build dir(s): ${needs_ignore[*]} — run: $(printf 'xattr -w com.dropbox.ignored 1 %s; ' "${needs_ignore[@]}")"
  fi
else
  print_warn "not under ~/Dropbox — skipping dropbox-ignored check"
fi

# 8. Pipeline reachability (cheap dry-runs)
echo
echo "8. Pipeline reachability (quick dry-runs)"
if npx tsx scripts/refresh/github-stars.ts --dry-run --no-commit 2>&1 | grep -q "scanned [0-9]\+ repos"; then
  print_ok "github-stars dry-run reaches GitHub API"
else
  print_warn "github-stars dry-run failed (network? rate limit?)"
fi

# Summary
echo
echo "─────────────────────────────────────────"
echo "$ok ok · $fail failed"
if [ "$fail" -gt 0 ]; then
  echo "Open scripts/SETUP.md and fix the failed items."
  exit 1
fi
echo "All set. Try a real run:"
echo "  npx tsx scripts/refresh/github-stars.ts --dry-run"
