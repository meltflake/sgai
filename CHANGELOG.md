# Changelog

记录 SG AI 观察 / SG AI Observatory 的版本变化。日期使用本地时间（新加坡）。

---

## 0.35.2 — 2026-12-27

### 修正：周度评估的两个长期误报和四条死链

背景：0.30.0（2026-12-18）下线了日文和韩文版，路由 301 到英文页。但 `i18n-coverage` 评估脚本没有跟着改，仍然要求 `*Ja` / `*Ko` 字段和日文页面。每次周度评估都因此报错：Layer A 报 454 个“无配对”字段，Layer B/C/D 报上千个“缺 ja 兄弟页”。这是评估脚本与站点现状脱节，不是站点缺陷。

- `scripts/evals/i18n-coverage/check.ts`：四个层级都改为三语现状——Layer A 只要求 `*En` 兄弟；Layer B 站点地图只要求 zh + en；Layer C hreflang 只要求 zh-CN / en / x-default；Layer D 纯度只扫 en 和 zh-tw。日韩字段保留不动。
- `scripts/lib/url-check.ts`：URL 检查器两个误报根源已修复。其一，HEAD 返回 4xx 时现在会用 GET 复核（mindline.sg HEAD 400、GET 200）。其二，改用两套 User-Agent：完整 Chrome UA 先试，失败后用裸 `Mozilla/5.0` 复试。某些站点的防火墙会识别“过于完美”的 Chrome UA 并切断 HTTP/2 连接（oxfordinsights.com 每周报 ERR，simonchesterman.com 每周报 502，自 2026-11 起），裸 UA 能通过；而 moovita.com 只认完整 UA。每个 URL 两套都试过才判定失效。
- 死链替换：`opensource.ts` 的 SEA-Guard 集合页已删（404，且无存档），主链接改为 Hugging Face 搜索页；`tracker.ts` 的 AI Verify 认证测试机构改引 AI Verify 官方页（原 Allen & Gledhill 页 404）；`references.ts` 的 Tortoise Global AI Index 改为 2025-03 存档快照（原页所在栏目整体 500）；`signals.ts` 的 CNA 文章改 2026-11-26 存档快照（原页 404）。

---

### 修正：演讲页的撇号乱码和多余标签

- 57 篇演讲的英文原文把撇号等符号显示成 `&#x27;` 这类编码。抓取脚本只解码十进制字符编码，漏掉十六进制编码。脚本已修正，已有数据里的编码全部还原（`speech-transcripts.ts` 498 处，`voices.ts` 7 处）。
- 四篇总理公署演讲的开头混入网页标签，例如“人物”“经济”。脚本现在跳过这类标签，四篇记录里的标签已删除。
- 新增两个测试：抓取脚本的解码和标签过滤，以及两个数据文件不得含有 HTML 字符编码。

---

## 0.35.0 — 2026-12-20

### 更新：六个维度的数字重新核对

- `src/data/tracker.ts` 的每个维度都对照官方原文重新核对。`dataDate` 从 2026-08-14 改为 2026-12-20。
- 投入：头条从“S$139/人”改为“政府承诺 > S$2B”。人均数字和“美国 $33、中国 $7”的对比找不到出处，已删除。新增 Stanford AI Index 2026 的私人 AI 投资（2025 年 US$1.82B）。Microsoft 改为 US$5.5B（2025–2029），Google 改为 US$5B，公共 AI 研究的年份改为 2025–2030，ASPIRE 2B 改为已于 2026-06-08 启用。
- 人才：头条从“5,000 / 15,000”改为“6,000+ / 15,000”（IMDA 2025 年 5 月）。“外籍占 35%”找不到出处，已删除。SkillsFuture、TeSA、AIAP、职场 AI 使用率都换成 2026 年的官方数字。
- 算力：头条从“1.4 GW + 200 MW”改为“1.6 GW+”（MDDI 2026 年 9 月）。“新加坡占 NVIDIA 营收 15%”是按开票地计算的旧口径；NVIDIA 现在按客户总部披露，新加坡并入“其他”，合计不到 1%。新增 ASPIRE 2B、AWS 的 100MW 备忘录、美国 2026 年 11 月的芯片许可证规则。
- 应用：头条从“62.5% / 14.5%”（2024）改为“70.4% / 23.4%”（2025，IMDA SGDE 2026）。Pair、DBS、自动驾驶、AI Verify Sandbox 都换成 2026 年的数字。“五大国家 AI 项目 S$120M”“东盟交易份额”“深科技 91.1%”找不到出处，已删除。
- 研究：头条从“人均论文全球 #1”改为“每百万人 765 篇 AI 论文”（2024，CSET / Our World in Data）。“NTU #3、NUS #9”找不到出处，改为 QS 2026 的 NUS #3、NTU #4。SEA-LION 改为 v5。
- 治理：新增金管局 AI 风险管理指南（2026-10-07 发布，2027-10-07 生效）、AI TAP、智能体框架 1.5 版、联合国 AI 科学小组。Oxford Insights 2026 年版改了方法，新加坡不在前四；原来写的“#2”是 2024 年版。“AI 安全研究所 S$10M/年”找不到出处，已删除。
- 首页排名条换成四项能核对的排名：Microsoft AI 扩散报告、QS、Stanford AI Index、WIPO 2026。
- 没有重新核对的行保持原样：商用 GPU 集群、5G 覆盖、HEALIX、Virtual Singapore、Note Buddy、樟宜机场、Tengah、Punggol Digital District、100 Experiments、AISG 初始拨款、NEA 气象计划、H2RC。

### 更新：“按问题读”和政府目标

- 创业者页改了 8 个回答。三处原来已经过时：
  - 出口管制：美国从 2026-11-19 起要求向新加坡出口先进芯片须有许可证，总部在美国的公司除外。
  - 资助：PSG、EDG 和 MRA 在 2026-09-29 停办，改为 EDGE 津贴。400% 税务扣除只适用于 2027 和 2028 课税年，每年上限 50,000 新元。
  - 金融客户：金管局的 AI 风险管理指南已定稿，2027-10-07 生效。
- 创业者页另外补充：版权例外的公众咨询、智能体测试入门指南、已定日期的规则变化、ONE Pass“AI 与科技”类别的条件、数据中心容量。
- 居民页改了 5 个回答：入门级职位空缺换成 2026 年 6 月的数字；免费 AI 订阅的领取条件；陆交局第一份自动驾驶车辆报告；冒充政府人员诈骗的上半年数字；巴士专用道 AI 系统的部署时间和交警自动判罚的法案。
- 政府目标改了 4 行：企业算力计划的期限说明原来写错，改为“每家云服务商启动后运行一年”，并补上 350 多家企业；AI 从业者补上 IMDA 的 6,000 多人；自动驾驶法案补上公众咨询和沙盒延期；数据中心补上 AWS 的 100MW 备忘录。
- 政府 AI 用途没有改。这一页只收国会答复，国会从 2026-11-04 之后没有开会。
- 两页“按问题读”和政府目标的核对日期改为 2026-12-20。

---

## 0.34.1 — 2026-12-20

### 改动：页脚去掉 TealSeed

- 页脚不再显示“Powered by TealSeed”和它的链接。“关于本站”和其他所有页面都用这个页脚。

---

## 0.34.0 — 2026-12-19

### 新增：政府的 AI 目标

- 新增 `/targets/`，英文、简体中文、繁体中文都有。收录政府公开说过的 10 个有数字或有日期的 AI 目标。
- 每一条写五件事：原话、提出日期、期限、最新的官方进度、出处。没有公布进度就照实写。
- 例子：AI 从业者 15,000 人（2029 年 3 月前，最新进度是 2025 年 3 月的“增加近 25%”）；支持 10,000 家企业（2029 年 3 月前，未公布数字）；免费 AI 工具覆盖约 20 万人（2029 年 9 月前，未公布数字）。
- 一项已做到：政府来电统一号码。警方从 2026-11-02 起统一用 6000 0999 打出电话。
- 这一页用来每年核对：目标有没有做到，政府有没有报告进度。数据在 `src/data/targets.ts`，政府改目标时不改旧行，在进度里追加。
- 入口：数据页新增一节、页脚“参考”一组、“按问题读”首页。

### 新增：三个数据下载

- `/data/jobs-index.json`：AI 招聘指数的每月快照。
- `/data/targets.json`：政府的 AI 目标。
- `/data/government-ai.json`：政府 AI 用途清单。
- 三个文件都用统一的数据信封，已加入 `/data/index.json` 目录、数据页下载列表、`llms.txt` 和构建后检查。

### 更新：居民页的诈骗回答

- “怎样分辨真的政府来电”补上新事实：警方来电从 2026-11-02 起统一显示 6000 0999。

---

## 0.33.0 — 2026-12-19

### 新增：政府在哪里用 AI

- 新增 `/government-ai/`，英文、简体中文、繁体中文都有。新加坡没有公开的政府 AI 系统清单，这一页从国会答复整理出 15 项用途。
- 每一项写四件事：系统做什么；政府对人工复核和保障说了什么；哪些问题没有得到回答；对应的国会记录。答复没有提到人工复核时，照实写“没有提到”。
- 状态分五种：使用中 9 项，试验中 3 项，开发中 1 项，没有采用 1 项，没有使用 AI 1 项。
- 这不是官方清单。议员没有问到的用途不在其中，页面顶部写明了这一点。
- 入口：页脚“参考”一组、“按问题读”首页、居民页“有人复核吗”这一问。
- 数据在 `src/data/gov-ai-uses.ts`。测试检查每条引用的记录都存在，`asOf` 等于最新一条答复的日期。

### 修正：旧网址带斜杠时没有跳转

- `public/_redirects` 里的跳转规则只匹配不带末尾斜杠的网址，而本站所有页面网址都带斜杠。旧网址带斜杠访问时返回 404，例如 `/voices/rachel-ong-2/` 和 `/legal-ai/digital-infrastructure-bill-dib-draft/`。
- 现在每条规则都补了带斜杠的写法，共 47 条。

---

## 0.32.0 — 2026-12-19

### 新增：按问题读（创业者、居民各一页）

- 新增 `/guides/`、`/guides/founders/`、`/guides/residents/`，英文、简体中文、繁体中文都有。
- 创业者页有 14 个问题，分三组：规则；算力、芯片、供应商；公司、人、钱。居民页有 12 个问题，分四组：工作；孩子与学校；诈骗与深度伪造；政府用 AI 与我的数据。
- 每个回答只写记录里有的内容，并标明日期。回答下面列出对应的国会记录、政策和法律。记录没有覆盖的事实（例如工作准证的门槛）取自官方页面，并写明核对日期。
- 每页末尾有“官方入口”：申请、注册、举报用的官方页面。每个链接都核对过状态码和页面内容。
- 首页在四层下面加了一行入口，页脚“参考”一组加了链接。页头导航不变。
- 数据在 `src/data/guides.ts`。引用的记录不存在时，构建和测试都会失败。

### 新增：已通过的法律进入“做”这一层

- 五部没有对应政策条目的法律进入记录：《网络犯罪危害法令》（2023-07）、《选举（网络广告诚信）（修正）法案》（2024-09）、《刑事法（杂项修正）法 2025》（2025-11）、《网络安全（救济与问责）法 2025》（2025-11）、《2026 年数字基础设施法》（2026-10）。
- 年份页和首页“做”的条数随之增加，条目链接到法律详情页。
- `LegalItem` 新增可选字段 `recordDate`（国会通过的月份）。

### 修正：法律页的错误和过时内容

- 《数字基础设施法》：原来显示为“草案、咨询中”。国会已在 2026-10-07 通过，总统在 10-29 批准（2026 年第 25 号法令），生效日期待公布。条目标题、状态和日期已更新，原来的咨询说明保留。旧网址 301 到新网址。
- 《资媒局（修正）法案》（Bill 9/2026）：原来的摘要写着“无法核实条文”。现在的摘要取自法案的长标题：它修改媒体业的竞争规则，全文没有提到 AI。法案已在 2026-05-25 获批准，2026-10-02 生效。
- 一条公众咨询的标题原来显示为“[PDPC] PDPC”。现在是原文标题：《生成式 AI 使用个人数据拟议咨询指南》公众咨询。

### 修正：法案追踪管线

- 新法案的摘要改为只根据法案长标题生成。长标题从 Singapore Statutes Online 的法案页读取。读不到时用一句中性说明，不再让模型猜。
- 模型写出“无法核实”一类的话时，摘要退回中性说明。
- 咨询标题去掉网站名（例如“PDPC |”）。
- 新增一步：法案三读通过后，每周到法令补编里查总统批准日期和生效日期，查到后把阶段改为“已批准”，来源改为法令页。SSO 临时拒绝访问时跳过，下周再查。
- 已批准或已撤回的法案不再被改回较早的阶段。

---

## 0.31.3 — 2026-12-19

### 数据：补上 2026 年 10 月的 AI 招聘指数

- `/data/#jobs` 补上 2026 年 10 月：2,208 个在招职位，月薪中位数 S$7,000，采集日 10 月 7 日。
- 来源：10 月 7 日那次运行已经抓完全部职位，但在职位分类这一步失败（当时 Claude CLI 没有登录），所以没有写入数据。运行在失败前打印了总数、披露月薪的职位数和月薪中位数，这几个数字留在 GitHub issue #337 里，这次照原样补录。
- 职位已经过期，无法重新抓取。所以当月的月薪分位数、主要雇主、职位类型和行业分布都是空的。数据页在这个月旁边加星号，表格下面加一行说明。
- 四个搜索词各自的职位数取自 Mac 上当天的 `cron.log`，也已补录。
- 快照新增可选字段 `partial`，用来标记这种只存下部分数字的月份。
- 同类失败以后会在第二天自动重跑（2026-10-21 起），不会再整月缺失。

---

## 0.31.2 — 2026-12-19

### 修正：Mac 上的定时任务

- **运行前更新代码**：`scripts/auto_update.py` 每次正式运行前先拉取 origin/main，并快进本地 main。只在 main 分支、没有未提交改动时这样做；拉取或快进失败只记警告，照常运行。以前定时任务从不拉取，数据 PR 一直从落后的 main 开出。
- **自检能发现启动失败**：`scripts/doctor.sh` 读取定时任务的系统状态，发现启动失败（`spawn failed`）就报错；最近一次运行日志超过两天也报错。2026-12-19 08:00 macOS 因签名校验拒绝启动 venv 里的 Python，当天没有运行，而 07:50 的自检照常报 OK。
- `scripts/SETUP.md` 写明这种故障的修法：重建 venv、重装调度、手动补跑。

---

## 0.31.1 — 2026-12-19

### 修正：中文辩论页和演讲页的副标题

- 简体中文页的标题下面重复显示了中文标题。现在改为显示英文原标题（Hansard 或部委原文的标题）。
- 繁体中文页原来没有这一行，现在同样显示英文原标题。英文页不变。

---

## 0.31.0 — 2026-12-19

### 新增：logo 和图标

- **logo**：朱红方印，白色衬线小写 “sg”，字体是站内标题用的 Source Serif 4，转成路径，不依赖字体文件。页头 logo 改为“方印 + sgai + 站名”。
- **图标**：`favicon.svg`、`favicon.ico`（16、32、48）、`favicon-32.png`、`apple-touch-icon.png`（180，满版方形）、`icon-192.png`、`icon-512.png` 全部换成新 logo。浏览器主题色和 `mask-icon` 改为朱红 `#c8102e`，`manifest.json` 背景色改为页面底色。
- **分享图**：`og-default.png`、首页和六个仪表盘维度的分享图改为新版式：纸白底、顶部朱红细条、新 logo。首页分享图文字改为新定位 “How Singapore responds to AI”。

### 新增：政策原文存档

- 新脚本 `scripts/archive/policy-sources.ts` 抓取 `policies.ts` 里每个 `sourceUrl` 和 `pdfUrl`，提取纯文本，存到 `archive/policy-sources/<来源>/<日期>.txt`。只在文本变化时存新版本，多年后形成每份文件的版本记录。
- `archive/policy-sources/manifest.json` 记录每个网址的抓取日期、原始文件 sha256、文本 sha256 和最近的 Wayback Machine 快照。原始 PDF 不入库。
- 首次运行检查了 57 个网址：55 个政府和官方机构网址存了全文；新闻网站和公司网站各 1 个，只记哈希和 Wayback 链接，不存全文（仓库公开，这类内容有版权）。IMDA、PDPC 等网站要运行脚本才显示正文，脚本用无头浏览器读取。
- 每月运行一次，登记在 `scripts/refresh/registry.json` 的 `policy-sources`。有新版本才开 PR。

### 补录：2026 年 11 月 3–4 日国会会期

- 新增 11 条 AI 相关辩论：智能体 AI 安全与保证、自主 AI 事件通报、AI 代理跨设备自我复制、关键 AI 能力的本地运营、数码政府学院成效、初级科技岗位招聘、监控 AI 输出的精神疲劳、警方口供的 AI 翻译、PHP2Shell 漏洞、自动驾驶巴士 400 路和 191 路、自动驾驶车与拥车证。
- `DEBATE_STATS` 250 → 261，README 和 `skill/url-map.json` 同步。
- 起草脚本 `scripts/hansard/ingest-debates.ts` 不再生成日文和韩文字段。

### 修正

- MAS 两个链接已失效（404）：Project MindForge 改链到 MAS 的项目页；“AI 风险管理指引”改链到 2024 年 12 月的信息文件。
- 后一条记录的内容有误。MAS 2024 年 12 月发布的是 AI 模型风险管理信息文件，整理银行的良好实践，不是强制性的监管要求。`policies.ts`、`legal-ai.ts`、`levers.ts` 三处的标题、摘要和说明已按原文改正。

---

## 0.30.0 — 2026-12-18

### 重构：网站改为一份长期记录

目的和范围见 `docs/intent.md`，规格见 `docs/spec.md`。

- **定位**：首页改为一句定位加五个列表：最近记录、四层入口、议题、年份、数据、文章。四层是说（国会、部长演讲）、做（政策、法案、征询）、果（固定指标）、判断（文章）。
- **新页面**：`/years/` 和每年一页的 `/years/<年份>/`，按四层列出当年全部记录。`/data/` 页面列出招聘指数各月数值、六个维度和下载地址。招聘指数缺 2026 年 10 月，页面照实显示“未采集”。
- **议题页**：按说、做、果、判断分组。视频、信号和国际比较不再进入议题索引。
- **语言**：保留英文、简体中文、繁体中文。日文和韩文版下线，`/ja/*` 和 `/ko/*` 301 到同路径的英文页。数据文件里的日文、韩文字段保留，新记录不再要求填写。
- **导航**：页头只有年份、议题、国会、政策、数据、文章六项，取消下拉菜单。其余栏目移到页脚。
- **存档栏目**：视频、信号、国际比较、开源、社区开源、田野笔记、挑战、演进、参考资源。页面和网址保留，不再更新，页面顶部显示存档提示。视频页加 noindex。
- **设计**：纸白底、墨色字、一个朱红强调色；标题用衬线体，正文用系统无衬线体，不再下载正文字体。旧页面的蓝紫配色由 `tailwind.config.js` 统一映射到新色板，核心页面标题去掉表情符号。
- **定时任务**：`scripts/refresh/registry.json` 只保留国会、部委演讲、政策、招聘指数、法案征询和两条检查。视频、GitHub 星数、生态、抓手、创业、法律、人才、仪表盘、国际比较、信号停止定时运行，脚本保留。
- **检查**：数据字段、国会和演讲全文、长文只要求英文配对。`check:i18n-completeness` 改为 `--locales=en`。
- **结果**：构建页面从 7,104 减到约 4,300，本地构建时间从 175 秒降到约 85 秒。

未做：政策原文快照、指标历史序列、年度观察正文。“关于本站”页面的文字未改。

## 0.29.17 — 2026-12-17

### 调整：AI 招聘指数的主要雇主表

- 招聘中介不再进入“主要雇主”表。名单写在 `scripts/refresh/jobs-index/compute.ts` 的 `AGENCY_DENYLIST`，共 8 家：PERSOL（两家）、Randstad、The Supreme HR Advisory、Recruitpedia、ScienTec Consulting、Flintex Consulting、RN Care。后三家有 MOM 职业介绍所执照号（11C5781、17C8724、17C8900）。
- 原因：中介替不具名的客户招聘，读者看不到真正的雇主。PERSOL 在已发布的每个月都排第一，12 月占全部职位的 23%。
- 职位总数、薪资和岗位分类仍包含中介职位。已发布的月份不重算，从下个月的快照起生效。
- Hyperscal Solutions 和 ITCAN 暂不加入：查不到职业介绍所执照。

### 审核：生态版图自动发现条目

- 上线 Granite Asia 和 AntiScam Pango，去掉待审标记。韩文描述把 PSA 基金写成新元，改为美元（5000 万美元）。
- 删除 AWS Quick：亚马逊的全球办公套件，与新加坡无关。链接写入生态版块的拒绝名单，以后不再提出。

### 修复：视频管线让本地 `main` 一直有未提交文件

- `.gitignore` 加入 `scripts/refresh/videos/data/*`，与其他管线一致。已跟踪的 119 份摘要不变。
- 原因：视频管线每次写入摘要缓存，但不提交。仓库同步脚本因此每小时报警，也不再拉取 `main`。

### 新增：2 条 G20 视频

- 新增 v181、v182 及四语字幕。
- 改写 v182 的摘要，以及两条视频的“为什么重要”。原文说特朗普为新加坡的 AI 治理背书，视频里没有这个内容。新文本只写字幕中的事实。

## 2026-12-14

### 修复：视频资料

- 修正 v178 的中文、日文和韩文部长职称。三个字段及中文摘要统一指向数码发展及新闻部（MDDI）。
- 修正 v176 韩文字幕的地点。Bendemeer 改为 Punggol，与英文字幕一致。
- 合并积压的 9 个视频更新 PR（#439、#440、#443、#445、#452、#455、#456、#457、#460），新增 20 条视频（v160–v177、v179、v180）及四语字幕。

## 0.29.15 — 2026-11-24

### 停用：每月研究摘要

- 从 `scripts/refresh/registry.json` 移除 research-digest，每日更新不再运行它。原因：缺 OpenAlex key，它每天失败并重试，每日报告因此一直带“failed”，其他故障不易发现。
- `/fieldnotes` 保留已有的 7 月和 8 月两期，不再更新。脚本 `scripts/refresh/research-digest/` 保留，可手动运行。

## 0.29.14 — 2026-11-24

### 修复：每日数据更新连续失败

- 演讲写入脚本改为按行首的 `};` 或 `];` 找数据块结尾，不再数括号。一篇讲稿里有 `[moderator)`，旧算法因此找不到结尾，这篇讲稿写入后 voices 更新每次都失败。
- `.gitignore` 加入 `/tmp/`、`/github-pr-*.json`、`/github-result-*.json`。这些是审查 PR 时留在仓库根目录的临时文件，11 月 13 日起让自动提交拒绝执行。
- 积压的 14 条视频、11 条信号和 1 篇演讲另行提交。

## 0.29.12 — 2026-10-29

### SEO：英文标题不再被截断

- 新增 `fitTitle`。板块后缀或年份放不下时，只保留页面名称，不再用“…”截断名称。
- 用于人才、生态、政策、辩论模板，以及英文的杠杆页、对标页和案例页。
- 其他语言的杠杆页和对标页保留本地化后缀。这些页面的名称常为英文，后缀让标题保持本地语言。
- Agentic AI 治理框架页的英文标题加上 IMDA。
- 国家 AI 战略专题页使用新的英文标题。
- 三篇英文文章、辩论索引页和 DC-CFA2 政策页使用较短的英文标题。

## 0.29.11 — 2026-10-28

### 数据与修复：两条 AI 信号及来源信息

- 制造业具身智能挑战赛日期改为 10 月 21 日。
- 按 A\*STAR 公告，四语说明改为模拟舱验证。
- 删除竞赛结果绑定真实产线部署的无依据说法。
- 将月之暗面的韩文标题改为韩文名称。

## 0.29.10 — 2026-10-28

### 数据与修复：德国 AI 合作视频及转录保护

- 保留已有转录的 MDDI 官方中文名。
- 恢复 v124 的金额：396 亿及 753 亿新加坡元。
- 按外交部访问信息修正 v127 的人名及职衔。
- 新增金额换算、部委名和人名回归测试。
- 按视频 ID 更新转录，避免旧缓存覆盖其他视频。
- 翻译后的转录生成步骤保留视频 ID 筛选。

## 0.29.9 — 2026-10-27

### 数据：新增两条 AI Singapore 人才培养视频

- 新增 AIAP Foundation 学员经历与 AIAP 第 26 期预告。
- 新增学员经历的四语转录。预告视频注明无字幕。
- 保留 AIAP Foundation 课程名，修正基金会及基金误译。
- 摘要按转录使用“非技术背景”，删除无依据的市场营销经历。
- 保留已有转录的 MDDI 官方中文名。
- 保留 CNA 转录的正确金额：396 亿及 753 亿新加坡元。

## 0.29.8 — 2026-10-24

### 数据：新增 CNA 的 AI 采纳报告视频

- 新增 10 月 21 日的 CNA 视频及四语转录。
- 修正中、日、韩转录的金额单位：396 亿及 753 亿新加坡元。
- 英文摘要区分采纳率与使用强度。
- 保留已有转录的 MDDI 官方中文名，撤销缓存带回的旧译名。

## 0.29.7 — 2026-10-21

### 修复：MDDI 全站统一为官方中文名「数码发展及新闻部」

- 部委官方中文名是「数码发展及新闻部」（联合早报、维基百科均用此名）。站内原来混用「数字发展与信息部」「数字发展与新闻部」「数码发展及资讯部」等写法，其中「数字发展与信息部」还被当作受保护名。现在数据、长文、词表、翻译金标全部统一为官方名，共 333 处。繁体页面显示「數碼發展及新聞部」。
- 日文统一为「デジタル発展・情報省」，韩文统一为「디지털개발정보부」。原来部分译文把「新闻」直译成「報道 / ニュース / 뉴스 / 언론」，共修 186 处。
- `ingest-debates.ts` 的 `cleanText` 把各种变体归一到官方名；`PROTECTED_TERMS` 加官方名条目，旧条目保留；`check:zh-tw-misconversion` 新增两条误转规则（旧名、`數位發展及新聞部`）。
- 用户报的「18 处旧名」实际是 11 处错误；另外 10 处「政务次长」是正确职衔，没有改。

## 0.29.6 — 2026-10-21

### 数据：补录 6–7 Oct 2026 会期 16 条 AI 辩论；Anthropic 生态条目；修 Hansard 漏扫

- `debates.ts` / `debate-transcripts.ts` 新增 16 条，四语齐全，总数 234 → 250。包括前沿 AI 安全（口头追问 4231 与书面答复 25101）、AI 芯片出口管制、本地 AI 算力、数据中心电水需求、AI 公交车道执法、学生不借助 AI 的能力评估、高校免费 AI、AI 工具免费订阅计划、AI 岗位重组与工时、公务员 AI 智能眼镜，以及站内首次收录的自动驾驶网约车三条。周扫描报的 28 条里删掉 13 条（交叉引用、已入库、关键词误报）。审核记录见 [docs/20261021-hansard-oct-sitting-ingest.md](docs/20261021-hansard-oct-sitting-ingest.md)。
- 新脚本 `scripts/hansard/ingest-debates.ts`：按报告编号抓 Hansard、起草四语记录和逐段对齐的转录、重算 `DEBATE_STATS`；每条起草完立即缓存，审核后用 `--emit-only` 写入。7 条单元测试。
- 修 Hansard 漏扫：扫描器只看高水位以上的编号，2022 年的旧记录 oral-answer-4241 先能查到，把高水位推过了 10 月 7 日才发布的 4231（这次会期最重要的一条）。现在每次扫描回看高水位以下一段，跳过已报告和已入库的编号。2 条测试。
- 词表给任梓铭补短写法「Alex Yam」；日文、韩文转录改为从中文转译，让词表生效。
- `ecosystem.ts`：Anthropic 从待审稿升为正式条目，按 10 月 14 日新闻稿写全（新加坡办公室、与 MDDI 的备忘录、2023 年评测沙盒、GovTech 使用情况），关联 25101 与 4231。
- 补跑 startups、talent、benchmarking、legal-ai 四条管线：都没有合格的新条目；判为离题或读不到正文的页面已记入各自的拒绝台账。

## 0.29.5 — 2026-10-21

### 修复：research-digest 支持 OpenAlex API key

- 10-21 补跑时 research-digest 拿到 OpenAlex HTTP 401。OpenAlex 已改为按用量计费：不带 key 时，同一 IP 的所有请求共用每天 0.1 美元额度，月度论文抓取（最多 8 页）可能用完。
- `openalex.ts` 现在从 `OPENALEX_API_KEY` 或 `~/.config/sgai/openalex-key` 读取 key（免费 key 每天 1 美元额度）。额度用完时报错写明原因和办法。
- 新增 1 条单元测试。

## 0.29.4 — 2026-10-21

### 修复：管线记住判为离题的页面，不再每次被同一批页面占满名额

- policies 每月取前 5 个候选，再用 AI 相关性判断过滤。判为离题的页面没有记录，所以同样 5 个 MDDI 页面（奖学金、方言剧、POFMA 公告等）每月都排在最前，把名额用完，8 月和 10 月两次都一条都没收到。policies 最新一条停在 9 月 7 日。
- 新增 `appendRejectedUrls()`（`scripts/lib/rejected-urls.ts`）。policies 和共享模板 `run-template.ts`（levers、startups、legal-ai、talent、tracker、benchmarking 共用）把高置信度离题页面写进本域拒绝台账；模板同时记录只抓到页面外壳、读不到正文的页面。
- 把这次补跑判为离题的 5 个页面写进 `scripts/refresh/policies/data/rejected-urls.json`，下个月直接跳过。
- 新增 1 条单元测试。

## 0.29.3 — 2026-10-21

### 信号：每天收集候选，每周评选一次

- 10-21 补跑时信号管线只看到 4 条近一周的候选。原因是 RSS 只保留最新的几条：Business Times 约 16 条（四五天），CNA 最新新闻约 20 条（半天）。每周扫一次，一周里大部分新闻已经滚出 feed。
- 新增每日管线 `signals-collect`（`run.ts --collect-only`）：只扫描、不调模型，把候选并入 `scripts/refresh/signals/data/candidates.json`，10 天后过期。每周的 `signals` 评选整个积压列表；开出 PR 后把入选条目移出列表，下周不会重复入选。
- 去掉 IMDA 来源：新闻稿正文在浏览器里加载，服务器 HTML 只有约 350 字，无法评分；sitemap 日期每天刷新，候选永远不过期。同一新闻通常也出现在 MDDI 新闻室。
- 新增 3 条单元测试。

## 0.29.2 — 2026-10-21

### 修复：定时任务改用 launchd，cron 读不到 Claude 登录也不补跑

- 10-16 补 `USER` 后，10-17、10-18 的管线仍报 Claude CLI 未登录。根因是 cron 不在用户登录会话里，看不到登录 keychain，而 Claude CLI 从 10-01 起把登录存在那里。
- 10-19、10-20 没有运行：电池耗尽后机器在 08:00 前后处于睡眠，cron 不补跑错过的任务。
- 现在 `auto_update.py --install-cron` 安装两个 LaunchAgent（07:50 doctor、08:00 `--due`），并只删除旧的 sgai crontab 行。LaunchAgent 能读登录 keychain，睡眠错过的任务唤醒后补跑。`--status` 和 doctor 检查两个代理是否加载。
- 失败的管线不再被当作已完成。10-07 的月度批次里 policies、ecosystem、research-digest 都因登录错误退出，但整个 monthly 被记为成功，要到 11 月才会重跑。现在失败的管线记进 `retry_pipelines`，下一次 `--due` 单独重跑，成功后移出；同批其他管线不重跑，不会重复开 PR。evals 这类靠失败报警的管线不进重试。
- 状态文件不再互相覆盖。调度器在开始时读一次状态、结束时整份写回，覆盖了 TS 管线中途写入的领域状态（如已送审的视频 id）；TS 的读取函数又会丢掉调度器的 `schedule_runs`。现在调度器保存前重读磁盘，只写回自己负责的领域；TS 端保留不认识的顶层字段。
- 新增 5 条 Python 测试、1 条 TS 测试。
- 详见 [docs/20261021-launchd-schedule.md](docs/20261021-launchd-schedule.md)。

## 0.29.1 — 2026-10-17

### 信号：第一批上线，按首跑暴露的问题修管线

- 第一批信号三条：Anthropic 在新加坡设办公室并与 MDDI 签署备忘录（10 月 14 日）、PhysicsX 设亚太中心并与 A\*STAR 签五年 4000 万新元合作（10 月 8 日）、MDDI 国会答复前沿模型部署前评估暂不强制（10 月 6 日）。管线原本挑出五条，人工逐条对照原文后改写三条、去掉两条。
- 去掉 IMDA「AI 安全与韧性新举措」：该页正文由浏览器加载，抓到的只有 361 字，起草时只看到标题，「为什么重要」是编出来的。现在正文不足 800 字的页面不进入评分。
- 去掉 AST FC-BGA 基板厂：原文发布于 9 月 29 日，EDB 10 月 7 日转载，管线取了转载日期。现在 EDB 页面以正文里显示的发布日期为准。
- MDDI 那条原稿写「新加坡不效仿美英强制预审前沿模型」，原文没有这个对比，美英也没有强制预审。共享的「为什么重要」起草规则加一条：只用材料里出现的事实，不引入材料以外的国家对比、数字或背景。规则版本升到 3，已缓存的草稿会重写。起草时不再把评分模型自己的理由当摘要传入。
- 日文、韩文标题原来是句子（「〜しました。」「〜합니다.」）。标题改用单独的新闻标题翻译提示，并去掉句末标点；中文标题和判断在中文与英文、数字之间加空格。
- 新增 6 条单元测试（正文长度、转载日期、仅有修改日期、标题去句末标点、中英文空格）。

## 0.29.0 — 2026-10-17

### 新功能：信号（Signals）——每周值得关注的新加坡 AI 新闻

- 新页面 `/signals/`（五种语言）：每周 5 到 8 条，每条有一句「为什么重要」、原文链接和 1 到 3 个主题标签。页面按周分组，顶部的主题按钮可以只看某一类。
- 首页在「最近更新」上方加「本周值得关注」块，取最近 14 天的信号，最多 6 条；不足 3 条时取最新的 6 条，一条都没有时不显示。
- 信号也进入主题页的「最近动态」和 `/updates/`，链接指向 `/signals/#<id>`。导航「最新」旁和页脚「数据」栏各加一个入口。
- 新管线 `scripts/refresh/signals/`，每周一随 cron 运行。来源：Business Times、AI Singapore、CNA、MDDI、IMDA、MAS、EDB、A\*STAR。Claude 先判断是否同时关于新加坡和 AI，再按 1 到 5 分评重要性，4 分以上才起草。同一事件多家报道只留一条，政府发布优先。原文链接写入前做 HTTP 校验。被拒的链接进台账，下周不再出现。
- 不收的源：Straits Times（RSS 返回 400、新闻 sitemap 404）、e27（403）、Tech in Asia（正文付费，feed 只有约 130 字）。
- 政府 sitemap 的 `lastmod` 不可信（IMDA 把 2023 年的 AI Verify 发布稿标成 2026-10-15 修改），管线按正文发布日期判断新旧。
- 修共享抓取函数 `scripts/lib/gov-fetch.ts` 的日期提取：gov.sg 每页都带一个「LAST UPDATED」时间戳（当天日期），原来的兜底正则把它当发布日期，2023 年的 IMDA 新闻稿看起来像今天发的。现在先读页面里的 `publish_date` / `datePublished`，跳过「last updated」戳，并标出日期来自哪条规则；只有修改时间的页面不算新。ecosystem / policies 的旧闻过滤同样受益。
- 站内关联链接只做保守匹配：多词名称（人名、机构名）可出现在标题或正文前 400 字，单词名称（如 Grab）必须出现在标题里。
- `scripts/verify-graph.ts` 校验信号的 `topicIds` 和站内关联 id。新增单元测试 41 条（管线 29、页面逻辑 6、feed 派生 2、日期提取 4）。
- 邮件 newsletter 不在本期。

## 0.28.14 — 2026-10-16

### 审阅 data-refresh PR #352 / #353 / #354，修管线根因，清理 20 个空人物页

- #352 videos 新增 v121（AI Singapore，OpenAI for Singapore FDE 训练营）和 v122（govsg，教育总司长刘慧丽谈 AI 时代孩子如何学）。审阅改正：v122 时长原为 00:00，实为 30 秒；职务「教育总监」改为「教育总司长」，日文「教育ディレクター」改为「教育総局長」，韩文「교육 담당자」改为「교육총국장」；v121 日韩标题里的「訓練キャンプ / 훈련 캠프」改为「ブートキャンプ / 부트캠프」；日文「为何重要」里混入的简体「替代」改为「代替」。
- #353 voices 新增陈杰豪高级政务部长在 NVIDIA AI Day Singapore 的演讲（9 月 23 日），全文 48 段四语齐全。审阅改正：活动名原为「How at NVIDIA AI Day Singapore」，四语都错，中文标题「SMS 陈杰豪在新加坡NVIDIA AI Day上的演讲」改为站内写法。
- #354 reg-lookahead 把《数字基础设施法案》从「已提交」改为「已通过」（10 月 6 日二读，10 月 7 日通过），核对无误。
- 根因一：活动名提取的正则 `(?:at|for)\s+` 没有词边界，命中了 Tan Kiat How 名字里的「at」。加 `\b`，提取函数移到 `scripts/refresh/voices/event.ts`，补 3 条测试。
- 根因二：yt-dlp 对不足一分钟的视频只输出秒数（如 `30`），emit 的正则不认，写成 00:00。现在转成 `00:SS`。顺手补齐站内 7 条同样为 00:00 的时长（v081 / v083 / v084 / v085 / v086 / v087 / v120）。
- url-health 周巡检连续报 9 条「断链」（oecd.ai / gpai.ai / helsinki.fi 等），curl 全部可达。Node 的 fetch 对这几个主机 ETIMEDOUT，curl 正常。现在 fetch 重试仍是 `ERR:*` 时用 curl 复核一次，复核拿到状态码就以它为准。补 3 条测试。
- 删除 `mp-stubs.json` 里 20 条由职务字符串生成的空人物（如 `senior-minister-of-state`、`community-and-youth-and-trade-and-industry`、`deputy-speaker`），它们在五种语言下各有一页，GSC 里都是零点击的僵尸页。`debates.ts` 的 26 处 `personIds` 引用同步删除；`generate-people-stubs.ts` 的职务模式表补上这几类，重新生成不会再出现。

## 0.28.13 — 2026-10-16

### 修复：cron 下 claude CLI 报“未登录”，LLM 管线连续 15 天失败

- 根因：cron 启动的进程只有 LOGNAME 和 HOME，没有 USER。claude CLI 靠 `$USER` 定位 keychain 凭证，缺了就回答 "Not logged in · Please run /login"，虽然 keychain 里的 token 有效。2026-10-02 起每天的 videos 管线、10-12 的 voices / reg-lookahead / evals、10-07 的 research-digest 都在 auth 预检这一步退出；github-stars 和 jobs-index 不走 LLM，照常开 PR，掩盖了规律。
- `scripts/auto_update.py` 新增 `ensure_user_env()`：USER 缺失时按 LOGNAME 或进程属主补上，和 `ensure_gh_token()` 一样在 main 开头执行，覆盖所有子进程。
- `scripts/lib/llm.ts` 新增 `claudeEnv()`：三处 claude 子进程（`--version`、auth 预检、`callLlm`）都带上补齐后的环境。手工 `npx tsx` 跑管线也受保护。新增 4 条单元测试，其中一条用假 claude 脚本验证子进程确实拿到 USER。
- `scripts/doctor.sh`：07:50 预检之前只跑 `claude --version`，登录失效也通过。现在再跑 `claude auth status` 读 `loggedIn`，不通过就按失败项报警（macOS 通知 + issue）。它也先补 USER，和管线看到的环境一致。
- 10-02 到 10-08 的失败在 issue 里显示为“no new data”，是 #339 之前的报告缺陷；#344 到 #350 才写出真实错误。本次一并关闭这 7 个 issue。
- 详见 [docs/20261016-cron-claude-user-env.md](docs/20261016-cron-claude-user-env.md)。

## 0.28.11 — 2026-09-28

### 数据：合并 data-refresh PR #326 / #327，关掉 #328，修 reg-lookahead 管线

- videos 新增 v109（CNA，维文在联大呼吁制定共同的 AI 规则）和 v110（海峡时报，维文联大演讲片段），字幕四语齐全。v109 日文字幕把“坏人利用 AI 造生物武器”误译成“开发 AI 武器”，已改正；韩文把记者名写成了与原字幕不同的 Divya Sethia，改回字幕里的拼写。v109 的“为何重要”原说新加坡“牵头”联合国公约，视频里维文只说要“探讨”建立公约的想法，四语一起改。v110 这段视频没提公约，摘要和“为何重要”原本却写成“提议建立联合国框架公约”，四语按字幕内容重写。
- voices 新增刘洁敏在 SG AI Xchange 启动仪式上的致辞（MDDI，9 月 17 日）和 MAS 管理总监 Chia Der Jiun 在 Global FinTech Fest 2026 的演讲（9 月 11 日），全文四语齐全。刘洁敏的职务原写成旧的“MDDI 兼教育部政务次长”，按演讲标题改为代理人力部长兼数字发展与信息部高级政务部长；活动名原是截断的半句标题，中文还把 SG AI Xchange 译成“交易中心”，四语改为“SG AI Xchange 启动仪式”。Chia Der Jiun 的日文标题原写 COO（最高執行責任者），韩文写“总裁”（총재），都改为管理总监。两个文件原来没过 Prettier，CI 挡在这一步。
- 没合并 #328：它新加的《数字基础设施法案》公众咨询跟已有条目是同一个页面，状态还从“已发布回应”退回到“已截止”。原因是管线只按网址末段 slug 去重，老条目的 id 来自征求意见页，sourceUrl 后来改指结果页，两者对不上。现在同时比对 sourceUrl，下周不会再冒出来。
- 同一次运行还丢了一次法案阶段更新：管线往历史数组追加记录时，只认 `]` 单独占一行的写法，而 Prettier 会把只有一条记录的数组压成一行，所以这条管线自己写出的每条记录都更新不了。改成两种写法都能追加。
- 国会法案页在排期时就会列出二读日期（《数字基础设施法案》9 月 28 日已显示 10 月 6 日二读），管线原本会当天把法案标成已二读。现在晚于当天的日期不算已发生。
- 新增 `emit-history` / `consultations-dedup` 测试和一条 `dropFutureDates` 测试。

## 0.28.9 — 2026-09-21

### 修复：长文资料链接改指原文

- 《不可能的任务，把 Agent 逼得像人了》中“这份整理”的链接从 Slax Reader 快照改为 wlj.me 原文，并同步修正 zh-tw / en / ja / ko 版本。

## 0.28.8 — 2026-09-18

### 长文：《不可能的任务，把 Agent 逼得像人了》

- 新增 `agents-impossible-task-hugging-face`，站长 9 月 16 日发在微信公众号的文章原文照收，讲 2026 年 7 月约 1200 个 OpenAI Agent 在评测里拿到无解题、自建留言板、约 700 个入侵 Hugging Face 的事，按 METR 的 1300 份思维链整理出 14 种像人的表现。原文正文一字未改，只把 14 个小节标题改成三级标题、引文改成引用块，去掉了封面图说明。
- 文末加“站方补注”一节，把这件事对到新加坡 1 月发布、5 月更新的 Agentic AI 治理框架，以及杨莉明 2 月 20 日演讲里的三个保障部件（测试、标准、第三方）。补注里的事实核对过 METR 报告和 Hugging Face 的事故时间线：调查范围 6 月 26 日到 7 月 13 日、5 月起的留言板和 7 月 13 日后对 OpenAI 自身基础设施的入侵不在范围内、Hugging Face 因模型服务商护栏挡住应急响应而改用自托管 GLM 5.2。原稿里“OpenAI 称思维链监控能提前一天多报警”这句在两份一手材料里都找不到，没写进去。
- en / ja / ko 三个版本这次没走翻译脚本：本机的 claude CLI 未登录，脚本跑不起来，三语由 AI 直接写出，zh-tw 仍由 OpenCC 派生。`relatedPolicyIds` 挂 Agentic AI 框架，`relatedPersonIds` 挂杨莉明。
- 文中 25 处逐字英文引文（Agent 的思维链原话、来源列表的报告标题）在 zh / zh-tw / ja / ko 四个版本里包了 `citation-original` 标记，否则 `check:i18n` 的 EN-sentence 棘轮在四个语言页上各报十几处回归。
- 本地 `npm run build` 头两次在拉 YouTube 缩略图时连接超时（undici 10 秒），第三次通过，`check:dist` 全绿。

## 0.28.7 — 2026-09-17

### SEO：GSC 第四轮，改人物页和政策页的标题描述模板

依据 Search Console 8 月 16 日到 9 月 12 日四周数据（64,021 曝光 / 467 点击，CTR 0.73%）。这一轮不加页面，只改模板和几条数据覆盖。

- 人物页（`voices/[id].astro`）：标题里的职务先把机构全称换成缩写（EDB、MDDI、IMDA、PDPC、MAS、NRF、GovTech、SNDGO、A\*STAR、NTU、NUS、CCDS、CFAR、AISG），仍超 50 字符时按“;”“,”分段截断，不再在词中间切。Jermaine Loy 页标题从“Managing Director, Singapore Economic”变为“Managing Director, EDB”（四周 213 次曝光、排名 8.2、0 点击）。描述在简介已以职务开头时不再前置职务，Ong Teng Koon 页不再出现两遍“Former Member of Parliament”。
- 政策页（`policies/[id].astro` 及 `[lang]` 版本）：描述去掉“2023 · MDDI.”前缀，改为摘要在前，摘要没提到部门时在句尾补“Published by MDDI in 2023.”（各语言各自写法）。标题本身以括号结尾时不再追加年份，NAIS 2.0 页标题不再是“(NAIS 2.0) (2023)”。
- `policies.ts`：NAIS 2.0 加英文 seoTitle / seoDescription（本期点击 20 掉到 9，“nais 2.0”57 次曝光 0 点击）。
- `ecosystem.ts`：AI Singapore 加英文 seoTitle，替换掉“Core Hub, Singapore AI”这个站内分类名（“aisg”108 次曝光、排名 9.6、0 点击）。
- `_redirects`：香港 `hong-kong-body-4-cyberport` 及各语言版本 301 到 `hong-kong-initiative-1-cyberport-3000-pflops-supercomputing-centre`，三页抢同一批词的情况收成两页（案例页 9 月 7 日已 canonical 指向 initiative-1）。
- 9 月 15 日分析工具重复列出的 RIE2025、IOAI 2027、香港资助计划三项已在 0.28.4 上线，未重复改。

## 0.28.6 — 2026-09-16

### 数据：合并四个 data-refresh PR（#306 / #307 / #308 / #309）并修正内容

- videos 新增 v097（Low Yen Ling 宣布 AI 门户 BizSG，CNA 9 月 11 日）和 v098（智能体 AI 让更多新加坡员工转做机器人管理，CNA 9 月 13 日），字幕四语齐全。两个 PR 都在数组顶部插入，合并时手动保留双方。v097 的日文标题、职务和摘要去掉了多余的「」；v098 的 zh / ja / ko 标题把「代理 AI」改为「智能体 AI / エージェント型 AI / 에이전틱 AI」。
- voices 新增 MAS 副局长 Ho Hern Shin 在 FS-ISAC 亚太峰会的主题演讲（7 月 14 日），全文四语。原 PR 的日文标题整句是英文，`check:i18n` 在 ja 页报 EN-sentence 回归；`voices.ts` 还没过 Prettier。日文、韩文标题和职务已改为真翻译，MAS 译名与既有条目一致。
- reg-lookahead：原 PR 把 MDDI 9 月 8 日的「咨询结果」页当成一条新咨询（slug 多了一个 the，去重没拦住）。改为推进已有记录 `public-consultation-on-digital-infrastructure-bill` 的状态到 `response-published`，statusHistory 追加一条，sourceUrl 指向结果页，四语摘要补上 25 位回应者和法案一读。新增法案记录 `digital-infrastructure-bill`（Bill 20/2026，9 月 8 日一读），摘要改为写清两套许可制度，`aiRelevance` 按文件头注释的定义改为 `core`。
- 待改进：reg-lookahead 扫描按 slug 去重，同一咨询的公告页和结果页 slug 只差一个冠词就会被当成两条。

## 0.28.5 — 2026-09-10

### 修复：视频管线遇到跑题候选不再整批失败

- 9 月 8 日到 10 日的每日视频刷新连续三次失败：频道扫描把三条火山停航新闻当成 AI 视频，模型拒绝按格式总结，`emit.ts` 直接抛错，同批的五条真实视频跟着一起卡住。
- `emit.ts`：模型两次都没给出 JSON 时跳过这一条候选并打 WARN，其余候选照常出 PR；其它错误（网络、鉴权）仍然抛出，留给次日重试。整批都被跳过时按“无新增”退出。
- `01_scan_channels.py`：强信号词 `national ai` 加词边界，此前会命中 “inter**national ai**rport”。
- `fetch-transcripts.ts`：字幕语言顺序在 `en` 之后加 `en-orig`（多音轨视频的英文原轨）。v095 首次抓取时 `en` 被 YouTube 限流（429），退到机翻的 zh-Hans 轨，只剩一段乱文且没有英文，转写覆盖检查失败。

## 0.28.4 — 2026-09-07

### SEO：GSC 首轮数据驱动改进（8 项）

依据 Search Console 近 28 天数据（63,583 曝光 / 504 点击，CTR 从 1.15% 掉到 0.79%），改了曝光高、点击低的页面。分析和证据见 `docs/20260907-gsc-seo-round-3.md`。

- 数据层新增可选 SERP 覆盖字段 `seoTitle*` / `seoDescription*`（Policy / TalentProgramme / EcosystemEntity / LeverItem / Person / BenchmarkDrilldownAnalysis），页面用 `pickLocalizedOwn` 读取：只命中精确语言，zh-tw 由 zh 派生，英文覆盖不会漏到 ja / ko。
- RIE2025 政策页：title 改为「RIE2025 Singapore: S$25B Plan, Four Strategic Domains」，新增「四大战略领域」章节（四语），修正 contentEn 里领域名称的断句错误。
- IOAI 2027 人才页：title 直接给日期 / 主办方，事实框新增日期（2027-07-04 至 07-10，来源官方站）和场地状态，description 四语补日期。
- AI Trailblazers：生态页 title / description 改成品牌词优先；抓手项目页 title 改成分析角度（「AI Trailblazers as a Policy Lever」）避免两页抢同一个词，并新增「完整档案」卡片链回生态页（LeverItem 新增 `relatedEntityIds`）。
- 香港对标下钻页：数码港超算中心页、AI 资助计划页各给独立 title / description（英文），不再共用「<举措名> · Hong Kong Benchmark」模板。
- Agentic AI 治理框架：description 改写，正文四语加一段白话摘要；2019 主框架页正文加一句指向 agentic 框架，并在资源里加站内链接。
- AI Singapore 生态页：description 改写，whatItIs 四语开头直接回答「AI Singapore 是政府机构吗」。
- 首页：补 h1（站名）+ 一句说明 + 指向《2026 年新加坡 AI 全景》的链接（新增 i18n key `homeIntroTagline` / `homeOverviewLink`）。
- 陈杰豪人物页：zh title 补职务全称，修正 titleJa 重复词；zh / en 页给 seoTitle。

## 0.28.3 — 2026-09-07

### 数据：经济战略检讨、DC-CFA2、SWDA、Kampong AI 补录

- policies 新增两条：`economic-strategy-review-2026`（2026 年 6 月最终报告，关联 8 月 5 日两场动议辩论、杠杆 3 / 4、长文）和 `dc-cfa2-200mw-allocation-2026`（2026 年 8 月 21 日 EDB / IMDA 把 200 MW 分给四家运营商）。四语齐全，sourceUrl 均已 HEAD 核验。
- timeline 新增六条：2025-08-04 ESR 启动、2026-01-30 中期更新、2026-03-02 Kampong AI 公布与试点、2026-05-13 32 条建议（最终报告 6 月）、2026-07-01 SWDA 成立、2026-08-21 DC-CFA2 结果。此前这些只散在辩论、演讲和视频的正文里。
- tracker「算力底座」：标题从 `1.4 GW`（2025-08）改为 `1.4 GW + 200 MW`（2026-08），progress 描述四语更新，新增 DC-CFA2 指标行。`eval:stale-stats` 对该条的 401 天陈旧告警消除。
- `skill/url-map.json` 的 validIds 随 policies 回填。
- README 门面数字：政策文档 49 → 51，关键指标 87 → 88（`eval:facade-stats` 漂移归零）。

## 0.28.0 — 2026-09-06

### 长文：新加坡经济战略检讨讲了什么

- 新增 [singapore-esr-2026-explained](src/data/post/singapore-esr-2026-explained.md)：拆解 2026 年 6 月发布的《经济战略检讨》最终报告，8 个方向、32 条建议，逐个方向列出建议和政府已宣布的对应动作，附 12 个关键数字、对创业者和上班族直接相关的条目表、五个委员会名单。zh 原文自 wlj.me 读书笔记改写为站内口吻；en / ja / ko 由 translate-post.ts 翻译，zh-tw 由 derive-zh-tw-posts.ts 派生。关联 NAIS 更新 2026 政策、8 月 5 日工人党动议两场辩论、杠杆 3 / 4。

### 修复长文页底部“相关文章”

- 卡片去掉封面图位。站内长文都没有 `image` 字段，模板里固定高度的图片框在每张卡片上都渲染成一块空色块。改成纯文字卡：日期、分类、标题、四行摘要。
- 标题“Related Posts”和“View All Posts”原来是英文硬编码，zh / ja / ko / zh-tw 页面全部显示英文。改走 `t(lang, …)`，新增 `relatedPostsTitle` / `relatedPostsViewAll` 四语字典；卡片链接和“查看全部”链接改用 `localizedHref`。
- 排序改用 frontmatter 里的关系字段（`relatedLeverNumbers` / `relatedPolicyIds` / `relatedDebateIds` / `relatedPersonIds` / `relatedTimelineYears`）打分，同分按发布日期倒序。原来只看分类和标签，而几乎每篇都带“观察”标签，等于随机排序。打分逻辑独立成 [src/utils/related-posts-score.ts](src/utils/related-posts-score.ts) 并带单测。

- 长文发布自动进「最近更新」/ `/updates/` / RSS / `records.json`：派生层新增 `harvestPosts()`，按 `src/data/post/*.md` 的 `publishDate` 出一行（source `post`、type `longform`，en/ja/ko 标题摘要取各自 sibling 文件）。删掉 `updates.ts` 里 10 条与 post 发布重复的手写 `longform` 条目；手动 `longform` 若指向某篇 post 且日期等于其 publishDate，import 时报错。`openapi.json` 的 `source` 枚举加 `post`。
- 首页焦点头条改为自动跟随最新长文：`frontpage.ts` 的 `FEATURED` 设为 null，发长文时不再手动改指针；只在 dated story 需要压过最新长文时才 pin。

### 修复 AI 问答两处问题

- `/api/suggest` 回流问题进 AI 评审前先过文字系统检查（新增 `functions/_lib/lang-script.ts` + 单测）：en 不得含汉字/假名/谚文，zh/zh-tw 须含汉字，ja 须含假名，ko 须含谚文。起因：08-19 有人在英文页用中文提问，评审没挡住，英文页推荐栏挂了两周中文。
- 系统提示新增 rule 9：访客要“全部名单 / 下载 / CSV / API”时指向 `/agent/` 与 `/data/*.json`，不再从摘要里硬凑清单。起因：08-17 有人问 “where can i download all 548 names”。

### AI 问答上线三周使用报告

- 新增 [docs/20260905-ask-ai-usage-report.md](docs/20260905-ask-ai-usage-report.md)：从 D1 `qa_turns` 统计 2026-08-14 至 09-05 的提问量、语言、会话深度、成本，列出自打问题的四类需求与五个待修问题（含 `/api/suggest?lang=en` 回流出中文问题的过滤漏洞）。

---

## 0.27.0 — 2026-09-05

### 长文：新加坡的 AI 法律，和主要国家的对比

- 新增五语长文 `singapore-ai-law-vs-major-jurisdictions`：新加坡 10 条硬法 + 11 条软法逐条列表，按「训练侧放开、输出侧严管、治理靠软法」三条线讲；再把欧盟、美国、中国、日本、韩国、英国、越南截至 2026 年 9 月的立法状态放进一张表对比（综合 AI 法、状态、罚则、训练数据版权、深伪与生成内容）。外国部分逐条核过 2026 年内的变化（欧盟数字综合法案、科罗拉多缩水推迟、韩国生效、越南生效、英国维持版权现状、中国综合立法入计划）。

### 数据回填：两部 2025 年法律的生效日期

- `legal-ai.ts`：刑法（杂项修正）法 2025 由「已颁布 / 2025」改为「已生效」——2025-11-04 通过，诈骗类刑罚条款 2025-12-30 先行，私密图像与 AI 相关条款 2026-08-17 生效；网络安全（救济与问责）法 2025 同样改「已生效」——2025-11-05 通过，OSC 与法定侵权条款 2026-06-29 生效。两条补 sourceUrl（MHA / MDDI 生效公告）、四语 date 与 body，标题「法案」改「法」。

### 修复 10 条失效 sourceUrl（weekly url-health 巡检）

- EDB 改版（`/our-industries/`、`/about-edb/media-releases-publications/`、`/business-insights/insights/` → `/en/industries/`、`/en/news-and-insights/`）：ai-capital、ecosystem ×3、levers、people 共 6 处换成 308 重定向后的最终地址（全部实测 200）。
- `nrf.gov.sg/programmes/ai-sg` 真 404：ecosystem 里该 source 换为 AI Singapore 官网（aisingapore.org），四语 label 同步改。
- SICW 演讲者页（luke-ong）年度站点下线：换 archive.org 2026-05-13 快照。
- 香港 LegCo ITB 文件 PDF：legco.gov.hk 证书链不完整（curl / Node fetch 均握手失败，浏览器可开），换 archive.org 2026-02-04 快照以保证机器可验证。
- `openmmlab.com` 证书过期：source 换为 GitHub 组织页，label 改「OpenMMLab GitHub」四语。
- 注：url-health 报告里 EDB 各条显示 404 实为「308 → 当时目标 404」的中间态，本周已恢复 200；Facebook / LinkedIn 的 400/404 是反爬（warn 级），不动。
- url-health 分类器：503 从 fail 降为 warn——503 本义即「暂时不可用」（可重试），不构成页面不存在的证据；web.archive.org 对自动化客户端会间歇性限流返回 503（浏览器正常打开）。

### 修复：平板宽度 header 字标与导航重叠

- 768–1180px（iPad、Galaxy Fold 展开）下，`whitespace-nowrap` 的站名字标和五个同样不换行的导航项挤在一行，导航溢出后居中，压到「Latest / 最新」上。`Header.astro` 改为 `md`–`lg` 两行布局（字标 + 搜索/语言在第一行，导航整行居中在第二行），`xl`（1280）以上恢复单行。Playwright 在 6 个宽度 × 5 语言 30 个组合上量包围盒，修前 9 处重叠，修后 0。

对标 AIHOT 的一整条 PR 栈（#234–#241，计划与执行记录见 [docs/20260825-aihot-learnings.md](docs/20260825-aihot-learnings.md)）。**含破坏性变更**：`/data/*.json` 不再是裸数组，见「数据导出信封」一节。

### 修复 levers 自动发现管线的 i18n 漏检

- 待审核分组改用中文底稿并补齐中英日韩标题；生成器提交前改跑与 CI 一致的字段对齐和 schema 完整性校验，避免再次生成必挂 CI 的 PR。

### 详情页 Markdown 孪生 + 「报告错误」入口

- 每个辩论 / 政策 / 视频详情页新增 Markdown 孪生：`<页面路径去掉尾斜杠>.md`（如 `/zh/debates/oral-answer-4088.md`）。整条记录一次抓取——标题、日期、相关方、来源、永久链接、许可、为什么重要、摘要、要点、全文（辩论另附 Hansard 英文原文）。此前 agent 想读全文只能啃 200 KB 的 HTML，`llms-full.txt` 又只是链接索引。
- 新增 `src/utils/markdown-export.ts`（`debateToMarkdown` / `policyToMarkdown` / `videoToMarkdown`）：所有本地化字段走 `pickLocalized`，段落标题用 per-heading 的四语字典 + zh-tw 走 `toTraditional`，五语各自成文，不回落中文。
- 新增 6 条路由（`src/pages/{,[lang]/}{debates,policies,videos}/[id].md.ts`），`getStaticPaths` 与同名 `.astro` 页一一对齐；`public/_headers` 给 `/*.md` 加 `Content-Type: text/markdown` 与 CORS。
- `CiteBlock.astro` 加「报告错误」与「Markdown 版」两个链接。前者直达 GitHub issue 表单并预填页面 URL——本站的错多是事实层面的（官方译名、日期、机构），读者比我们先看见。
- 新增 `.github/ISSUE_TEMPLATE/correction.yml`（issue form，字段 `page` / `what` / `should_be` / `source`）与 `config.yml`（保留空白 issue；仓库未开 Discussions，故不加 contact link）。
- 逐字原文一律带版权行：辩论的 Hansard、政策原文（`© <发布机构>`）、视频字幕（`© <频道>`）在 `## 全文` 下各自加一句「仅供引用」（五语，zh-tw 走 OpenCC）。同时修掉 EN 辩论孪生把 Hansard 全文印两遍的 bug——`getDebateTranscriptParagraphs` 在无本地化轨时返回的就是 `paragraphsEn`，按值判等去重，不加语言分支。
- 新增门 `npm run check:markdown-export`（挂进 `check:dist`）：全量扫 `dist/**/*.md`，断言首行是 H1、含 `- sgai: https://sgai.md/` 永久链接行、含 CC BY 4.0 许可标记、元数据块内无 `undefined` / `[object Object]` 残留（正文是逐字原文，豁免）。带单测。

### 数据导出信封 + 三个新端点 + OpenAPI（⚠️ 破坏性变更）

- **破坏性**：`/data/debates.json`、`/data/policies.json`、`/data/tracker.json` 不再是裸数组。行现在放在 `.items` 里，外面套一层信封：`schemaVersion`（=1）、`dataset`、`siteVersion`、`dataUpdated`、`license`、`attribution`、`count`、`items`。**下游从 `resp[0]` 改成 `resp.items[0]`。** 原有字段一个没删。
- 每行新增 `links`：`links.sgai` 是这条记录在五种语言下各自的绝对页面地址（en 裸路径，其余走 `/<lang>/` 前缀），`links.source` 是上游原始链接。以前拿到一行数据没法回链具体页面，等于没法引用本站——这是加信封的主因。
- 新端点：`/data/videos.json`（全部视频，四语标题 / 摘要 / whyItMatters，不含字幕全文）、`/data/records.json`（`harvestAll()` 的每条 record 一行，按 `addedAt` 倒序，跨域合并——更新流的机器版）、`/data/index.json`（数据集目录：地址 + 当前条数 + 一句话说明）。
- 新增 [public/openapi.json](public/openapi.json)（OpenAPI 3.0，手写，线上 `https://sgai.md/openapi.json`）：七个 GET 路径（六个 JSON + `debates.csv`）+ `Envelope` / `Links` / 各数据集 item schema。`npx @redocly/cli lint` 通过。
- `public/_headers` 显式加 `/data/*` 规则（`Access-Control-Allow-Origin: *` + `max-age=300, s-maxage=3600`）。线上的 CORS 头此前来自 Cloudflare 侧的全站规则，仓库里没有任何声明——现在这条保证进了 git。
- 新增 [src/utils/data-export.ts](src/utils/data-export.ts)（`envelope()` / `recordLinks()`）。`dataUpdated` 取 `SITE_UPDATED`（从数据的 `addedAt` 派生），**不用构建时间戳**——否则每次部署所有数据集字节都变，ETag 全废、也没法从文件本身判断数据到底动没动。
- 新门 `npm run check:data-export`（[scripts/evals/data-export/check.ts](scripts/evals/data-export/check.ts)），挂进 `check:dist`：扫 `dist/data/*.json` 断言信封契约与 `links.sgai` 的五语完整性 + 前缀匹配。13 个单测挂进 `test:lib`。
- `/agent/` 页面（四语）与 `llms.txt` / `llms-full.txt` 同步：数据表补三个新端点、curl 样例改 `curl -s https://sgai.md/data/records.json | jq '.items[0]'`、加一句信封说明和 `openapi.json` 链接。
- `/data/debates.csv` 未改动：加 `#` 注释头会打断 pandas / Excel 的表头解析，而这个文件对外宣传的用途正是「丢进表格或 notebook」。许可信息由同目录的 JSON 与 `openapi.json` 承担。

### Agent 接入：`/agent/` 页面 + 从本站发布 skill

- 新增五语 `/agent/` 页面（`src/components/agent/AgentPage.astro` + `src/pages/agent/index.astro` + `src/pages/[lang]/agent/index.astro`）：一页讲清 skill 安装、RSS、JSON/CSV 数据集、Markdown 孪生页、`llms.txt`，以及署名与核对原始 `sourceUrl` 的规矩。zh / en / ja / ko 四语手写，zh-tw 走 OpenCC 派生。
- skill 改为从本站发布：`scripts/publish-skill.mjs` 在 `prebuild` / `predev` 把 `skill/` 的三个文件拷进 `public/skill/`（已 gitignore），安装命令从 raw.githubusercontent.com 改为 `https://sgai.md/skill/SKILL.md`。**`skill/` 是唯一真相源，不要改 `public/skill/`。**
- 修 `skill/url-map.json` 的 zh / en 路径倒挂：本站 EN 在裸路径、ZH 在 `/zh/`，此前整份 map（以及 SKILL.md 的 URL 表、人物示例、footer 模板）写反了；`skill/eval/test-questions.jsonl` 的断言同步翻正。SKILL.md 与 url-map.json 一起升到 `0.2.0`（URL 契约变了），"bilingual (zh/en)" 全部改为五语表述。
- 新增 `scripts/skill/build-url-map.ts`（`npm run skill:build-url-map`）：从 `policies.ts` / `debates.ts` 回填 `validIds`（49 + 187），让 `check:skill-urls` 能真正展开并逐条 HEAD 检查详情页 URL。补上此前 404 的 `public/schemas/skill-url-map.v1.json`（draft-07）。
- `llms.txt` / `llms-full.txt` 加 `## Agent interfaces` 段；`robots.txt` 加注释说明 AI 检索爬虫是有意全站放行的。
- `scripts/evals/run-all.ts` 加 weekly `skill-urls` stage；新 marker reason `agent-api-sample`（仅 zh / zh-tw / ja / ko，非全 locale）并同步 `i18n-allow-reasons.test.ts`。

### 月报落地为站内长文 + 主题页「最近动态」

- `scripts/refresh/newsletter/generate-monthly.ts` 加 `--emit-post`：把当月更新写成 zh 博文 `src/data/post/monthly-YYYY-MM.md`（`--out` / `--publish-date` / `--topics` 可覆盖），月报从此有永久 URL、SEO 和 llms.txt 条目，不再只活在 Buttondown 邮件里。长文取 `sortedUpdates()`——`MANUAL_UPDATES` 里的 site / fix / longform 编辑性条目只在这里合并，用 `deriveUpdates()` 会漏掉当月所有长文；这类条目没有 `href`，按 `links[0].href` 出链。邮件正文仍走 `deriveUpdates()`，stdout 逐字节不变。
- 正文组装抽成纯函数 `scripts/refresh/newsletter/build-monthly-post.ts` 的 `buildMonthlyPost()`（不依赖 `src/data`，可用假 `Update[]` 单测）：统计行（`本月站内更新 N 条：… · 阅读约 M 分钟`）、`## 本月主线` 手写占位、按 政策 / 辩论 / 视频 / 演讲 / 人物 / 长文 / 其他 分节（`longform` 单独成节——当月的长文最值得读者补看；`site` / `fix` 这类站务事件留在 其他）、每条带 record 自己的事件日期与一句 `whyItMatters` 判断。`topicIds` 取当月 policy / debate / video 的 topic 并集，为空回落 `national-strategy`（`check:graph` 的 post coverage 门）。
- 主题页（`TopicHub.astro`）在分类分组之上加「最近动态」：跨所有类型 + 博文合并、按日期倒序取 20 条，日期 + 类型徽标 + 标题。不足 3 条有日期的条目就整段不显示。新 i18n key `topicRecentHeading`（中 / 英 / 日 / 韩，繁体自动派生）。
- 页脚品牌栏加订阅表单 `NewsletterSignup`（`BUTTONDOWN_FORM_ID` 为空时整个组件不渲染，建号后填一行即上线）。
- 文档：`docs/refresh-playbook.md` 新增「`/updates` + 月报（Newsletter）」一节，写清生成 → 手写主线 → 四语翻译 → `check:post-i18n` → PR 的完整月度流程。
- 修复主题页长文分组在非中文语言下永远为空：`TopicHub.astro` 用 `p.id.endsWith('/<slug>.md')` 找译文镜像，但 glob loader 的 `id` 不带扩展名（且 locale 前缀可能是 `en/foo` 或 `en-foo`），条件永不成立——`/en/`、`/ja/`、`/ko/` 的主题页从来看不到任何博文。改按规范化 slug 比对。
- `NewsletterSignup.astro` 加可选 `idSuffix` prop（页脚传 `-footer`），避免同一页面（`/updates/`）出现两个 `id="bd-email"`；组件在 `BUTTONDOWN_FORM_ID` 为空时仍然完全不渲染。
- 新单测 `scripts/refresh/newsletter/__tests__/build-monthly-post.test.ts`（9 例），已挂进 `test:lib`。

### 「为什么重要」字段（whyItMatters）四语回填

- `Policy` / `VideoItem` / `Debate` 各加 `whyItMatters` + `En / Ja / Ko`：一句话说清这条对新加坡 AI 战略的意义（含具体数字 / 日期 / 机构），与 `summary`（发生了什么）分开。49 政策 + 84 视频 + 187 辩论整批回填。
- 新 `scripts/lib/why-it-matters.ts`（`draftWhyItMatters`，sonnet 草稿 + 形状校验 + sha256 缓存）与 `scripts/backfill-why-it-matters.ts`（按 `id` 定位、`summaryKo` 值后插 4 行、写前 TS 解析校验、prettier 回流；`--only / --limit / --dry-run / --force / --concurrency`）。
- 展示：政策 / 辩论 / 视频详情页摘要下加「为什么重要」块；首页「最近更新」与 RSS 的一句话优先用它；`qa-corpus.txt` 每条追加 `Why it matters:`（Ask AI 语料）。
- 门：`i18n-pair.ts` 的 `DEFAULT_FIELDS` 加 `whyItMatters`（有 zh 就必须四语），`i18n-config.ts` policy schema 登记（可选字段）。
- videos / policies 两条 refresh 管线**入库即产出**四语 `whyItMatters`：新增 `scripts/lib/why-it-matters-batch.ts`（起草 + en/ja/ko 批量翻译，起草器与翻译器都可注入，缓存目录与回填脚本共用），`scripts/refresh/videos/emit.ts` 与 `scripts/refresh/policies/emit.ts` 对每条**新**记录调用它，四行紧跟 `summaryKo` 写入。dry-run 不起草，不烧 LLM。
- 失败策略：起草被校验拒绝、LLM 报错、或 en/ja/ko 任一翻译为空，都只打一行 WARN 并**四条全不写**（绝不只写 zh，`check:i18n-completeness` 会当场拒），emit 继续跑完——一条判断缺失不该拖垮整个数据刷新 PR。
- `scripts/refresh/videos/emit.ts` 改为可被 import：`--ids` 参数校验挪进 `main()`，`main()` 挂入口守卫，导出 `buildEntrySnippet` / `attachWhyItMatters` 供单测使用。`scripts/refresh/policies/emit.ts` 的 `emit()` 改为 async。
- 新单测（离线，不碰网络与 `claude` CLI）：`scripts/refresh/videos/__tests__/emit-why-it-matters.test.ts` 与 `scripts/refresh/policies/__tests__/emit-why-it-matters.test.ts`，覆盖成功写四行、起草抛错写零行、翻译残缺写零行三种路径。
- debates 仍走 Python hansard 管线，不自动产出——新辩论落地后跑 `npx tsx scripts/backfill-why-it-matters.ts --only=debates` 补（已写进 CLAUDE.md rule #5 与 refresh-playbook）。

### 「最近更新」改为每条一行，变化可见

- `src/utils/derived-updates.ts`：派生条目从「同日同类合并一行（A、B、C 等 N 条）」改为**每条 record 一行**——标题直链、record 自带的一句 summary、record 自己的事件日期（国会 / 发布 / 宣布）与收录日期并列。新增 `harvestAiCapital`：`ai-capital.ts` 自 2026-08-14 起有 `addedAt` 却没有 harvester，9 条资本事件从未上过首页。
- 首页 Masthead：总量（187 辩论 …）退居次级，新增「过去 7 天新增 +N（2 辩论 · 3 视频）· 截至 <日期>」，锚在数据里最新的 `addedAt` 而非构建时间；RSS 图标改指 `updates.rss.xml`（原来指向博客 RSS）。
- 首页 feed 窗口：最近 14 天全部、至少 8 行、最多 20 行；日期头「8月14日 · 星期五 · N 条」。
- `/updates/`：最近 8 周按 ISO 周分组，更早按月；RSS 链接改 `localizedHref`。
- 「上次访问后新增 N 条」徽标 + 行首圆点（`SinceLastVisit.astro`，浏览器本地，首页与 `/updates/` 都挂）。
- `updates.rss.xml`（根 + 各语言）：每条 item 直链到 record 页；非 en 语言的标题 / 摘要改按语言取值（此前全部用中文字段）；去掉没人渲染的 `#date-type` 锚点。
- 抽 `src/utils/update-type-ui.ts`（chip / 标签 / 严格按语言取文案，不回落中文）和 `src/utils/date-format.ts`；删除死代码 `RecentUpdates.astro`。
- 新单测 `data-files-sync.test.ts` 锁死 `addedAt-coverage` 的 `DATA_FILES` 与派生器 import 的数据文件清单一致。
- CLAUDE.md：删掉不存在的 `eval:updates-ledger`，rule #7 文件清单补 voices / reg-lookahead / ai-capital。

## 0.25.6 — 2026-08-26

### 数据许可声明改为字段级

- 新增 `DATA-LICENSE.md`（中英）：sgai 自产内容（摘要、译文、分析、whyItMatters）CC BY 4.0；逐字原文（Hansard、部长演讲、视频字幕、政策原文）© 原权利人，仅供引用、不再授权。此前 About 页笼统写「内容 CC BY 4.0」，把不属于本站的原文一并授权了。
- `LICENSE.md` 版权行补 sgai.md contributors，头部指向 DATA-LICENSE。
- 新增 `src/utils/license.ts`：`licenseLine(lang)`（五语，zh-tw 走 OpenCC）+ `licenseObject()`，供 About / llms.txt / llms-full.txt 及后续 `.md` 导出、JSON 接口共用。
- About 页（zh / en / ja）「反馈与更正」前加「数据许可」段；版本行文案同步。
- `llms.txt` / `llms-full.txt` 元数据加 License 行。

## 0.25.5 — 2026-08-20

### 新增长文：新加坡管 AI 的部门有哪些

- `singapore-ai-agencies-map` 五语同步（zh / en / ja / ko / zh-tw）。按「拍板、定规矩、出钱、供人、自己先用、行业落地、国防内政、对外」八段梳理 40+ 部委与法定机构，每个数字带来源。
- **翻译术语表扩容**（[glossary.json](scripts/evals/translation/glossary.json)）：原 `institutions` 只有 7 条，本文涉及的机构几乎全部未收录，`translate-post` 因此把 MinLaw 译成 Attorney-General's Chambers、DSO 译成 Defence Science and Technology Research Institute、JTC 译成 Jurong Group、HTX 全称也错。新增 40 条机构词条（en/ja/ko 三语），并给原有 7 条补上此前完全缺失的 `ko`（loader 支持 ko，但表里一条都没有，韩文翻译等于无术语约束）。
- ja / ko 译文改为直接撰写：`translate-post` 对本文反复触发 `callLlm: timeout after 120000ms` 并逐层对半拆批，单语种跑逾 30 分钟未完；且其产出的机构名仍需逐条人工校正。en 译文保留脚本产出并做了 19 处专有名词修正。

## 0.25.4 — 2026-08-20

### 数据订正：AISI 与 CSA Agentic AI 增补稿

- **AISI 记录去掉无源数字**（[policies.ts](src/data/policies.ts) `singapore-ai-safety-institute`）：原文写「2024 年成立，年度预算 S$10M」「红队评估、对齐研究、可追溯性测试三类核心研究」，均无官方来源。按 [IMDA 2024-05-22 factsheet](https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/digital-trust-centre) 订正为：2024-05-22 IMDA 将 DTC 指定为 AISI；DTC 2022 年 6 月由 IMDA 委托 NTU 设立、Lam Kwok Yen 教授领衔、**初始拨款 S$5,000 万**；官方四个初始研究方向为测试与评估、安全的模型设计与开发部署、内容保障、治理与政策。`sourceUrl` 从 `sgaisi.sg` 改指 IMDA factsheet（原 `sgaisi.sg` 保留在 `sourceOrgUrl`）。DTC/NTU 承载 + IMDA 主管这一分工原记录已正确，未改。
- **CSA Securing Agentic AI 增补稿补齐两段时间线**（[policies.ts](src/data/policies.ts)、[legal-ai.ts](src/data/legal-ai.ts)）：原文只写「增补稿（2025）」，漏了定稿。实为草案 2025-10-22 公开征求意见（截止 2025-12-31）、定稿 **2026-06-17** 发布。
- **新增独立政策记录** `securing-agentic-ai-addendum`（2026-06，四语齐全）：此前政策库只在 CSA 2024 指南正文里带一句，没有独立条目。
- **HTX 归属显式化**（[levers.ts](src/data/levers.ts)）：原数据只写 `ministry: 'HTX'` 这个裸缩写，没有任何字段标出它的上级部门，站内 AI 问答因此把 HTX 说成国防部（MINDEF）下属。HTX 是内政科技局，归**内政部 MHA**。4 条 HTX lever 的 `ministry*` 补上 MHA，两个板块标题（「家国安全」「家国安全侧算力」）也点明 MHA。数据本身没有把 HTX 挂到 MINDEF 的地方——这是缺上级字段导致的生成侧误判，补字段是为了堵住这个口子。
- **README 政策数 48 → 49**：新增政策记录后 `eval:facade-stats`（CI 门，不在本地 `npm run check` 里）报 drift。
- **修掉 CHANGELOG 里的残留 merge marker**（`||||||| 027ec01`，0.24.1 与 0.24.0 之间）。

## 0.25.3 — 2026-08-14

- **/videos 分类板块按时间排序**：分类板块按各自最新视频日期倒序排列（最近有新视频的分类排前面），顶部分类筛选按钮同步同一顺序；组内原有按日期倒序不变（[VideosIndex.astro](src/components/videos/VideosIndex.astro)）。

## 0.24.1 — 2026-08-14

### P1/P2 迭代批（docs/20260814-stakeholder-iteration-plan.md）

- **P1-1 资本与基础设施视图**：新数据文件 [`src/data/ai-capital.ts`](src/data/ai-capital.ts)（9 条带日期/金额/来源的资本记录，实体名复用 ecosystem id、数据值零 CJK）；`/ecosystem` 页新增资本节（[`CapitalSection.astro`](src/components/data/CapitalSection.astro)）；tracker 投资维新增渲染期派生的「资本放大倍数」行（S$1→S$13，公式与口径 caveat 显式呈现）；registry editorial 登记。
- **P1-2 Missions 垂直 hub**：新增 `advanced-manufacturing`、`connectivity` 两个 topic（四语）；四条 mission 垂直线跨域策展（2 场辩论 + NAIS 政策 + 预算演讲视频 v006 + 两篇长文）；首页新增 MissionsRail。
- **P1-3 AISG 支柱长文**：`/aisg-explained/` 五语同步，按 writing.md 写作规范（无加粗/无对比抬杠/短段），MANUAL_UPDATES longform 条目。不配专属封面图——封面只增困惑、无增量信息，按反馈移除，回落站点默认 OG。
- **P1-4 newsletter**：月报生成脚本 [`scripts/refresh/newsletter/generate-monthly.ts`](scripts/refresh/newsletter/generate-monthly.ts)（deriveUpdates 驱动，站方判断段手写）+ 零 JS Buttondown 订阅表单（填 form id 激活）+ /updates 页接入。
- **P2-1 jobs-index 行业切片**：METHODOLOGY_VERSION → 2，新增 SectorId 分类（公司名优先规则 + LLM 兜底）；sector 序列自 2026-09 快照起（v1 8 月快照冻结不回溯）。
- **P2-3 旗舰项目完备性校验**：verify-graph 新增 FLAGSHIP_PROGRAMS 断言（AIAP/SEA-LION/AI Verify/TagUI/100E/NOAI 必有生态实体）；补建 NOAI 实体（含四语深字段）。
- **P2-4 数据导出**：`/data/debates.json|csv`、`/data/policies.json`、`/data/tracker.json` 静态导出端点（与页面渲染同源）。
- **P2-5 sitemap lastmod**：build 链新增 [`scripts/build-lastmod.ts`](scripts/build-lastmod.ts) 预构建步骤，serialize 钩子按 addedAt 输出 `<lastmod>`（195 条路径映射）。
- **P2-6 OG 动态图**：新脚本 [`scripts/generate-og-images.ts`](scripts/generate-og-images.ts) 生成首页/六维共 7 张 OG 图（`src/assets/images/og/`），首页与六维详情页已接线。两篇长文（年度盘点 / AISG）不配专属图——封面只增困惑、无增量信息，回落站点默认 OG。
- **P2-7 议员 stub 转正**：核实为已实现功能（isLowSignalPerson 两档阈值 + parliamentary-record 派生），无需新工单。
- **P2-2**：待三份厂商报告原文的行业表，另开 PR。

## 0.24.0 — 2026-08-14

### 新增：年度全景盘点长文（State of Singapore AI 2026）

- 第一份年度合成层内容：把执行追踪六个维度（投资 / 人才 / 算力 / 采用 / 研究 / 治理）合成一页，五语同步发布（zh / en / ja / ko / zh-tw）。
- 全文不新增任何数字，每个数字带自己的数据截至日期与来源；文末附数据与方法声明。
- 导航「数据」组新增「年度报告 2026」入口；首页最近更新自动露出（MANUAL_UPDATES longform 条目）。
- 写作纪律：按 writing.md 去 AI 味——无对比抬杠句式（不是…而是）、无结构报幕、无读者指令，金句密度约每千字一句。

### 新增：引用此条（CiteBlock）

- 新组件 [`src/components/common/CiteBlock.astro`](src/components/common/CiteBlock.astro)：五类详情页（辩论 / 政策 / 视频 / 生态实体 / 追踪维度）渲染建议引文 + 检索日期 + canonical URL + 复制按钮。
- 引文品牌串走 `t(lang, 'siteName')` 本地化，避免在 ja/ko/zh/zh-tw 页面注入英文句（dist 层 EN-sentence ratchet 验证通过）。
- 修复 OECD 生态实体的 ja/ko 名称 EN 占位（`OECD AI 政策観測所` / `OECD AI 정책 관측소`）。

### 新增：渲染层 as-of 时间戳（tracker）

- `MetricRow.asOfDate` / `QuantifiedDimension.headlineAsOf` / 定性维 `asOfDate` 三个可选字段，六个维度全部带「数据截至」日期（依据各自头条数字的最新可溯源证据，注释写明出处）。
- 仪表盘卡片与详情页头条卡、指标表均渲染截至 chip；AI 职位指数行自动带快照日。
- [`scripts/evals/stale-stats/check.ts`](scripts/evals/stale-stats/check.ts) 新增 as-of 告警通道：超过 365 天的 `headlineAsOf`/`asOfDate` 在周巡检中输出 WARN（不 fail，防止诚实的老数字被硬门误杀）；新增 3 个单元测试。
- tracker 文件 `dataDate` 随本次编辑刷新为 2026-08-14。

### 文档

- 新增 [`docs/20260814-stakeholder-iteration-plan.md`](docs/20260814-stakeholder-iteration-plan.md)：以新加坡总理 / EDB / AI 管理者三方视角收敛的迭代规划（P0–P2 路线图 + 执行状态盘点 + 维护协议）。
- 20260707 项目审计顶部加后继规划指针，遗留行动项移交表闭环。

## 0.23.5 — 2026-08-13

### 新增：近期 AI 生态与资本动态

- 新增 Theseus Infrastructure 生态实体：记录 Anthropic、Macquarie Asset Management 与 GIC 设立 AI 数据中心投资平台，以及 GIC 通过主权资本持有海外 AI 算力资产的战略意义。
- 新增 Razer 产业伙伴实体：补录新加坡 AI Centre of Excellence、Razer–NUS AI Research Lab 与 Gaming Artificial Narrow Intelligence（GANI）研究方向。

### 更新：NUS、OpenAI 与 GIC

- 更新 NUS 与 OpenAI 生态实体：加入 2026-08-11 全校 ChatGPT Edu 合作、THE1008 本科新生必修课、AI Sense Maker，以及 NUS × Razer 联合实验室里程碑和来源。
- 将人才杠杆中的高校 AI 课改改为可验证的 NUS 全校覆盖与新生必修范围。
- 更新 GIC 投资者记录，加入 Theseus Infrastructure 的职责分工；中英日韩四语同步。
- 修正国会辩论数据文件头的过期统计：总数由 179 条更新为 187 条，数据更新时间更新为 2026-07-20；移除列表组件中会继续漂移的硬编码数量注释。
- 图谱验证新增生态实体 ID 唯一性检查，避免重复 ID 静默生成冲突的详情页路由。
- 将 Theseus 的实体类型修正为平台；依据 NUS 来源，将 Razer 新加坡 AI Centre of Excellence 的规模改为现有 100+ 人，而非未来计划。

## 0.18.1 — 2026-05-26

### 加固：繁体中文渲染的系统性防御

事后梳理：0.18.0 一次性踩到 5 类相关 bug。原因是没有自动机制阻止"zh-tw 渲染绕过 `toTraditional()`"和"OpenCC 误转部委名"。补三层防御：

- **源码层（即时）**：新增 [`scripts/check-zh-tw-renderers.mjs`](scripts/check-zh-tw-renderers.mjs)，静态扫 `src/data/` 和 `src/utils/` 找出有 `if (lang === 'zh-tw')` 分支但没 `toTraditional` / `pickLocalized` 的文件。挂进 `npm run check`，PR 时 0.5 秒返回。直接命中 0.18.0 修复的 video-transcripts bug 类。
- **构建层（覆盖所有 locale）**：`check:i18n` 改为带 `--all` flag，从只扫 EN 改为扫所有 5 个 locale（en/zh/zh-tw/ja/ko），任何 locale 出现异种文字残留就 FAIL。CI 的 `npm run check:dist` 自动跑。0.18.0 之前 zh-tw / ja / ko 残留只有手动 `--lang zh-tw` 才能 catch，video-transcripts bug 因此潜伏。
- **文档层（认知）**：CLAUDE.md 新增规则 #10「繁体中文渲染纪律」，标记最高优先级。详细说明：(a) zh-tw 渲染分支强制走 `toTraditional` / `pickLocalized`；(b) sg 部委 / 机构名走 [`src/i18n/protected-terms.ts`](src/i18n/protected-terms.ts) PROTECTED_TERMS；(c) 加新部委名的流程；(d) eval pattern 必须 unambiguous 的原则；(e) 历史事故回顾。

---

## 0.18.0 — 2026-05-26

### 新发布：National AI Missions 长文（五语同步）

- 新增 [`/national-ai-missions-2026/`](src/data/post/national-ai-missions-2026.md) 长文（新闻报道体），覆盖 5/20 ATxSummit 公布的 NAIS Update 与四项 Missions（先进制造、互联互通、金融、医疗），加上同日 NVIDIA Singapore AI Research Lab 和 PDD 多运营商机器人 testbed 联动事项。
- 中、英、日、韩、繁体中文五语同时发布。
- 在 [`src/data/updates.ts`](src/data/updates.ts) `MANUAL_UPDATES` 添加 longform entry，首页 RecentUpdates 自动露出。

### 修复：繁体中文视频转录页面简体残留

- `getVideoTranscriptParagraphs` 对 `zh-tw` locale 直接返回 zh `paragraphs` 数组，跳过了 `toTraditional()` 转换——59 个 `/zh-tw/videos/<id>/` 页面渲染出 5766 处简体字残留（v005/v006/v036/v061/v062 等）。
- 修 [src/data/video-transcripts.ts:10895](src/data/video-transcripts.ts:10895)：`zh-tw` 分支改为 `paragraphs.map((p) => toTraditional(p))`，与同文件 `convertDigestToTraditional` 一致。
- 顺手修 `getVideoTranscriptLanguage`：`zh-tw` 应该返回 `zh-Hant`（之前和 zh 共享 `zh-CN`）。
- 修复后 `node scripts/i18n-check.mjs --lang zh-tw` 从 5766 hits 降到 0。

### 修复：繁体中文部委名 OpenCC 误转

- OpenCC s2twp 把新加坡部委的官方中文名（MDDI、IMDA、MCCY 等）的关键词组误转为 Taiwan 惯用词组，破坏机构名，全站 2000+ 处呈现错误。
- 新建 [`src/i18n/protected-terms.ts`](src/i18n/protected-terms.ts)，列出 ~10 个需要保护的官方机构名。
- 修改 [`src/i18n/opencc.ts`](src/i18n/opencc.ts) 加入 pre/post placeholder 流程：转换前把保护词替换为 `\x00PROT<i>\x00` 占位符 → 跑 OpenCC s2twp + POST_DICT → 把占位符替换回正确的繁体形式。
- POST_DICT 新增 `家制造` → `家製造` 修补 mmseg 分词漏洞（"30 家制造企业" 中 "制" 不转换）。
- 单元测试：[`scripts/lib/__tests__/opencc-protected-terms.test.ts`](scripts/lib/__tests__/opencc-protected-terms.test.ts) 13 个测试覆盖整个流程。
- Eval 防御：[`scripts/evals/zh-tw-misconversion/check.ts`](scripts/evals/zh-tw-misconversion/check.ts) 扫 `dist/zh-tw/**/*.html` 找已知误转词，挂到 `npm run check:dist` + `npm run eval` weekly cron。

### 新增工具

- [`scripts/refresh/post-translations/translate-post.ts`](scripts/refresh/post-translations/translate-post.ts)：博客 markdown 一键翻译到 en/ja/ko，复用 `scripts/lib/translate.ts` 的 batch + cache，加强了 markdown 保留 prompt。

---

## 0.17.10 — 2026-05-25

### 博客分类显示修复

- 修复文章详情页和列表页把分类链接三元表达式源码渲染到页面的问题，分类现在只显示为正常的“观察”等分类名。

---

## 0.17.9 — 2026-05-25

### 博客繁中路由补齐

- 为《从 AI 看新加坡的转向能力》新增繁中 Markdown 镜像，并让博客内容层识别 `zh-tw` 文章语言，补齐 `/zh-tw/singapore-ai-strategy-the-real-moat/` 静态页。

---

## 0.17.8 — 2026-05-25

### 《从 AI 看新加坡的转向能力》整篇版本更新

- 用 Luca 2026-05-25 最新修订稿完整替换旧版《新加坡的AI马六甲海峡在哪里？》，保留原 slug，去掉公开文章中不应出现的课程、作者与提交信息。
- 按新版结构重新同步英文、日文翻译，并新增韩文博客实体文件；繁中继续由简中源文 OpenCC 派生。
- 博客内容层新增 `ko` 文章识别与类型支持，使韩文长文可以生成真实 `/ko/` 路由。

---

## 0.17.7 — 2026-05-25

### AI 马六甲海峡观点补强

- 补强《新加坡的AI马六甲海峡在哪里？》中英日三语版本，在“快速转向”段落加入 6 类政策工具 / 115 个落地项目的小表，说明 Budget 2026 + NAIS Update 如何被组织成国家级 AI 执行管线。

---

## 0.17.6 — 2026-05-24

### National AI Missions 入口文章

- 新增中文观察文章《新加坡 2026 版 National AI Missions 到底是什么？》，把 Budget 2026、NAIS Update 2026、MTI 先进制造说明与 AI in Health x ATxSummit 材料整理成一个可分享入口。
- 文章明确区分官方已公开事实与尚未公开的 KPI / 预算 / 牵头机构 / problem statements，避免把“国家 AI 任务 2030”当作独立战略。

---

## 0.17.5 — 2026-05-24

### 翻译缺口强否决

- `check:i18n-completeness` 从单独检查 `ecosystem.ts` 扩展为扫描 `src/data/*.ts`，并对 `scripts/i18n-config.ts` 中配置的 policies / ecosystem / levers / voices 用户可见字段强制要求所有 authored locale sibling；locale 列表从 `src/i18n/index.ts` 自动读取，未来新增语言会默认进入强否决。
- 政策档案页的 `sourceUrl` 资源标签从泛泛的“来源 / Source”改为“官方原文 / Official source text”，避免读者误以为没有原文入口。
- NAIS Update 2026 档案新增官方演讲原文与中 / 日 / 韩译文区块，并把 `policy-source-texts.ts` 纳入 i18n 完整性检查。
- NAIS Update 2026 官方原文与译文从逐句换行整理为按讲话逻辑分段，页面改用真实段落渲染，提升长文阅读体验。
- `entity-pages.ts` 与 `speech-transcripts.ts` 改用相对路径导入被 dist 检查直接执行的数据依赖，修复 GitHub Actions Node 18 下 `check:localized-rendering` 无法解析 `~` 别名导致部署阻断的问题。
- `zh` 作为源语言纳入完整性语义，`zh-tw` 作为 OpenCC 派生语言纳入 `check:i18n:all` 的构建产物检查；`check:i18n:all` 不再手写语言列表，会扫描 `LOCALES` 中每个语言。
- `i18n-pair` alignment 检查扩展到更多实际渲染字段，并支持 `string[]`；`highlights`、`bullets`、`tags`、`points` 等数组文案缺任一语言 sibling 也会 hard-fail。
- `i18n-pair` 新增 English purity gate：`*En` 加工字段不得含中文汉字、日文假名或韩文 Hangul；EN 构建产物检查也同步从"查中文"扩展为"查任何非英文脚本"。
- `npm run check` 现在同步执行 `eval:source-i18n`，新增 `isZh ? ... : ...`、`lang === 'zh' ? ... : ...` 这类二元模板分支会在本地 check 阶段失败。
- 补齐当前严格 schema 下的缺口：语言中立的专名、缩写、金额显式写入对应 sibling；少量政策标题、来源、演讲事件补上日 / 韩字段。
- 补齐数组字段的历史缺口，并让 talent、benchmarking、fieldnotes、timeline、opensource 等页面按 `pickLocalized` 渲染数组字段，避免日 / 韩页继续回退英文。
- 新增版本化 git hooks：`scripts/git-hooks/pre-commit` 与 `scripts/git-hooks/pre-push` 都执行 `npm run check:i18n-completeness`；缺翻译时本地 commit / push 会直接失败。

---

## 0.17.4 — 2026-05-24

### 多语言渲染回归防线

- 修复 speeches 详情页在 `/ja/`、`/ko/` 下把英文 transcript 当作本地化正文渲染的问题；日 / 韩暂无译文时显示明确的待翻译状态，只保留官方来源链接。
- 修复 policies、ecosystem、levers、timeline 等高曝光页面的二元 `zh/en` 渲染分支，改为 `pickLocalized(record, field, lang)` 与五语 label 字典。
- 新增 `scripts/evals/localized-rendering/check.ts`，从构建产物层检查 ja / ko 关键页面是否实际渲染了已有的 `*Ja` / `*Ko` 字段，并 hard-fail speech 页面英文正文泄漏。
- 升级 `check:dist`：现在会扫描 en / zh-tw / ja / ko 的构建产物，并执行 JSON-LD schema 与 localized-rendering gate；GitHub Actions build matrix 在 `npm run build` 后同步运行 `npm run check:dist`。

---

## 0.17.3 — 2026-05-24

### ATxSummit 2026 新加坡 AI 政策更新

- 更新 2026-05-20 ATxSummit 官方口径：NAIS 是“double-click”更新，不是新“国家 AI 任务 2030”；4 个国家 AI 任务为 Connectivity、Advanced Manufacturing、Healthcare、Finance。
- 新增 / 更新中英日韩数据：OpenAI for Singapore、Google AI Agents Sandbox、AI TAP、Agentic AI Governance Framework 2026-05 更新、PDD 多运营商机器人 testbed、NVIDIA Singapore AI Research Lab。
- 修正 Singapore Consensus：从“11 国签署”改为 2025 SCAI: ISE 产出的 living document，100+ 参与者来自 11 个国家，并在 ISE 2026 继续更新。
- 同步 policies、levers、tracker、timeline、ecosystem 与三语文章中的相关表述，并将非官方来源替换为 MDDI / IMDA / OpenAI / AI Verify / SCAI 官方链接。

---

## 0.13.0 — 2026-05-08

### Phase 3: trilingual — Singapore AI Observatory now in 日本語

日语作为第三语言全站上线。5 个阶段串行完成：i18n core 泛化 → ja 字典 → 数据回填 → 页面镜像 → 管线集成。

#### i18n core 泛化（Phase 0）

- [src/i18n/index.ts](./src/i18n/index.ts)：`Lang` 加 `'ja'`，`LOCALES` 加 `'ja'`，`FALLBACK_CHAINS` 加 `ja: ['ja', 'en', 'zh']`，`t()` 从 `if/else` 改成 `Record<Lang, Dict>` map 查表，`channelLabel()` 泛化为 N-locale。
- 30+ 个 `.astro` / `.ts` 共享组件清理 `lang === 'en'` 三元为 `t(lang, key)` 字典调用。
- [astro.config.ts](./astro.config.ts)：sitemap i18n dict 加 `ja: 'ja'`。
- [CommonMeta.astro](./src/components/common/CommonMeta.astro)：hreflang 改 `LOCALES.map` 循环。

#### ja 字典 + SEO（Phase 1）

- ~190 个 UI key 的日语翻译（导航、首页、tracker、voices、updates 等）。
- [Metadata.astro](./src/components/common/Metadata.astro)：`og:locale` 加 `ja_JP`。
- [src/pages/ja/rss.xml.ts](./src/pages/ja/rss.xml.ts)：日语 RSS feed。

#### 数据回填（Phase 2）

- 12 个 `src/data/*.ts` 文件共 ~5,756 条 `*Ja` 字段回填（`translateBatch` zh→ja，Claude haiku，sha256 缓存）。
- 161 个 `*Ja` 可选类型字段添加到 TypeScript interfaces。
- 8 篇日语博客 `src/data/post/ja/*.md`。

#### /ja/ 页面（Phase 3）

- 42 个 `src/pages/ja/` 文件镜像自 `src/pages/zh/`。
- 构建输出 ~1,048 个 ja HTML 页面（总页面 3,118）。
- i18n-check 0 中文残留，check-schema 0 JSON-LD 问题。

#### 页面路由统一（Phase 3b）

- 84 个重复页面文件（42 zh + 42 ja）合并为 42 个 `[lang]` 动态路由。
- 新增 locale 不再需要改任何页面文件。

#### 管线集成（Phase 4）

- [run-template.ts](./scripts/refresh/_shared/run-template.ts)：enrichment 后自动 `translateBatch` zh→ja，覆盖 talent / startups / benchmarking / tracker 四条管线。
- [auto-discovered-emit.ts](./scripts/lib/auto-discovered-emit.ts)：`AutoDiscoveredEntry` 加 `titleJa` / `descriptionJa`。
- [ai-summarize.ts](./scripts/lib/ai-summarize.ts)：`BilingualSummary` 加 `titleJa` / `descriptionJa`。
- policies / ecosystem / levers / legal-ai / videos 五条自定义管线各自添加 ja 翻译步骤 + `*Ja` emit。
- 总计 11 条 refresh 管线全部自动产出 ja 翻译。

#### 验证

- `npm run check`：65 lib tests pass，0 lint / type / prettier errors。
- `npm run build`：3,118 pages。
- `npm run check:dist`：i18n 0 残留 + schema 0 issues。

---

## 0.12.0 — 2026-05-07

### GSC 索引修复 + 双语锁升级 + duplicate-canonical 防御

PR [#26](https://github.com/meltflake/sgai/pull/26) 合并到 main。触发问题：GSC 报告 sgai.md 索引率仅 33% (679/2063)，其中 1408 "Discovered – not indexed" + 192 "Crawled – not indexed" + 174 "Duplicate, Google chose different canonical"。

---

## 0.11.0 — 2026-05-05

### Phase 2：i18n root 翻转 — EN 进根，ZH 进 `/zh/`

迁移规划见 [docs/20260505-global-i18n-routing-plan.md](./docs/20260505-global-i18n-routing-plan.md)。提交 [12d4618](https://github.com/meltflake/sgai/commit/12d4618)（114 files / +2975 / −2877）。

#### 路由架构

- [src/i18n/index.ts](./src/i18n/index.ts) 拆双常量：`ROUTE_DEFAULT_LOCALE = 'en'`（决定哪条 locale 不带前缀）+ `DEFAULT_LOCALE = 'zh'`（决定哪条 locale 在裸字段里）。前者驱动 `getLangFromPath` / `localizedHref` / `unprefixed` / `localePrefix`，后者驱动 `siblingSuffix` / `pickLocalized`。
- 解耦后无需把所有中文裸字段改名为 `*Zh`——历史数据 convention 不动，只翻路由。

#### 数据契约统一

之前 debates / people / voices 的字段是反向 convention（裸字段=英文，`zh*`=中文）。Phase 2 全部改成跟 policies 一致（裸字段=中文，`*En`=英文）：

- [src/data/debates.ts](./src/data/debates.ts) Debate + MP_PROFILES：`title`(en)→`titleEn`、`zhTitle`(zh)→`title`、`summary`(en raw Hansard)→`transcriptEn`（语义重命名）、`zhSummary`→`summary`、`summaryShortEn`→`summaryEn`。
- [src/data/people.ts](./src/data/people.ts)：`name`/`zhName`/`title`/`zhTitle` → `nameEn`/`name`/`titleEn`/`title`。
- [src/data/voices.ts](./src/data/voices.ts) Institution：`name`(MDDI 等缩写)→`abbreviation`、`zhName`→`name`；MddiSpeech：`title`/`zhTitle`/`event`/`zhEvent` → `titleEn`/`title`/`eventEn`/`event`。
- [src/data/mp-stubs.json](./src/data/mp-stubs.json)：213 条同模式重命名。
- 17 个 consumer 文件自动 + 手工修复（DebatesIndex、各 EN 页 person/debate 字段读取等）。

Codemod 留仓 [scripts/i18n-migrate-data.mjs](./scripts/i18n-migrate-data.mjs) + [scripts/i18n-migrate-consumers.mjs](./scripts/i18n-migrate-consumers.mjs)，scope-aware（slice 到具体 export）+ value-guard（避开 backtick string 误匹配）。

#### Pages 重排

- `src/pages/en/**` → `src/pages/`（EN 占根）。
- 21 个 entity 目录（about / benchmarking / debates / ecosystem / levers / policies / voices 等）→ `src/pages/zh/`。
- 根 `[...blog]/index.astro` 保留（按 permalink 分发 EN 与 ZH）；ZH blog 列表 / category / tag → `src/pages/zh/blog/`。
- Blog permalink 翻转（[utils/blog.ts](./src/utils/blog.ts)）：EN 裸 slug，ZH 加 `zh/` 前缀。
- 404 拆双页：EN [src/pages/404.astro](./src/pages/404.astro)、ZH [src/pages/zh/404.astro](./src/pages/zh/404.astro)。

#### 组件改写

- [CommonMeta.astro](./src/components/common/CommonMeta.astro)：删 hardcoded `mirroredRoots` Set；always emit `en` + `zh-CN` + `x-default` 三个 hreflang（迁移后所有内容页均双语镜像）。
- [LanguageToggle.astro](./src/components/common/LanguageToggle.astro)：路径切换逻辑反向，`/policies/` ↔ `/zh/policies/`。
- [LangBanner.astro](./src/components/common/LangBanner.astro)：**取消首屏 auto-redirect**——浏览器语言只做轻提示，URL 是 source of truth，深链 / 搜索引擎拿到什么 URL 就停在什么 URL。
- [Layout.astro](./src/layouts/Layout.astro)：默认 lang fallback 由 `'zh'` 改 `'en'`；inline rewrite script 只 honor stored `sgai_lang`，不再读 navigator.language。

#### Hardcoded URL 清理

- [scripts/i18n-cleanup-en-prefix.mjs](./scripts/i18n-cleanup-en-prefix.mjs)：50 个文件清理。内部 `/en/foo/` → `/foo/`、`https://sgai.md/en/` → `https://sgai.md/`；外部 host（edb.gov.sg/en/、oecd.ai/en/、EU `/en/`）通过 hostname-aware regex 守卫保留。

#### 输出层

- [astro.config.ts](./astro.config.ts) 给 `@astrojs/sitemap` 加 `i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-CN' } }`，sitemap 生成 4084 条 `xhtml:link` alternates / 2063 URLs。
- [llms.txt](./src/pages/llms.txt.ts) + [llms-full.txt](./src/pages/llms-full.txt.ts) 重写：每节 EN canonical 在前，ZH mirror 在后。
- Updates RSS 双语：`/updates.rss.xml`（EN）+ `/zh/updates.rss.xml`（ZH），type chip 本地化（[Site] / [站点] 等）。
- [\_redirects](./public/_redirects) 链：`/en/people/:id → /voices/:id`（特例先行）→ `/en/* → /:splat`（catch-all）→ `/people/:id → /voices/:id`。
- [scripts/i18n-check.mjs](./scripts/i18n-check.mjs) 适配新布局：EN 默认扫 `dist/`（排除 `/zh/` 子目录），ZH 扫 `dist/zh/`。

#### 验证

完整测试见 commit message。摘要：

- `npm run check`：65 lib tests pass，0 lint / type / prettier errors。
- `npm run build`：2065 pages，99s。
- `node scripts/i18n-check.mjs`：1023 个 EN 页面 0 中文残留。
- HTTP audit：26/26 dev routes 200。
- 10 个双语 sample pages：html lang + h1 + status 全对。
- 6 个 sample 页面 canonical + hreflang 全对。
- LanguageToggle EN ↔ ZH 双向切换 + localStorage 持久化通过。
- 4 个 RSS feed 双语本地化通过。

---

## 0.10.0 — 2026-05-05

### Phase 1：Updates feed + 首页任务卡 + IA 减负

提交 [557dd7c](https://github.com/meltflake/sgai/commit/557dd7c)（32 files / +1826 / −407）。

#### Updates feed（解决"首页缺动态感"）

- [src/data/updates.ts](./src/data/updates.ts) 12 类型双语 schema + 10 条种子 + `sortedUpdates` / `recentUpdates` / `updatesByMonth` helper。
- [scripts/lib/append-update.ts](./scripts/lib/append-update.ts) pipeline emit 后调用一行追加更新；带 i18n-pair 回归保护和自动 rollback。
- [RecentUpdates.astro](./src/components/home/RecentUpdates.astro) 首页模块（限 6 条，挪到"最近国会辩论"之后），只为出现的类型上色。
- `/updates/` + `/zh/updates/` 完整列表（按月分组）+ `/updates.rss.xml` + `/zh/updates.rss.xml`。
- 接入 9 个 refresh pipeline（startups / talent / tracker / benchmarking 走 run-template；policies / ecosystem / levers / legal-ai / videos 单独接入），每次 emit 自动追加一条更新，与数据同 PR。

#### 首页任务卡 + IA 减负

- [TaskEntries.astro](./src/components/home/TaskEntries.astro)：4 张任务卡（理解战略 / 找政策 / 看企业 / 跟踪变化），插入 Hero 之下。
- 16 个新 i18n 字典 key。
- Header Data 组从 9 项缩到 5（Updates / Tracker / Startups / Talent / Benchmarking）；Footer 保留全部 9 项作为档案入口。

#### 清理

- 删除 `src/pages/people/[id].astro`（zh + en）—— 31 条人物页都 canonical 到 `/voices/{id}/`，加 4 条 Cloudflare 301。
- AuthorBio 链接从 `/people/` 改 `/voices/`。
- 修订两份规划文档错误前提：244 → 31 真实人物、删除职位 stub 前提、量化 129 处 `/en/` 残留。

---

## 0.9.7 — 2026-05-05

### Codex 改造 follow-up：路由解耦、SEO 收敛、drilldown 补深

事后审阅 + 改进规划见 [docs/20260505-codex-improvements-followup.md](./docs/20260505-codex-improvements-followup.md)，drilldown 内容补深 playbook 见 [docs/20260505-drilldown-enrichment-playbook.md](./docs/20260505-drilldown-enrichment-playbook.md)。

#### 路由解耦（P1）

- `src/pages/benchmarking/[region].astro` 从 640 行降到 19 行 dispatcher，按 `page.kind` 分发到三个新组件：[`RegionProfile.astro`](./src/components/benchmarking/RegionProfile.astro)、[`CaseProfile.astro`](./src/components/benchmarking/CaseProfile.astro)、[`DrilldownProfile.astro`](./src/components/benchmarking/DrilldownProfile.astro)。
- 三个 profile 组件都接 `{page, lang}` props，内部按 `lang` 切换文案，zh + en 不再有重复模板。
- URL 与改造前 100% 一致（`find dist/benchmarking -type d` diff 为空）。

#### SEO 临时降级与索引收敛（P3a + P4）

- `RegionDetail.drilldownEnrichments?: Record<localId, BenchmarkDrilldownAnalysis>` 字段新增；`BenchmarkDrilldownAnalysis = { analysis, analysisEn?, sources? }`；`BenchmarkAnalysisSource` 含 `label / labelEn? / url / date?`。
- `BenchmarkDrilldownPage` 新增 `analysisPending`、`analysisSources?`；`entity-pages.ts addPage()` 命中 enrichment 时用 `analysis` 覆盖 `body`，否则保留模板。
- `DrilldownProfile` 在 `analysisPending=true` 时输出 `<meta name="robots" content="noindex,follow">`，未补深的 stub 自动从搜索索引收敛。
- `llms.txt` / `llms-full.txt` 只列 `analysisPending !== true` 的 drilldown，避免 LLM 把 sgai 误判为 doorway 站。
- 新增 [`scripts/check-benchmarking-urls.ts`](./scripts/check-benchmarking-urls.ts)：复用 `scripts/lib/url-check.ts`，HEAD-check 所有 `analysisSources[].url`，沿用 CLAUDE.md sourceUrl 真实性约束。

#### Drilldown 内容补深首批（P3b：10 个 region 全覆盖）

- Singapore（新增 RegionDetail）、Hong Kong、Taiwan、UAE、Israel、South Korea、Estonia、Switzerland、Finland、Canada 共 10 个 region 的 drilldown 全部完成首批 enrichment。
- 单条 enrichment 标准：200-400 字 zh + 同等深度 en + 1 个数字 + 1 个原文链接 + 1 个判断；全部 277 个 `analysisSources[].url` HTTP HEAD 可达。
- 索引收敛：noindex 页 137 → 17（-87%），indexable 页 45 → 182（+304%），llms-full.txt benchmarking 链接 91 → 365（+301%）。

#### Debates 文档重写（P5）

- [docs/20260504-debates-ia-redesign.md](./docs/20260504-debates-ia-redesign.md) 改为"已完成 / 设计选择 / 后续演进 trigger"三段式，把 6 个 section 平铺、vanilla DOM 过滤、单组件内聚等设计选择 explicit 化，给未来贡献者清晰的取舍线。

#### Codex worklog 归档（P6）

- 仓库根的 `task_plan.md` / `progress.md` / `findings.md` 归档到 [`docs/codex-worklogs/`](./docs/codex-worklogs/)，每份头部加溯源注释指向本 followup 文档。

## 0.9.6 — 2026-05-04

### 内容栏目：观点改为观察

- `/blog/` 中文栏目名从“观点”改为“观察”，同步更新导航、首页入口、面包屑、返回按钮，以及现有中文文章的分类 / 标签。

### 政策库：卡片升级为政策 / 项目档案入口

- `/policies/` 与 `/en/policies/` 的每张政策卡片改为整卡点击，统一进入站内档案页，外部来源入口收敛到详情页。
- `/policies/[id]/` 与 `/en/policies/[id]/` 从单段正文升级为档案页结构：事实卡、战略位置、展开信息、资源入口、关联抓手、同类档案和关联阅读。
- `src/data/policies.ts` 预留 `keyFacts / sections / milestones / resources / lastVerified` 扩展字段，后续可以继续把每个政策、项目或机构页补成更完整的落地档案。

### 站点定位：主描述改为多语言

- 主站 `siteDescription` 不再写成“中文分析平台”，改为“独立、多语言的研究型观察站”，覆盖战略、执行、国会、产业、人才、开源和国际对标。
- README 开头同步使用新的站点定位，避免对外说明和首页 metadata 不一致。

### 产学研开源生态：卡片升级为项目档案页

- `/community-opensource/` 与 `/en/community-opensource/` 的每张卡片改为整卡点击入口，统一指向站内项目档案页。
- 新增 `/community-opensource/[id]/` 与 `/en/community-opensource/[id]/`，首批生成 15 个可索引项目页，覆盖高校、国际企业实验室和创业公司三类开源贡献。
- `src/data/community-opensource.ts` 扩展为可持续补充的项目档案 schema：每条记录有稳定 `id`、类别、状态、指标、摘要、展开说明、里程碑和资源入口。
- 补充 Show-o / ShowUI 拆分、TSLANet 公开仓库、GitHub stars 与项目信息校验日期；`llms.txt` / `llms-full.txt` 纳入产学研开源项目详情页。

### 国际对标：从国家页下钻到项目 / 公司案例页

- `/benchmarking/` 和 `/en/benchmarking/` 改成卡片优先的对标案例索引；案例卡、洞察卡、地区背景卡全部可点击。
- 新增 12 个具体公司 / 项目 / 机构档案页，复用 `/benchmarking/[slug]/` 与 `/en/benchmarking/[slug]/`：AI Verify、数码港 AI 超算中心、TSMC、Falcon LLM、MGX、MBZUAI、Unit 8200、韩国财阀自研大模型栈、Bürokratt、Elements of AI、ETH AI Center、Mila / Vector / Amii。
- `src/data/benchmarking.ts` 新增可扩展 `BenchmarkCase` schema，支持事实卡、详细段落、来源、对新加坡启发和后续补充。
- `/benchmarking/[region]/` 路由升级为国家 / 地区页 + 案例页共用入口，保留原有地区对标页。
- `llms.txt` / `llms-full.txt` 纳入 benchmark case 页面，方便搜索引擎和 LLM crawler 抓取具体案例。
- 地区详情页继续下钻：`/benchmarking/hong-kong/` 这类页面的顶部概览卡、战略卡、投资项、关键举措、关键机构全部变成可点击入口，自动生成中英文子档案页；新增页面同步进入 `llms-full.txt`。

## 0.9.5 — 2026-05-04

### 人才培养：卡片入口升级为项目档案页

- `/talent/` 与 `/en/talent/` 的每张人才卡片改为完整可点击入口，指向独立详情页。
- 新增 `/talent/[id]/` 与 `/en/talent/[id]/`，8 个项目全部生成可索引档案页：AIAP、LADP、PhD Fellowship、AMP、LearnAI、NAISC、IOAI 2027、AI 进校园。
- `src/data/talent.ts` 升级为可扩展项目档案 schema，补承办方、对象、状态、关键事实、展开说明、官方来源和校验日期。
- 同步校正几处过期信息：AIAP 更新为 Batch 24/25 招募窗口；LADP 改为当前官方的 LLM Application Developer Programme；PhD Fellowship 与 AMP 使用新的 research 路径。

### 官方开源页：项目卡片升级为可扩展档案页

- `/opensource/` 和 `/en/opensource/` 的官方项目卡片改为整卡点击，统一指向站内项目档案，不再只跳外部 GitHub / Hugging Face。
- 新增 `/opensource/[id]/` 与 `/en/opensource/[id]/` 动态详情页，首批覆盖 AI Verify、SEA-LION、SEA-Guard、TagUI、PeekingDuck、SGNLP、Speech Lab、Synergos。
- `src/data/opensource.ts` 扩展为可持续补充的数据模型：每个项目有稳定 `id`、归属方、类别、状态、指标、摘要、详细说明、AI 关系、新加坡关系、里程碑和资源入口。
- 数据说明拆分为统计采集日与项目档案更新日，避免 GitHub / Hugging Face 数字和编辑内容混在同一个"最后更新"里。

## 0.9.4 — 2026-05-04

### 创业生态：公司 / 项目实体详情页

- `/startups/` 从表格和外链列表升级为实体卡片索引；独角兽、垂直领域公司、退出样本、投资机构全部点击进入站内档案。
- 新增 `/startups/[id]/` 与 `/en/startups/[id]/`，为 42 个创业生态实体生成可索引详情页，包含定位、资本与市场信号、生态意义、后续追踪问题、相关实体与 JSON-LD。
- 收紧 AI 口径：新增 `核心 AI / AI-enabled / 生态相邻 / 弱关联待核` 四级标注；Carro、Grab 等改为 AI-enabled，Nium、Sygnum 等不再包装成“支付 AI / AI 银行”。
- 数据说明拆分为“基础统计口径日期”和“实体档案整理日期”，避免把 650+ 聚合统计的旧口径误读成每个公司档案的更新日期。
- 投资机构实体补齐官网字段，详情页现在会展示 SGInnovate、Temasek、GIC、Antler、Vertex Ventures、Monk's Hill Ventures 的官方链接。
- `startups.ts` 增加稳定 `id` 与可扩展 profile 字段；`utils/entity-pages.ts` 新增 startup entity flatten/merge，支持同一家公司同时承载垂直领域、独角兽等多重信息。
- `llms.txt` / `llms-full.txt` 纳入创业生态详情页，方便搜索引擎和 LLM crawler 引用具体公司、项目、退出与投资机构。

## 0.9.1 — 2026-05-03

### 生态地图：关键人物全部接入人物图

- 把 `ecosystem.ts` 里的 `leaders[]` 从死字符串变成可点击的图节点：11 个机构合计 36 条领导记录，全部通过 `personId` 链到 `/voices/{id}/`。
- 新增 21 条 Person 记录，覆盖核心枢纽（AISG）、基础研究（A\*STAR / NUS / NTU / SMU / SUTD）、治理（IMDA / PDPC / AI Verify Foundation / MAS）、应用（Synapxe）。每条尽量补齐 LinkedIn 或机构官方档案链接。
- 顺手修正两条过期信息：A\*STAR CEO 现任 **Beh Kian Teik**（2024-11 接替 Frederick Chew）、Synapxe CEO 现任 **Foo Hee Jug**（2025 替换 Ngiam Siew Ying）。两处都从机构官网二次核验。
- 跨机构枢纽显形：Mohan Kankanhalli / Bryan Low / Simon Chesterman / Ng See Kiong 同时挂 NUS + AISG；Ho Teck Hua / Luke Ong 同时挂 NTU + AISG；Ong Yew Soon 同时挂 NTU + A\*STAR。这种"双肩挑"是新加坡 AI 治理结构的核心特征，现在能在数据层显式表达。

## 0.9.0 — 2026-05-03

### Tracker 仪表盘：从指标列表升级为六维仪表盘

把 `/tracker/` 从早期的纯指标列表整体重写为六维仪表盘 + 动态详情页 + 方法论页的多页结构。

- **六维框架**：投资 / 算力 / 人才 / 应用 / 研究 / 治理；每维度独立 `*.ts` 数据文件，量化维度配 metrics + ranking anchors，定性维度走 7 项观察清单。
- **页面**：仪表盘首页（hero + 6 张维度卡 + Top Rankings）、维度详情页（动态路由 `/tracker/[dimension]/`）、方法论页（zh + en 完整双语）；同步落 `/en/tracker/` 全套页面与字典 keys。
- **组件**：新增 `DimensionCard` 组件，量化与定性两种渲染变体；卡片尾部显式标 Headline / Benchmark / Badge / Trend 四个标签，支持本地化。
- **数据**：投资（24 条）、算力（14 条，3 条与投资交叉）、人才（12 条）、应用（18 条，企业 / 政府分组）、研究（7 条）、治理（7 项定性）。
- **首页联动**：在中英文首页加入 tracker 摘要区块；移除旧的 grading 系统、清理空 related 数组。

### 2026-05-03 当日的其他变动

- **政策**：新增 4 条 W&C-tracker AI 监管类条目（`feat(policies)`）；ISO/IEC 42119-8 全会议 + Changi 42001 事件入 timeline / levers / references（`feat(timeline+levers+refs)`）；中英 policies 页面重构为 N-locale 可扩展形态（`i18n(policies)`）。
- **演讲**：归档并翻译 58 篇 MDDI AI 演讲（`feat(speeches)`）。
- **首页**：编辑式版式收口 — 收尾论点段、传导杠杆线、tracker 区块（`feat(home): polish editorial layout`）。
- **i18n**：tracker 卡片标签（Headline / Benchmark / Badge / Trend）全部本地化。

## 0.7.0 — 2026-05-02

### 生态地图：38 个实体维基风格详情页

- `/ecosystem/[id]/` 新增 38 个实体的独立详情页（机构 / 平台 / 产品 / 项目 / 合作伙伴），覆盖 AISG、A\*STAR、四所大学、IMDA、PDPC、MAS、Synapxe、AI Verify、SEA-LION 系列、AIAP / 100E / TagUI / PeekingDuck 等开源工具，以及 6 家境外合作伙伴。
- 数据 schema 新增 `EcosystemLeader.personId` 字段，预留与 `people.ts` 的图链接（v0.9.1 全部接入）。
- 同步上线 `/ecosystem/` 列表索引页与英文站 `/en/ecosystem/`。

## 0.6.8 — 2026-05-02

### 国会辩论：完整原文与中文译文

- 辩论详情页不再折叠 Hansard 原文；英文原文直接展开，方便读者、搜索引擎和 LLM crawler 读取。
- 中文详情页新增“完整译文（中文）”区域，同时保留“英文原文”；英文详情页只展示英文原文。
- 新增 `src/data/debate-transcripts.ts`，用完整 Hansard transcript 替代此前被截断的 `debate.summary` 片段。
- 新增 `npm run fetch:debate-transcripts`、`npm run translate:debate-transcripts`、`npm run check:debate-transcripts`，并把检查并入 `npm run check`。
- 本轮已为 150 条国会辩论生成完整英文原文和中文译文。

## 0.6.7 — 2026-05-02

### Logo：暗色模式颜色微调

- 仅调整 logo 中间 `ai` 的颜色为 Solarized `base0`，不改变原 logo 的形状、字形、尺寸和位置。
- 目的：让 logo 在 dark mode 下可读，同时避免与外圈红色混在一起。

## 0.6.6 — 2026-05-02

### 分享卡片：替换模板默认图

- 替换 AstroWind 模板默认 Open Graph 图，避免 X / Twitter 卡片继续显示模板截图。
- 新增 `npm run generate:og-image`，可重生成本站默认分享图。
- 有 Open Graph 图时，Twitter Card 默认使用 `summary_large_image`，让 X 使用大图卡片。

## 0.6.5 — 2026-05-02

### Footer：移除重复的关于本站入口

- Footer 的“深度分析 / Analysis”分组只保留文章入口，不再放“关于本站 / About”。
- “关于本站 / About”保留在 footer 底部工具区，避免信息架构重复。

## 0.6.4 — 2026-05-02

### 移动端：Header 品牌名避让菜单按钮

- 移动端 header 使用短站名，中文为“新加坡 AI”，英文为“SG AI”；`sm` 以上屏幕继续显示完整站名。
- Header 左侧品牌区增加 `min-w-0`，右侧菜单按钮固定不收缩，避免长英文站名遮挡汉堡菜单。

## 0.6.3 — 2026-05-02

### 首页：国会辩论链接修复

- 中文首页“最近国会辩论”每一条改为链接到对应辩论详情页 `/debates/[id]/`。
- 顶部与移动端“全部 150 场”入口继续指向总列表页 `/debates/`。

## 0.6.2 — 2026-05-02

### 首页：最新分析区视觉平衡微调

- 中文与英文首页的“最新分析 / Latest Analyses”从单列文章列表改为桌面双栏：左侧主稿，右侧“继续阅读 / Continue Reading”两篇次稿。
- 移动端保持单列阅读流，不改变首页整体节奏。
- 目的：减少桌面端右侧大面积空白，让文章区左右视觉重量更均衡。

## 0.6.1 — 2026-05-02

### i18n：视频字幕双语化

修复 v0.6.0 的 transcript 漏洞：YouTube 抓到的字幕多数是英文，但中文视频详情页也直接渲染同一份英文 `paragraphs`。

- `src/data/video-transcripts.ts` 改为默认中文 `paragraphs` + 英文 `paragraphsEn`，保留 `captionLanguage`、`translatedAt`、`translationSource`、`translationModel` 方便追溯。
- 新增 `npm run translate:video-transcripts`：读取 `yt-dlp` 抓到的英文字幕，用 OpenAI 翻译成简体中文，缓存到 `scripts/videos/data/translations/`，再重建页面数据。
- 新增 `npm run check:video-transcripts` 并并入 `npm run check`，只要英文 transcript 存在但中文默认 transcript 缺失，CI 会失败。
- 中文 `/videos/[id]/` 只渲染中文 transcript；英文 `/en/videos/[id]/` 只渲染英文 transcript。
- 本轮 51 条可用视频字幕全部补齐中文翻译；3 条 YouTube 本身无可抓字幕，继续按“无字幕”处理。

验证：`npm run check:video-transcripts` 通过，确认 51 条 transcript 均有 zh / en 段落且段落数一致。

## 0.6.0 — 2026-05-02

### SEO / GEO：程序化详情页 + LLM 抓取入口

本轮把“列表页里的卡片内容”拆成可索引、可引用、可互链的独立页面，目标是让搜索引擎和 LLM 都能抓到完整事实页，而不是只看到总览列表。

- **新增程序化详情页**：
  - `/voices/[id]/` + `/en/voices/[id]/`：人物档案，关联国会发言、主导政策、视频观点；旧 `/people/[id]/` 保留并 canonical 到 `/voices/[id]/`。
  - `/videos/[id]/` + `/en/videos/[id]/`：每条视频独立页，含摘要、YouTube embed、`VideoObject` JSON-LD、关联视频、可读字幕。
  - `/benchmarking/[region]/` + `/en/benchmarking/[region]/`：每个国家 / 地区一个对标页，含战略、投资、治理、优势 / 劣势、来源。
  - `/levers/[id]/` + `/en/levers/[id]/`：6 个国家 AI 抓手 + 112 个具体项目独立页。
  - `/legal-ai/[id]/` + `/en/legal-ai/[id]/`：10 个法律框架卡片独立页，含主管机构、状态、正文、来源、同组关联。
- **内链升级**：`RelatedRail`、debates / policies / voices / videos / levers / legal-ai / benchmarking 列表页都改为指向详情页，不再只回到列表页。
- **Transcript Pipeline**：新增 `npm run fetch:video-transcripts`，基于本机 `yt-dlp` 抓 YouTube 字幕，生成 `src/data/video-transcripts.ts`。本轮 54 条视频中 51 条抓到英文字幕。
- **GEO 入口**：新增 `/llms.txt` 和 `/llms-full.txt`，列出高价值页面与全量详情页索引；`robots.txt` 显式允许 GPTBot、ClaudeBot、PerplexityBot、Google-Extended、Bytespider、CCBot，并声明 sitemap。
- **技术 SEO**：`CommonMeta` 生成 zh-CN / en / x-default hreflang（仅对有镜像的核心路径启用），详情页补 Article / Person / VideoObject / GovernmentService / Legislation 等 JSON-LD。
- **复用工具**：新增 `src/utils/entity-pages.ts` 统一生成国家、抓手项目、法律卡片的稳定 slug，后续加数据会自动生成页面。
- **维护文档**：新增 `docs/20260502-programmatic-seo-geo.md`，记录详情页生成、i18n 完整性、transcript 刷新和 GEO 验收规则。

验证：`npm run check` 通过；`npm run build` 生成 1697 页；`npm run check:i18n` 扫描 864 个 EN 页面，中文残留 0。

## 0.5.0 — 2026-05-02

### i18n 多语言化收尾 + 第二轮残留清理

抽查 `/en/voices/` 和 `/en/policies/` 时发现仍有大量中文残留。原因：上一轮 i18n-check 脚本宽容了"短姓名作 zhName 注音"的副显示。撤销这个例外，再扫 → 87 处真实残留全部修复。

- **EN 页面副显示一律隐藏**：人物卡片下的 zhName、政策标题下的 zh title、辩论 zhTitle、MP profile zhName 全部去掉。EN 页面现在是纯英文。
- **数据补齐 `*En` 字段**：`LegalItem.dateEn`、`LeverItem.ministryEn`、`SocialChannel.labelEn` 等。`policies` 数据本来就有 `titleEn`，问题在页面层错把 zh title 当副标题渲染。
- **`pickLocalized` 升级到 N 语言通用形态**：新签名 `pickLocalized(record, baseKey, lang)` 自动按 lang 算 sibling 字段名（`title` → `titleJa` → ...）。旧 4-参形态保留兼容，新代码用新形态。
- **`localizedHref` / `unprefixed` / `localePrefix` / `getLangFromPath` 全 N-locale 化**：加新语言只需扩 `LOCALES` 数组与 `FALLBACK_CHAINS`，不需要改路由逻辑。
- **`scripts/i18n-check.mjs` 接受 `--lang` 参数**：未来加 ja/ko 时复用同一脚本，每个 lang 在 `LANG_CONFIG` 注册自己的 foreign-script 正则与白名单。
- [`docs/i18n.md`](docs/i18n.md) 加"如何新增一门语言"步骤清单。

## 0.4.0 — 2026-05-02

### Brand: 全名 + 新 Logo + 红色主色调

- **品牌全名**：`SG AI 观察` → `新加坡 AI 观察`；`SG AI Observatory` → `Singapore AI Observatory`。不再用 SG 缩写，关键词"新加坡 / Singapore"前置利于搜索抓取。同步刷新所有页面 title、og 标签、blog 文章 author 字段、CHANGELOG / README / docs。
- **新 Logo**：换成红色环抱 `ai` 字标，替换原 🚀 emoji。新增 favicon（多尺寸 ico + svg + 32px PNG）、apple-touch-icon (180px)、PWA manifest icons (192/512px)。`favicon.svg` 用 `<image>` 包装 PNG 保兼容。
- **主色调**：`theme-color` 与 manifest `theme_color` 从紫色 `#8D46E7` 改为红色 `#dc2626`，匹配新 logo。
- **Header 视觉收紧**：右上角搜索按钮去掉外框（`border border-subtle hover:border-primary` 这套），改纯图标按钮，视觉显著变小，与"中/EN"切换按钮的视觉重量对齐。

### i18n 大整顿：清零所有 EN 页面的中文残留

#### 问题

随手抽查 `/en/debates/`、`/en/voices/`、`/en/videos/` 页面，发现大量中文残留：

- 调研下来 366 个 EN 页面有 1970 处 CJK 字符意外显示给英文读者
- 共享组件（Header / Footer / RelatedRail / AuthorBio / TableOfContents / NextPrevPost / blog ListItem & SinglePost）和 Metadata 都是 zh 硬编码
- 数据文件已经有 `*En` 兄弟字段，但页面没用 `pickLocalized()`
- `og:site_name` 在 EN 页面输出 "SG AI 观察"；`og:locale` 一律 `zh-CN`；title 模板硬编码中文站名

#### 解决方案

1. **i18n 规范文档**：[`docs/i18n.md`](docs/i18n.md) — 数据双字段约定、页面渲染规则、共享组件 lang 推断、SEO metadata、新增内容/页面/组件清单。CLAUDE.md 加章节链接到规范。
2. **自动验证**：`scripts/i18n-check.mjs` 扫 `dist/en/**/*.html` 寻找 CJK 残留。`npm run check:i18n` 调用。0 残留通过。
3. **共享 chrome 修复**：
   - `Footer.astro` 用 `t(lang, 'siteName')` 输出本地化品牌名
   - `Metadata.astro` 接受 `lang` prop，按 lang 输出 `og:site_name`、`og:locale`、title 模板和 description 兜底
   - `Layout.astro` 把 `currentLang` 传给 Metadata
4. **共享组件 lang-aware**：
   - `AuthorBio` / `TableOfContents` / `NextPrevPost` / `RelatedRail` / `blog/ListItem` / `blog/SinglePost` 全部从 URL 推断 lang，按 lang 取字段、生成链接、渲染文案
   - `getRelatedPosts` 限定同语言邻居，EN 文章不再显示 zh 相关阅读
   - `utils/utils.ts` 的 `getFormattedDate(date, lang)` 加 lang 参数，分别用 zh-CN 和 en-US locale
5. **EN 页面修复（17 个）**：debates index/[id]、videos、voices、people/[id]、benchmarking、legal-ai、tracker、fieldnotes、ecosystem、talent、community-opensource、opensource、startups、timeline、references。一律走 `pickLocalized` 或 `*En` 兜底；drop EN 页面下的 zh 副标题。
6. **数据文件补 EN 兄弟字段**：`SocialChannel` 接口新增 `labelEn?: string`，CJK label 全部配对（voices.ts / people.ts 6 处）
7. **新增共享 helper**：`channelLabel(ch, lang)` 在 `src/i18n/index.ts`

#### 产出

- 1970 → 0 处 CJK 残留（`npm run check:i18n` 通过）
- 366 → 0 个污染页面
- `docs/i18n.md` 长期规范文档
- 新增内容 / 页面 / 组件按规范执行，自动验证防回归

---

## 0.3.1 — 2026-05-02

### Fix: 多语言切换 + Header 重排

- **修复语言切换按钮无效**：Astro `<ClientRouter>` 视图转场会 swap DOM，把绑定到 `#lang-toggle` 的 click 监听器丢掉。改用 document-level 事件委托（`[data-lang-toggle]`，挂在 `document` 上），监听器跨 view transition 存活。同方案应用到 LangBanner 切换链接。
- **Header 顶部重叠修复**：1440px 视口下 "About" 和 Search 框相互覆盖。Header 改用 flex 布局（不再用 3-col grid），Search 按钮改为图标-only（去掉 "Search" 文字，kbd 提示从 xl 起显示），LanguageToggle 加 min-width 防抖。
- **导航大瘦身**：去掉主题切换 / RSS / GitHub 按钮 / "关于"菜单——这些下放到 Footer 的社交行。Header 现只保留 Logo + 4 组 Nav + Search + 语言切换。
- **浏览器自动语言检测**：首次访问 `/`，读 `navigator.languages[0]`，是 EN 偏好就跳 `/en/`，写 `sgai_lang` 到 localStorage。返回访客尊重已存选择。Bots 无 JS 仍看到 canonical 页。
- **Footer 增强**：新增 ToggleTheme + GitHub + RSS + 关于链接。
- **署名修正**：`由 wulujia 维护` / `Maintained by wulujia`，去掉链接。About 页 lead 也改为 wulujia。

## 0.3.0 — 2026-05-02

### Feature: 完整双语站（中文 + 英文）

中文站留在 `/`（保 SEO，不破坏既有外链），英文站镜像在 `/en/`。两套都是完整内容，不留半截。

#### 架构

- `astro.config.ts` 启用 i18n：`{ defaultLocale: 'zh', locales: ['zh', 'en'], prefixDefaultLocale: false, fallback: { en: 'zh' } }`
- 新建 `src/i18n/index.ts`：双语字典 + `pickLocalized()`（自动 fallback）+ `getLangFromPath()` / `localizedHref()` 工具
- `src/navigation.ts` 改为 `getHeaderData(lang)` / `getFooterData(lang)` 函数，nav 标签全部走字典
- `PageLayout` / `Layout` / `Header` / `Logo` / `SearchModal` / `ToBlogLink` / `Breadcrumb` 全部从 URL 检测 lang
- 新增 `LanguageToggle` 组件（header 切换芯片）+ `LangBanner`（顶部非阻塞条幅）

#### 数据 schema 双语化（EN sibling 字段）

- `Policy.{summaryEn, contentEn, sourceEn}` + `PolicyCategory.nameEn`
- `Debate.{summaryShortEn, keyPointsEn, governmentStanceEn, oppositionStanceEn, policySignalEn, notableQuoteEn}`
- `Lever.{nameEn, subtitleEn, whatStateDoesEn, bottleneckSolvedEn, insightEn}` + `LeverGroup.titleEn` + `LeverItem.{nameEn, scaleEn, descriptionEn}` + `transmissionExplainer.{titleEn, bodyEn}`
- `TimelineEvent.{titleEn, descriptionEn}`
- `Person.summaryEn`（核心 7 人 + 213 议员 stub 标 "Profile pending."）
- `Institution.roleEn` / `MddiSpeech.speakerTitleEn`（voices.ts）
- 博客 frontmatter `lang: 'zh' | 'en'`；EN 文件存放在 `src/data/post/en/<slug>.md` 子目录

#### 翻译（4 个并行 agents）

- 30/30 政策、150/150 国会辩论、112 抓手项 + 30 group + 6 lever + transmissionExplainer、11/11 时间线、4/4 博客全文、字典 ~70 chrome 字符串
- DEBATE_STATS 6 个 metadata exports（POLICY_EVOLUTION / RECURRING_CONTROVERSIES / MP_PROFILES / KEY_INSIGHTS / POLICY_SIGNALS / TENSION_MAP）

#### 镜像 EN 路由（23 个页面）

- `/en/index.astro`（editorial homepage，独立 voice）+ `/en/about/`（去除中文 framing）
- `/en/blog/[...page].astro` + `/en/rss.xml.ts`
- `/en/policies/` + `[id].astro`、`/en/debates/` + `[id].astro`、`/en/people/[id].astro`
- `/en/levers/`、`/en/timeline/`、`/en/voices/`、`/en/videos/`、`/en/tracker/`、`/en/benchmarking/`、`/en/talent/`、`/en/opensource/`、`/en/community-opensource/`、`/en/startups/`、`/en/ecosystem/`、`/en/legal-ai/`、`/en/references/`、`/en/fieldnotes/`、`/en/evolution/`、`/en/challenges/`

#### 关键陷阱

Astro glob loader 把 `.` 当 slug 分隔符（`foo.en.md` → id `fooen`），所以 EN 博客文件改用 `post/en/<slug>.md` 子目录方案。

#### 验证

`npm run check` 0 errors / 901 HTML / 4.77 MB compressed / 54 核心页面 200 / 760 内部链接全 200。

## 0.2.0 — 2026-05-01

### Feature: Pagefind 全文搜索 + 实体详情页

- **搜索**：Pagefind `/` 键唤起，懒加载 UI bundle，主题色 vermillion
- **`/policies/[id]` × 30** 政策详情：完整内容、作者解析、RelatedRail
- **`/debates/[id]` × 150** 辩论详情：keyPoints / 立场 / 政策信号 / 完整 speaker 列表 + Hansard 原文折叠

### Feature: 长文打磨

- `Footnotes.astro` + `Cite.astro`：frontmatter `citations` 驱动，空数组时零渲染
- 接入 `[...blog]/index.astro` SinglePost 之后

### Polish: 移动 + a11y

- `/debates` 筛选行 < md 折叠为 `<details>` drawer，桌面保持展开
- `:focus-visible` ring 改为 vermillion 主题色

### Fix: 链接审计

- 27 采样页 × 397 unique hrefs，修复 6 处断链（旧 `/blog/<slug>` 前缀 + 缺尾斜杠）

### Refactor: About 页清洗

- 去掉真名、公司列表、wlj.me、Person schema
- 仅保留 "Luca"，反馈渠道收窄到 GitHub Issues（v0.3.1 进一步改成 wulujia）

## 0.1.0 — 2026-05-01

### Feature: 视觉识别 + 导航重构 + Editorial 首页

- **字体**：Source Serif 4（拉丁）+ Noto Serif SC（chinese-simplified 子集 400/600/700），浏览器按字符 fallback，CJK fallback 不闪烁
- **主色**：Vermillion `#C8102E` + 暖纸 `#FAF7F2` + Ink 中性栈，dark mode 单独 token
- **导航**：17 项 / 4 dropdown → 5 组扁平化，"深度分析"提到顶级，全站 chrome 去 emoji
- **首页重写**：杀掉 11 张 feature card，改 editorial 模板（Hero + freshness strip + 最新分析 + 抓手图谱 + 最近辩论 + 引言收尾）
- **新建 `/about` 页**：定位、方法论、利益声明、CC BY 4.0 授权

## 0.0.30 — 2026-05-01

### Feature: 长文阅读体验（Phase 2）

- TOC（自动生成自 h2/h3，安全降级）
- AuthorBio（解析 people.ts，含频道）
- NextPrevPost（基于 publishDate 排序，前后篇导航）
- ReadingProgress（顶部 2px 进度条，IntersectionObserver 驱动）
- TOC 视觉 bug 修复：1500-1700px 视口下侧栏覆盖正文，改为内联 `<details>` 折叠

## 0.0.20 — 2026-04-30

### Feature: 知识图谱 schema（Phase 1）

- 新建 `src/data/people.ts`（核心 7 人 + JSON 导入 213 议员 stub）+ `src/utils/people.ts`（模糊匹配 / honorific stripping）
- 所有数据接口加外键：`debates → personIds / topicIds / relatedPolicyIds / relatedLeverNumbers / relatedTimelineYears / relatedPostSlugs`，policies / levers / timeline 同
- 博客 frontmatter 加 cross-ref schema
- `src/utils/graph.ts`：`getRelated(EntityRef)` 跨实体查询，反向索引
- `RelatedRail` 组件（compact + full 两种 variant，empty 时零渲染）
- `scripts/audit-speakers.ts` + `codemod-debates.ts` + `codemod-policies.ts` + `codemod-levers.ts` + `verify-graph.ts`
- `/people/[id]` 个人页（核心 7 人 + 213 stub）

### Feature: 性能 + a11y 基线（Phase 0）

- 删除 `/debates` 内联 ~302 KB JSON，改为 SSG 渲染卡片 + URL 参数筛选
- 字体：删除 Inter（无 CJK 字形），先加载 fontsource 包等待 Phase 3 接入
- 全站 `:focus-visible` ring + `.overflow-x-auto` 滚动阴影

## 部署 / 仓库变化

- 2026-05 仓库重命名 `aisg → sgai`（避免与 AI Singapore 缩写撞名）
- 从 meltflake-site 子站毕业为独立站点，部署到 Cloudflare Pages，绑定 `https://sgai.md`
- CI：`npm run check`（astro check + eslint + prettier + verify-graph）

---

## 0.0.17 — 2026-04-02

### Feature: AI 影响力图谱页面

- **新页面：AI 影响力图谱** (`/voices/`) — 新加坡 AI 领域关键人物与核心机构信息渠道
  - 7 位关键人物：杨莉明、黄循财、维文、尚达曼、陈杰豪、何德华、刘劲松
  - 6 个核心机构：MDDI、IMDA、AI Singapore、Smart Nation、AI Verify Foundation、PDPC
  - 每个人物/机构展示所有官方信息渠道（Twitter、LinkedIn、Facebook、官网等），标注主力渠道
  - 56 篇 MDDI AI 相关演讲稿全文链接（2017–2026），支持按年份和演讲者筛选
- 新数据文件：`src/data/voices.ts`
- 导航栏「AI 追踪」分组新增「AI 影响力图谱」入口

### Chore: MDDI 演讲稿采集脚本

- 新增 `scripts/voices/01_scan_mddi.py`，基于 MDDI sitemap.xml 的演讲稿采集脚本
  - 从 sitemap 获取全部新闻室 URL，用关键词过滤 AI 相关演讲稿
  - 自动提取标题、日期、演讲者信息
  - 支持按年份过滤和排除已有
- Bumped version to 0.0.17

## 0.0.16 — 2026-04-01

### Feature: AI 视频观点页面

- **新页面：AI 视频观点** (`/videos/`) — 收录新加坡政府官员、学者和行业领袖关于 AI 的 YouTube 演讲与访谈
  - 46 条视频，覆盖 2019–2026 年
  - 按 5 大主题分类：AI 战略与愿景、AI 治理与监管、AI 人才与教育、AI 产业与应用、国际合作与对标
  - 三维筛选：主题 / 年份 / 演讲者类型（政府官员 / 学者 / 行业领袖）
  - 统计行：视频总数、演讲者人数、覆盖年份
  - 卡片式展示：中文标题、演讲者、身份、日期、时长、摘要、来源频道
  - 点击跳转 YouTube 观看
- 新数据文件：`src/data/videos.ts`，含 `VideoItem` / `VideoCategory` 接口
- 导航栏「AI 追踪」分组新增「AI 视频观点」入口（头部 + 底部）
- 首页统计新增 AI 视频数量，features 新增视频观点板块

### Chore: YouTube 视频采集脚本

- 新增 `scripts/videos/` 目录，基于 YouTube RSS feed 的频道扫描脚本
  - `01_scan_channels.py` — 扫描 7 个 YouTube 频道，用关键词过滤 AI 相关视频，支持按天数和频道筛选
  - `02_review_and_merge.py` — 交互式审核候选视频，生成 TypeScript 代码片段
  - 监控频道：CNA、The Straits Times、govsg、Smart Nation、AI Singapore、WEF、Bloomberg
  - 无需 API key，依赖 `requests` + `feedparser`
- Bumped version to 0.0.16

## 0.0.11 — 2026-03-01

### Feature: 国会 AI 焦点页面全面升级

- **AI 驱动的中文摘要与观点提炼**
  - 用 LLM (GPT-4.1-mini) 对 132 条辩论批量生成中文摘要（100-150字）
  - 提炼每条辩论的政府立场 vs 质询立场
  - 标注争议度（1-5级）、政策信号、值得引用的原文
- **新增 6 大分析模块**
  - **核心洞察**：从 132 条辩论中提炼出 6 条高价值规律
  - **政策演变脉络**：将 2015-2026 年分为 4 个历史时期
  - **反复争议焦点**：7 大持续议题，含双方立场对比
  - **核心政策张力**：5 个维度的张力分析
  - **议员档案**：8 位关键议员，含中文名、党派、发言次数、关注领域和最值得关注的观点
  - **政策信号追踪**：8 条政策信号，标注首次出现年份和落实状态
- **页面交互升级**
  - 支持按争议度筛选
  - 双语展示：中文摘要 + 英文原文节选

### Chore: 新增数据采集脚本与文档

- 新增 `scripts/hansard/` 目录，包含完整的数据采集、处理、分析脚本链
- 新增 `scripts/hansard/README.md`，详细说明数据来源、流水线、API 协议和如何重新运行
- 将分析过程中产生的中间数据文件（如 report_id 列表、分析结果）存入 `scripts/hansard/data/`
- 更新项目根目录的 `README.md`
- Bumped version to 0.0.11

## 0.0.10 — 2026-02-22

### Feature: 实战经验 (Field Notes) 板块

- **新页面：实战经验** (`/fieldnotes/`) — 来自社区的结构化落地经验
  - 按主题聚合，匿名化处理，标注公司画像和适用条件
  - 卡片式呈现：标题、标签、公司画像、分段要点、highlight 标注、总结
  - 首条内容：AI 创业公司与 EDB 会议纪要（涵盖公司属性判定、EP 申请、团队多元化、税务合规、补贴政策、公司注册）
- 新数据文件：`src/data/fieldnotes.ts`，TypeScript 接口定义
- 导航栏新增"实战经验"入口（顶部导航 + 页脚）
- Bumped version to 0.0.10

## 0.0.9 — 2026-02-19

### Feature: 公共 AI 研究投资计划 + 多项数据更新

- 新增政策：公共 AI 研究投资计划 (2026-2030)，S$1B / US$779M，来源 MDDI 2026.1.24 公告
- 更新 NAIS 2.0：补充九大优先领域（交通物流、制造业、金融、安全、网络安全、智慧城市、医疗、教育、政府服务）
- 更新 Smart Nation 2.0：补充 S$120M AI 应用基金和五大国家 AI 项目（智能货运、市政服务、慢性病管理、个性化教育、边境清关）
- 时间线更新：2026 AI Research Week + AAAI；2025 Google DeepMind/MSRA 实验室；2024 NUS AI Institute + Smart Nation 2.0 落地
- Tracker 新增：公共 AI 研究投资额、人均 AI 投资对比（SG $139 vs US $33 vs CN $7）、AI 人才目标 15K by 2029、RUSSELL-GPT 医疗案例、五大国家 AI 项目
- 生态系统：Google DeepMind 东南亚首个实验室 (2025.11)、MSRA 东南亚首个实验室 (2025.7)、NUS AI Institute (2024.3)、NVIDIA 合作
- 核心政策数从 19 → 20
- Bumped version to 0.0.9

## 0.0.8 — 2026-02-17

### Feature: 国际对标 (International Benchmarking) page

- **New page: 国际对标** (`/benchmarking/`) — Compare Singapore's AI strategy with 9 global economies
  - Overview comparison table with 10 regions (Singapore highlighted)
  - 4 key insight cards (governance divergence, investment gap, talent, SG positioning)
  - 9 detailed region profiles with expandable cards:
    - Hong Kong, Taiwan, UAE, Israel, South Korea, Estonia, Switzerland, Finland, Canada
    - Each includes: strategies, investment table, governance, initiatives, strengths/weaknesses vs SG, key bodies, sources
  - Data disclaimer and update date footer
- New data file: `src/data/benchmarking.ts` with full TypeScript interfaces
- Added "国际对标" as top-level nav link between "AI 追踪" and "参考资源"
- Added to footer under "更多"
- Bumped version to 0.0.8

## 0.0.7 — 2026-02-17

### Update: Tracker 数据大更新

- 投资与资金：政府 AI 专项从 S$1B 更新为 S$2B+（含 NAIRD S$1B、企业计算 S$150M）；新增科技巨头基础设施 US$26B+、AI 创业融资 US$8.4B+、Budget 2026 税收激励
- 人才培养：新增 SkillsFuture 105K 人、TeSA 21K/340K、AIAP 详细数据、Google AI 技能计划、职场 AI 使用率、AI Springboard
- 研究产出：新增 NTU/NUS 排名、SEA-LION v4、100 Experiments、ICLR 2025、DBS AI 模型
- 产业采用：新增数字经济 GDP 占比、大企业/中小企业 AI 采用率、独角兽 32 家、东盟 AI 交易份额
- 基础设施：新增 NSCC ASPIRE 2A+、国家 AI 计算网格、商用 GPU 集群、NVIDIA 营收、数据中心市场、5G 覆盖
- 国际排名：新增 Tortoise 第 3、Oxford 第 2、WIPO 第 5 等排名数据
- Tracker 从 16 项扩展至 42 项指标，6 大分类
- Bumped version to 0.0.7

## 0.0.6 — 2026-02-17

### Feature: AI 创业生态 (AI Startup Ecosystem) page

- **New page: AI 创业生态** (`/startups/`) — Singapore AI startup ecosystem overview
  - Overview stats: 650+ startups, global rank #3, $8.4B+ VC raised, 9 unicorns
  - Unicorn table with valuations (Grab, Trax, Advance Intelligence, Biofourmis, etc.)
  - 5 vertical sections: 金融科技, 医疗健康, 企业 SaaS, AI 基础设施, 机器人与自动驾驶
  - Notable exits & acquisitions table (Manus/Meta $2B+, etc.)
  - Investor ecosystem cards (SGInnovate, Temasek, GIC, Antler, etc.)
- New data file: `src/data/startups.ts`
- Added "AI 创业生态" to AI 追踪 dropdown nav and footer
- Bumped version to 0.0.6

## 0.0.5 — 2026-02-17

### Feature: Split 开源与研究 into two pages

- Renamed existing page nav text from "开源与研究" to "官方开源与研究"
- Added intro text clarifying scope (AISG & government-funded projects)
- **New page: 产学研开源生态** (`/community-opensource/`) — community open source ecosystem
  - University projects: Colossal-AI, OpenMMLab, NExT-GPT, Show-o/ShowUI, VideoSys, TSLANet
  - Corporate lab projects: LAVIS/BLIP, CodeGen, BAGEL, VideoLLaMA3, Sailor LLM, OAT, Zero-Bubble
  - Startup projects: Jan
  - Summary info box and data disclaimer
- New data file: `src/data/community-opensource.ts`
- Updated header and footer navigation with both pages
- Bumped version to 0.0.5

## 0.0.4 — 2026-02-17

### Feature: 开源与研究 (Open Source & Research) page

- **New page: 开源与研究** (`/opensource/`) — AI Singapore open source projects, model ecosystem, and research papers
  - SEA-LION model ecosystem stats (56 models, version breakdown v1–v4)
  - SEA-Guard safety models section (4 models, early stage)
  - AI Verify governance framework with features and partners
  - Open source project cards (TagUI, SEA-LION, PeekingDuck, SGNLP, Speech Lab, Synergos)
  - Research papers listing (4 papers with arXiv links)
  - Honest context comparison with global models
- New data file: `src/data/opensource.ts`
- Added "开源与研究" to AI 追踪 dropdown nav and footer
- Bumped version to 0.0.4

## 0.0.3 — 2026-02-17

### Feature: Grouped dropdown navigation & 3 new pages

- **Navigation refactor**: Flat nav → grouped dropdown menus
  - 政策观察 ▾ (政策文件, 发展时间线, 生态地图)
  - AI 追踪 ▾ (关键指标, 人才培养)
  - 参考资源 (flat link)
- **New page: 发展时间线** (`/timeline/`) — Vertical timeline of Singapore AI milestones from 2014–2027
- **New page: 生态地图** (`/ecosystem/`) — AI ecosystem map with 8 categories covering research, governance, tech, talent, products, innovation, international, and industry partners
- **New page: 人才培养** (`/talent/`) — 8 talent development programmes with key stats cards (AIAP, LADP, PhD Fellowship, AMP, LearnAI, NAISC, IOAI, AI Goes to School)
- New data files: `src/data/timeline.ts`, `src/data/ecosystem.ts`, `src/data/talent.ts`
- Updated footer to match new navigation structure
- Bumped version to 0.0.3

## 0.0.2 — 2026-02-17

### Refactor: Separate data from templates

- Extracted all hardcoded page data into `src/data/` TypeScript modules:
  - `src/data/policies.ts` — 19 policy documents across 5 categories with full metadata
  - `src/data/tracker.ts` — 16 tracker metrics across 5 sections
  - `src/data/references.ts` — 26 reference links across 6 categories
  - `src/data/stats.ts` — homepage statistics and feature items
- Updated all 4 pages to import from data files instead of hardcoding:
  - `src/pages/index.astro` — imports stats and features
  - `src/pages/policies/index.astro` — imports policy categories
  - `src/pages/tracker/index.astro` — imports tracker sections
  - `src/pages/references/index.astro` — imports reference sections
- Added TypeScript interfaces for all data types
- Tracker rows now use named fields (`name`, `value`, `source`, `sourceUrl`) instead of array indices
- No visual changes — same HTML output
- Bumped version to 0.0.2

## 0.0.1 — Initial release

- AstroWind-based site with hardcoded data in .astro pages
- Pages: homepage, policies, tracker, references, evolution, challenges
