# PR #487 演讲摘要更正

Jasmin Lau 在 2026 年 1 月 21 日提出三个步骤。
原摘要只列两个步骤，遗漏坚持转型。
本次更正中、英、日、韩四个摘要字段。
繁体中文摘要由简体中文转换。

原文与本地全文均列出第三步 persist。
修改前的断言确认摘要仍写 two steps，检查失败。

同一条目的中文职务写成“政务次长”。
Minister of State 的中文职务是“政务部长”，本次一并更正。

来源：https://www.mddi.gov.sg/newsroom/goh-address-by-mos-jasmin-lau-at-singapore-chinese-chamber-of-commerce-and-industry-s-tech-symposium/

## 验证

- `npm run check` 通过，577 项测试通过。
- 摘要读取函数的五种语言输出均含三个步骤。
- 英文、简体、繁体构建页面均含三个步骤。
- `git diff --check` 通过。
- 新演讲条目的格式检查失败，格式修正后通过。
- `npm run build` 通过，共构建 4364 页。
- `npm run check:i18n` 通过。
