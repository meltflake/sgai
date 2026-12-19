# 新加坡 AI 观察

新加坡 AI 观察是一份独立的长期记录：新加坡政府在 AI 上说了什么、做了什么、结果怎样。国会辩论是时间主轴，政策、固定指标和文章按年份和议题挂在上面。站点有英文、简体中文和繁体中文三种语言。

**在线访问：[sgai.md](https://sgai.md/)**

## 项目简介

新加坡 AI 观察追踪新加坡 AI 战略的政策文件、执行数据、国会辩论、创业生态和国际对标，并基于这些一手资料提出独立分析。

核心内容：

- **AI 政策库** — 52 份政策文档，中英标题、来源机构、摘要与原文链接
- **发展时间线** — 从 2014 年智慧国家倡议到 2026 年 NAIRD 的完整里程碑
- **落地执行追踪** — 88 项关键指标：投资、人才、算力、采用、研究、治理
- **国会 AI 焦点** — 261 场议会辩论的中文摘要、议员立场分析与政策信号提炼
- **开源与研究** — 官方开源项目与产学研生态追踪
- **创业生态** — 548 家 AI 创业公司、9 家独角兽、五大垂直领域全景
- **国际对标** — 10 个经济体 AI 政策横向对比
- **观点** — 站方的解读与分析框架

## 技术栈

- [Astro 5.0](https://astro.build/) + [Tailwind CSS](https://tailwindcss.com/)
- TypeScript 数据文件 + Markdown 博客文章
- 部署：Cloudflare Pages（GitHub Actions 构建 + wrangler 直传，见 [.github/workflows/deploy.yaml](.github/workflows/deploy.yaml)）

## 本地开发

```bash
npm install
npm run dev       # 启动开发服务器 localhost:4321
npm run build     # 构建生产版本到 ./dist/
npm run check     # 运行 astro check + eslint + prettier 检查
npm run fix       # 自动修复 eslint 和 prettier 问题
```

## 项目结构

```
src/
├── data/
│   ├── post/           # Markdown 博客文章
│   ├── debates.ts      # 国会辩论数据
│   ├── policies.ts     # 政策文件数据
│   ├── timeline.ts     # 时间线数据
│   ├── startups.ts     # AI 创业公司数据
│   └── ...             # 其他数据模块
├── pages/              # 页面路由
├── components/widgets/ # UI 组件
├── navigation.ts       # 导航配置
└── version.ts          # 版本号
scripts/
└── hansard/            # 国会辩论数据采集与分析流程
```

## 许可证

基于 [AstroWind](https://github.com/onwidget/astrowind) 模板构建，MIT 许可证。

---

# Singapore AI Observatory

In-depth analysis of Singapore's AI ecosystem and strategy. More than information aggregation — independent analytical perspectives.

**Live site: [sgai.md](https://sgai.md/)**

## About

Singapore AI Observatory tracks Singapore's AI strategy through policy documents, execution data, parliamentary debates, startup ecosystem, and international benchmarking, offering independent analysis based on primary sources.

Key sections:

- **AI Policy Library** — 52 policy documents with bilingual titles, source agencies, summaries, and original links
- **Development Timeline** — Full milestones from Smart Nation Initiative (2014) to NAIRD (2026)
- **Execution Tracker** — 88 key metrics: investment, talent, compute, adoption, research, governance
- **Parliamentary AI Focus** — Chinese summaries of 261 parliamentary debates with MP stance analysis and policy signal extraction
- **Open Source & Research** — Government open-source projects and industry-academia ecosystem
- **Startup Ecosystem** — 548 AI startups, 9 unicorns, five vertical sectors
- **International Benchmarking** — Cross-comparison of AI policies across 10 economies
- **Opinion** — Our perspectives and analytical framework

## Tech Stack

- [Astro 5.0](https://astro.build/) + [Tailwind CSS](https://tailwindcss.com/)
- TypeScript data files + Markdown blog posts
- Deployment: Cloudflare Pages (built on GitHub Actions, deployed with wrangler direct upload — see [.github/workflows/deploy.yaml](.github/workflows/deploy.yaml))

## Local Development

```bash
npm install
npm run dev       # Start dev server at localhost:4321
npm run build     # Build production site to ./dist/
npm run check     # Run astro check + eslint + prettier
npm run fix       # Auto-fix eslint and prettier issues
```

## License

Built on the [AstroWind](https://github.com/onwidget/astrowind) template. MIT License.
