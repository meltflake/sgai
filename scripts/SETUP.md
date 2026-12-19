# sgai 数据刷新基建 — 配置手册

第一次在新机器（或这台 Mac）上跑完整 auto-PR 数据刷新管线，按本文档照做。

## 0. 一键体检

跑这一行能告诉你哪步没配好：

```bash
cd /Users/lucawu/Library/CloudStorage/Dropbox/Github/sgai
bash scripts/doctor.sh
```

下面每一步都对应 doctor 的一个检查项。

---

## 1. Python venv（hansard / videos / voices 旧三条管线必需）

```bash
python3 -m venv ~/.venvs/sgai
~/.venvs/sgai/bin/pip install -r scripts/requirements.txt yt-dlp
```

校验：

```bash
~/.venvs/sgai/bin/python -c "import requests, feedparser, bs4; print('ok')"
~/.venvs/sgai/bin/yt-dlp --version
```

应输出 `ok` 和版本号。

> ⚠️ 不要放 `/tmp`：Mac 重启会清空。2026-07-29 → 08-14 曾因 `/tmp/sgai-venv` 重建后缺依赖，让 videos 每日扫描静默失败 17 天。`~/.venvs/sgai/` 是标准位置（`scripts/refresh/videos/run.ts` 的 `resolveScanPython()` 按 `SGAI_PIPELINE_PYTHON` → `~/.venvs/sgai` → `/tmp/sgai-venv`（兼容旧装）顺序探测可用解释器）。装了新 venv 后必须重装 cron 让解释器路径生效：`~/.venvs/sgai/bin/python scripts/auto_update.py --install-cron`。

---

## 2. Node 依赖

```bash
npm install
```

`tsx` 是新管线的主入口，已在 devDependencies。如果有 npm 警告 `Unknown project config "shamefully-hoist"`，无视。

校验：

```bash
npx tsx --test scripts/lib/__tests__/*.test.ts
```

应看到 `ℹ pass 57` / `ℹ fail 0`。

---

## 3. gh CLI（auto-PR 必需）

```bash
brew install gh   # 如未装
gh auth login     # 选 GitHub.com → HTTPS → 用浏览器登录
gh auth status    # 应输出 "Logged in to github.com as <你的账号>"
```

交互式终端里到这一步就够了。**但 cron 不能沿用 keychain 凭据**——macOS keychain 在锁屏 / 无登录会话时段不可访问，cron 里的 `gh` 会拿到 401，通知静默丢失（2026-07-07 审计 #16：当天 videos 扫到 3 条新候选，issue 没开出来）。cron 路径必须再配一个 token 文件：

```bash
gh auth token > ~/.config/sgai/gh-token
chmod 600 ~/.config/sgai/gh-token
```

`auto_update.py` 启动时若环境里没有 `GH_TOKEN` / `GITHUB_TOKEN`，会自动从这个文件读入并注入进程环境（见 `ensure_gh_token()`）。注入后本进程的 `gh issue create`、子管线的 `gh pr create`、以及 `git push`（credential helper 是 `gh auth git-credential`，同样认 GH_TOKEN）全部不再依赖 keychain。

- 想最小权限：`gh auth token` 导出的是全套 repo/workflow scope 的 OAuth token。可改在 GitHub → Settings → Developer settings → Fine-grained personal access tokens 建一个只授 `meltflake/sgai` 仓库 **Contents / Issues / Pull requests 读写**的 PAT，写进同一个文件。
- `gh auth logout` / 重新 `gh auth login` 后旧 token 会失效，重跑上面两行即可。
- 校验：`python3 scripts/auto_update.py --status` 末行应显示 `gh token (cron): OK`；`bash scripts/doctor.sh` 的 §3 会用无 keychain 环境实测该 token。

> 💡 **doctor 已挂 daily cron（2026-08-25 起）**：`scripts/doctor-cron.sh` 每天 07:50 跑（赶在 08:00 管线窗口前）。失败时发 macOS 通知（gh 挂了也能送达）+ 尽力开 gh issue，完整报告在 `scripts/logs/doctor.log`。gh token 过期是静默的，这个预检就是它的告警器——2026-07-07 / 08-16→21 / 08-24 三次数据滞留本地都是这个根因。crontab 行见 doctor-cron.sh 文件头。

---

## 4. Claude Code CLI（LLM 后端，无需 API key）

新管线（policies / ecosystem / talent / startups / tracker / benchmarking / levers / legal-ai）的 AI 摘要 + 翻译都通过本地 `claude` CLI 调用，**完全不需要 OpenAI API key**——直接用你 Claude Code 已登录的账号。

```bash
which claude       # 应输出 /usr/local/bin/claude 或 ~/.local/bin/claude
claude --version   # 应输出 "<版本> (Claude Code)"
```

如果没装：[Claude Code 安装指南](https://docs.claude.com/en/docs/claude-code/quickstart)。装完后跑一次 `claude` 互动登录即可，cron 沿用 keychain 凭据。

验证登录状态用 `claude auth status`（看 `"loggedIn": true`）。`claude --version` 在登录失效时照样退出 0，不能当登录检查。

> **定时任务用 launchd，不用 cron（2026-10-21 起）**。cron 不在登录会话里，读不到 Claude CLI 存在登录 keychain 里的登录，也不补跑睡眠时错过的任务。装法：`~/.venvs/sgai/bin/python scripts/auto_update.py --install-cron`（装两个 LaunchAgent 并删除旧 crontab 行），见 [docs/20261021-launchd-schedule.md](../docs/20261021-launchd-schedule.md)。
>
> **cron 下 `USER` 变量缺失会让 claude 报 "Not logged in"**。cron 只设 LOGNAME / HOME，不设 USER，而 claude CLI 靠 `$USER` 定位 keychain 凭证。`scripts/auto_update.py` 的 `ensure_user_env()` 和 `scripts/lib/llm.ts` 的 `claudeEnv()` 会自动补上；手工在 `env -i` 或 launchd 里跑管线时，自己带上 `USER`。2026-10-02 至 10-16 每天的 videos 管线都因此失败，见 [docs/20261016-cron-claude-user-env.md](../docs/20261016-cron-claude-user-env.md)。

可选环境变量：

```bash
export GITHUB_TOKEN=ghp_...                    # 可选，github-stars 5000 req/h
export SGAI_CLAUDE_MODEL=haiku                 # 默认 haiku（便宜）。换 sonnet 提升质量
export SGAI_TRANSLATION_CONCURRENCY=2          # 默认 2，避免 rate limit
```

> **cron 不读 `.zshrc`**。如果在 crontab 里要覆盖默认模型 / 并发，写在 crontab 顶部 export，或在 [scripts/auto_update_config.py](auto_update_config.example.py) 里 `os.environ.setdefault('SGAI_CLAUDE_MODEL', 'haiku')`。

---

## 5. 通知（GitHub PR + Issue，无需 SMTP）

通知路径已经全部走 GitHub，不再需要 Gmail App Password / SMTP 配置：

- **auto-PR 管线**（policies / ecosystem / github-stars / talent / startups / tracker / benchmarking / levers / legal-ai）：每条 PR 自动 `--assignee @me`，GitHub 原生通知（邮件 + web）会送到你账号。
- **scan-only 旧管线**（hansard / videos / voices）：找到新内容或出错时，`auto_update.py` 调 `gh issue create --assignee @me` 开一条 Issue。

gh 认证就绪后通知即生效——交互式终端靠 `gh auth login`，**cron 靠 §3 的 `~/.config/sgai/gh-token` 文件**（两个都配，缺后者 cron 时段通知会 401 丢失）。`auto_update_config.py` 现在是**可选**的——不存在也能跑，只是为了方便覆盖默认模型 / 并发。

如果想"无新内容也开一条空 Issue"作为心跳：

```bash
cp scripts/auto_update_config.example.py scripts/auto_update_config.py
# 把 NOTIFY_IF_NO_NEW = True 设上
```

校验（dry-run 不会真开 Issue / PR）：

```bash
/tmp/sgai-venv/bin/python scripts/auto_update.py --schedule=weekly --dry-run
```

真跑一次 scan-only 管线测通知：

```bash
/tmp/sgai-venv/bin/python scripts/auto_update.py --only=hansard
```

应在 GitHub 上看到 `[sgai] data-refresh ...` Issue（assigned 给你），同时收到 GitHub 通知邮件。

---

## 6. 调度（launchd；下面的 crontab 写法已废弃，仅作历史参考）

> **定时任务装好了也可能启动失败**。2026-12-19 Homebrew 升级 Python 后，macOS 拒绝启动 venv 里的 Python（`launchctl print gui/$(id -u)/com.sgai.auto-update` 显示 `spawn failed`、`OS_REASON_CODESIGNING`），当天没有运行日志。`doctor.sh` 现在检查这一项，也检查最近一次运行日志是否超过两天。修法：重建 venv 后重装调度，再手动补跑一次确认：
>
> ```bash
> rm -rf ~/.venvs/sgai && python3 -m venv ~/.venvs/sgai && ~/.venvs/sgai/bin/pip install -r scripts/requirements.txt
> ~/.venvs/sgai/bin/python scripts/auto_update.py --install-cron
> launchctl kickstart gui/$(id -u)/com.sgai.auto-update
> ```
>
> 每次运行前，`auto_update.py` 会先拉取 origin/main 并快进本地 main（只在 main 上、没有未提交改动时）。

```bash
crontab -e
```

粘贴：

```cron
PROJECT=/Users/lucawu/Library/CloudStorage/Dropbox/Github/sgai
PYTHON=/tmp/sgai-venv/bin/python
PATH=/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin

# 周一 08:00 — hansard / videos / voices（旧三条）
0 8 * * 1         cd $PROJECT && $PYTHON scripts/auto_update.py --schedule=weekly      >> scripts/logs/cron.log 2>&1
# 每月 1 号 08:00 — github-stars / policies / ecosystem
0 8 1 * *         cd $PROJECT && $PYTHON scripts/auto_update.py --schedule=monthly     >> scripts/logs/cron.log 2>&1
# Q1/Q2/Q3/Q4 第一天 08:00 — levers / startups
0 8 1 1,4,7,10 *  cd $PROJECT && $PYTHON scripts/auto_update.py --schedule=quarterly   >> scripts/logs/cron.log 2>&1
# 1 月 / 7 月 1 号 08:00 — legal-ai / talent / tracker / benchmarking
0 8 1 1,7 *       cd $PROJECT && $PYTHON scripts/auto_update.py --schedule=half-yearly >> scripts/logs/cron.log 2>&1
```

`claude` CLI 沿用 macOS keychain 登录凭据，cron 自动继承，不需要在 crontab 里写 API key。

> macOS Ventura+：System Settings → Privacy & Security → Full Disk Access 把 `/usr/sbin/cron` 加进去，否则 cron 读不到 Dropbox 路径。

校验：

```bash
crontab -l                                    # 确认条目已保存
tail -f scripts/logs/cron.log                 # 等下次触发后看日志
```

---

## 7. 手动跑一次（验证全链路）

跑一条最便宜的 GitHub stars 刷新（无 OpenAI 调用）：

```bash
cd /Users/lucawu/Library/CloudStorage/Dropbox/Github/sgai
npx tsx scripts/refresh/github-stars.ts --dry-run
```

应看到每个 repo 的 stars 是否变化。如果没变化，`--no-commit` 不会做任何事；有变化时去掉 `--dry-run` 跑：

```bash
npx tsx scripts/refresh/github-stars.ts --bump-version
```

会自动：

1. 改 `src/data/community-opensource.ts` 和 `opensource.ts`
2. 切到分支 `data-refresh/github-stars/<date>`
3. commit + push + `gh pr create`
4. 输出 PR URL

去 GitHub 上 review + merge → Cloudflare 自动重新部署。

---

## 8. 跑一条带 AI 摘要的（policies）

需要 `claude` CLI 已登录（doctor 检查通过即可）。先 dry-run 看候选：

```bash
npx tsx scripts/refresh/policies/run.ts --dry-run --limit=2
```

确认候选 URL 看起来合理后，真实跑（也可以先 `--no-push` 只本地 commit 不开 PR）：

```bash
npx tsx scripts/refresh/policies/run.ts --limit=2 --no-push
git diff src/data/policies.ts | head -80      # 检查 AI 摘要质量
git checkout main && git branch -D data-refresh/policies/$(date +%Y-%m-%d)
                                              # 不满意就丢掉分支
```

满意后正式跑：

```bash
npx tsx scripts/refresh/policies/run.ts --limit=2
```

---

## 9. 故障排查

| 现象 | 原因 / 修法 |
|---|---|
| `ModuleNotFoundError: requests` | venv 没建或没装；回到 §1 |
| `gh: command not found` | `brew install gh` |
| `gh pr create failed: not authenticated` | `gh auth login` |
| `Claude CLI not available` | `which claude` 检查；缺则装 Claude Code 并 `claude` 登录一次 |
| `callLlm: timeout after 120000ms` | 慢网络。设 `SGAI_LLM_TIMEOUT_MS=240000` 翻倍 |
| `callLlm: claude exited 1` | `claude` 未登录或 token 失效。跑一次 `claude` 互动重新登录 |
| `git push failed` | 不在 GitHub origin / 没 push 权限 / 分支冲突 |
| GitHub 通知没收到 | (1) 检查 GitHub Settings → Notifications → 邮件订阅打开；(2) `gh auth status` 必须含 repo scope；(3) 自己 watch sgai 仓库 |
| `gh issue create failed: HTTP 403` | gh token 缺权限；运行 `gh auth refresh -s repo` |
| cron 日志反复 `gh issue create 失败: ... 401 Unauthorized`（交互终端里却正常） | keychain 在锁屏/无登录会话时段不可用。按 §3 配 `~/.config/sgai/gh-token`，`auto_update.py` 会自动注入 GH_TOKEN |
| ecosystem dry-run 0 候选 | 那个 RSS 当前没新帖（正常）。换个 `--only-domain=...` 试 |
| Mac 睡眠时 cron 漏跑 | 接受现状；下次唤醒后下个周期会跑 |
| AI 写错政策摘要 | 看 confidence 字段；`_pendingReview: true` 的不会渲染 |

---

## 10. 想加新管线？

看 [docs/refresh-playbook.md](../docs/refresh-playbook.md) 里"添加新管线的 6 步流程"。短答：复制 `scripts/refresh/policies/` 全套或写一个 `_shared/run-template.ts` 配置（30 行），在 `registry.json` 加一行就行。
