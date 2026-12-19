// src/data/guides.ts
// ────────────────────────────────────────────────────────────────────────
// Reader guides: one page per reader group, organised by the questions that
// group asks. Each answer is a short plain summary of what the record says,
// followed by the records themselves.
//
// Rules for this file:
//   - An answer states only what a cited record or a cited official page
//     says. Give the date. Give no advice.
//   - `records` holds record keys (`${kind}:${id}`, see src/utils/record.ts).
//     The build fails on a key that does not resolve (src/utils/guides.ts).
//   - `sources` holds official pages for facts the record does not cover.
//     Verify each URL by HTTP and by page content before you add it.
//   - Update `reviewedAt` when you check the answers against the record.

export interface GuideLink {
  label: string;
  labelEn: string;
  /** Locale-unprefixed internal path. */
  href: string;
}

export interface GuideSource {
  label: string;
  labelEn: string;
  url: string;
  note?: string;
  noteEn?: string;
}

export interface GuideQuestion {
  id: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
  /** Record keys, most relevant first. */
  records: string[];
  /** Official pages that carry facts the record does not cover. */
  sources?: GuideSource[];
  /** Pages on this site with more on the question. */
  more?: GuideLink[];
}

export interface GuideSection {
  id: string;
  title: string;
  titleEn: string;
  questions: GuideQuestion[];
}

export interface Guide {
  id: string;
  title: string;
  titleEn: string;
  /** One line for lists and the meta description. */
  summary: string;
  summaryEn: string;
  lead: string;
  leadEn: string;
  /** YYYY-MM-DD: the last check of every answer against the record. */
  reviewedAt: string;
  sections: GuideSection[];
  /** Official pages where the reader acts: applies, registers, reports. */
  official: GuideSource[];
}

const founders: Guide = {
  id: 'founders',
  title: '在新加坡做 AI 公司',
  titleEn: 'Building an AI company in Singapore',
  summary: '创业者常问的 14 个问题：规则、算力、公司、人、钱。每个回答都连到国会记录、政策原文或官方页面。',
  summaryEn:
    'Fourteen questions founders ask about rules, compute, company, people and money. Each answer links to the record or the official page.',
  lead: '这一页写给在新加坡做 AI 公司的人，也写给从中国大陆、台湾和其他地方来的创业者。每个回答只说记录里有的内容，并标明日期。',
  leadEn:
    'This page is for people who build an AI company in Singapore, including founders who come from mainland China, Taiwan and elsewhere. Each answer states only what the record says, with the date.',
  reviewedAt: '2026-12-20',
  sections: [
    {
      id: 'rules',
      title: '规则',
      titleEn: 'The rules',
      questions: [
        {
          id: 'one-ai-law',
          question: '新加坡有一部统一的 AI 法吗？',
          questionEn: 'Does Singapore have one AI law?',
          answer:
            '没有。2026 年 7 月 7 日，部长在国会回答：是否立法，要看 AI 怎么用、造成什么伤害、现有措施够不够。现有法律适用于 AI，部长举了《网络犯罪危害法令》（OCHA）和即将实施的《职场公平法》。出现空白时，国会制定范围很窄的法律，例如 2024 年针对选举期间的深度伪造。金融管理局（MAS）、卫生部等行业监管机构另有指南。',
          answerEn:
            'No. On 7 July 2026 the Minister said the need for regulation depends on how AI is deployed, the harm, and whether existing measures work. Existing laws apply to AI: she named the Online Criminal Harms Act and the upcoming Workplace Fairness Act. Parliament writes a narrow law when a gap appears, as it did for election deepfakes in 2024. Sector regulators such as MAS and MOH add guidelines.',
          records: [
            'debate:written-answer-23658',
            'debate:oral-answer-3193',
            'essay:singapore-ai-law-vs-major-jurisdictions',
          ],
          more: [{ label: 'AI 相关法律一览', labelEn: 'AI-related law, in one page', href: '/legal-ai/' }],
        },
        {
          id: 'training-copyright',
          question: '可以用受版权保护的内容训练模型吗？',
          questionEn: 'Can I train a model on copyrighted material?',
          answer:
            '《2021 年版权法》第 244 条允许“计算数据分析”，模型训练属于这一类。条件是你合法取得这些内容。这一条从 2021 年 11 月起生效。它只管分析这一步。模型输出的内容是否侵权，是另一个问题。2026 年 8 月 26 日到 11 月 5 日，律政部和知识产权局就 AI 与知识产权制度公开征求意见。问题之一是：这项例外的范围和适用情形是否足够清楚。',
          answerEn:
            'Section 244 of the Copyright Act 2021 allows computational data analysis, which includes model training. The condition is lawful access to the material. The section has been in force since November 2021. It covers the analysis step only. Whether a model output infringes a work is a separate question. From 26 August to 5 November 2026, MinLaw and IPOS held a public consultation on AI and the intellectual property regime. One question was whether the scope and applications of this exception are sufficiently clear.',
          records: ['policy:copyright-act-2021-section-244-computational-data-analysis-exception'],
          sources: [
            {
              label: '律政部：AI 与知识产权制度公众咨询',
              labelEn: 'MinLaw: public consultation on AI and the intellectual property regime',
              url: 'https://www.mlaw.gov.sg/newsroom/news/public-consultation-on-artificial-intelligence-and-singapore-s-intellectual-property-regime/',
            },
          ],
          more: [
            {
              label: 'IPOS 关于 AI 作者身份的立场文件',
              labelEn: 'IPOS position paper on AI authorship',
              href: '/legal-ai/ipos-when-code-creates-ai-authorship-position-paper/',
            },
          ],
        },
        {
          id: 'personal-data',
          question: '用个人数据训练或运行 AI，要守什么规则？',
          questionEn: 'What rules apply when I use personal data to train or run AI?',
          answer:
            '《个人数据保护法》适用，AI 没有豁免。2026 年 5 月 5 日，部长确认：机构从个人数据推导出的数据，也是个人数据。个人数据保护委员会在 2026 年 7 月 20 日发布指南：征求同意时，要明白写出数据会用来训练生成式 AI。指南还划分了 AI 价值链上各方的责任。指南是咨询性质，它说明委员会怎样解读这部法律。',
          answerEn:
            'The Personal Data Protection Act applies, with no exemption for AI. On 5 May 2026 the Minister confirmed that data an organisation derives about a person is also personal data. PDPC guidelines of 20 July 2026 say a consent notice must state plainly that the data trains a generative AI model. They also assign duties along the AI value chain. The guidelines are advisory: they show how PDPC reads the Act.',
          records: [
            'policy:pdpc-advisory-guidelines-personal-data-in-generative-ai-2026',
            'policy:pdpc-advisory-guidelines-on-use-of-personal-data-in-ai',
            'policy:personal-data-protection-act-pdpa',
            'debate:written-answer-23162',
          ],
        },
        {
          id: 'labelling',
          question: 'AI 生成的内容必须标注吗？聊天机器人必须表明身份吗？',
          questionEn: 'Must I label AI-generated content, or tell users that they talk to a bot?',
          answer:
            '没有普遍的强制要求。2026 年 8 月 5 日，议员问是否仿照欧盟《AI 法》第 50 条立法，部长没有承诺。资讯通信媒体发展局（IMDA）的生成式 AI 聊天机器人透明度指南属于自愿性质。但输出端有硬线：选举期间发布候选人的深度伪造内容是犯罪；刑法从 2026 年 8 月 17 日起涵盖 AI 生成的私密影像。',
          answerEn:
            'No general duty exists. On 5 August 2026 an MP asked for a labelling law similar to Article 50 of the EU AI Act, and the Minister made no commitment. The IMDA transparency guidelines for generative AI chatbots are voluntary. Hard limits exist on output: a deepfake of a candidate during an election is an offence, and the criminal law has covered AI-generated intimate images since 17 August 2026.',
          records: [
            'debate:written-answer-24137',
            'debate:written-answer-24481',
            'debate:written-answer-23655',
            'policy:imda-generative-ai-chatbot-transparency-guidelines-2026',
            'law:elections-integrity-of-online-advertising-amendment-bill',
            'law:criminal-law-miscellaneous-amendments-act-2025',
          ],
        },
        {
          id: 'agents',
          question: 'AI 智能体（agent）有专门的规则吗？',
          questionEn: 'What rules apply to AI agents?',
          answer:
            '没有专门的法律。IMDA 在 2026 年 1 月发布《智能体 AI 治理框架》，5 月更新到 1.5 版，属于自愿性质。网络安全局在 2026 年 6 月 17 日补充了保护智能体 AI 的指引。2026 年 10 月，IMDA 发布智能体系统测试入门指南（1.0 版）。2026 年 10 月 7 日，政府在国会说：现有的网络安全、数据保护和关键信息基础设施规则，已经适用于智能体系统。同一天，金融管理局发布的《AI 风险管理指南》把 AI 智能体列入适用范围。11 月 4 日，部长说 IMDA 和网络安全局正在研究怎样加强严重 AI 事故的报告。',
          answerEn:
            'No law is specific to agents. IMDA published the Model AI Governance Framework for Agentic AI in January 2026 and updated it to version 1.5 in May; it is voluntary. CSA added guidance on securing agentic AI on 17 June 2026. In October 2026 IMDA published a Starter Kit for Testing Agentic Systems (version 1.0). On 7 October 2026 the Government said existing cybersecurity, data protection and critical-infrastructure rules already apply to agentic systems. On the same day MAS issued its Guidelines on AI Risk Management, which name AI agents in their scope. On 4 November the Minister said IMDA and CSA study how to strengthen reporting of serious AI incidents.',
          records: [
            'policy:model-ai-governance-framework-for-agentic-ai',
            'policy:securing-agentic-ai-addendum',
            'debate:oral-answer-4231',
            'debate:written-answer-na-25771',
          ],
          sources: [
            {
              label: 'IMDA：智能体 AI 治理框架 1.5 版（PDF）',
              labelEn: 'IMDA: Model AI Governance Framework for Agentic AI, version 1.5 (PDF)',
              url: 'https://www.imda.gov.sg/assets/d1e45a56-d898-4b9f-972e-8ae94be1a5a5.pdf',
            },
            {
              label: 'IMDA：智能体系统测试入门指南（PDF）',
              labelEn: 'IMDA: Starter Kit for Testing Agentic Systems (PDF)',
              url: 'https://www.imda.gov.sg/assets/603572eb-724a-46cf-ac12-14fe38e1558c.pdf',
            },
          ],
        },
        {
          id: 'whats-next',
          question: '接下来有哪些规则会变？',
          questionEn: 'Which rule changes are coming?',
          answer:
            '有四项已经定了日期。2027 年 1 月 1 日：就业准证新申请的最低月薪从 5,600 新元提高到 6,000 新元，金融业从 6,200 新元提高到 6,600 新元。2027 年 1 月 28 日：Tech.Pass 停止接受新申请和续签。2027 年 10 月 7 日：金融管理局的《AI 风险管理指南》生效。2027 年下半年：交通部长预计向国会提交自动驾驶车辆法案。有一项还没有日期：《2026 年数字基础设施法》在 2026 年 10 月 7 日通过，10 月 29 日获总统批准，生效日期没有公布。它给大型云服务商和数据中心运营者发牌照。美国的先进芯片许可证规则在 2027 年 1 月 19 日前征求意见，见“算力”一节。本站的法律页列出正在追踪的每一项法案和公众咨询。',
          answerEn:
            'Four changes have a date. 1 January 2027: the minimum salary for a new Employment Pass application goes from S$5,600 to S$6,000 a month, and from S$6,200 to S$6,600 in financial services. 28 January 2027: Tech.Pass accepts no new or renewal application. 7 October 2027: the MAS Guidelines on AI Risk Management take effect. Second half of 2027: the Transport Minister expects to table a Bill on autonomous vehicles. One change has no date: Parliament passed the Digital Infrastructure Act 2026 on 7 October 2026 and the President assented on 29 October; the start date is not yet set. The Act licenses large cloud providers and data centre operators. The United States licence rule for advanced chips takes comments until 19 January 2027; see the compute section. The legal page of this site lists each Bill and public consultation that the site tracks.',
          records: [
            'law:digital-infrastructure-act-2026',
            'policy:digital-infrastructure-bill-consultation-2026',
            'debate:written-answer-na-24991',
          ],
          sources: [
            {
              label: '人力部：就业准证申请条件',
              labelEn: 'MOM: Employment Pass eligibility',
              url: 'https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility',
            },
            {
              label: '经发局：Tech.Pass 申请与续签',
              labelEn: 'EDB: Tech.Pass application and renewal',
              url: 'https://www.edb.gov.sg/en/how-we-help/incentives-and-facilitation/tech-pass/application-and-renewal',
            },
            {
              label: '金融管理局：AI 风险管理指南',
              labelEn: 'MAS: Guidelines on AI Risk Management',
              url: 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions',
            },
            {
              label: '新加坡法规网：《2026 年数字基础设施法》',
              labelEn: 'Singapore Statutes Online: Digital Infrastructure Act 2026',
              url: 'https://sso.agc.gov.sg/Acts-Supp/25-2026/',
            },
          ],
          more: [
            {
              label: '法案与公众咨询追踪',
              labelEn: 'Bills and consultations tracker',
              href: '/legal-ai/#reg-lookahead',
            },
          ],
        },
      ],
    },
    {
      id: 'compute',
      title: '算力、芯片、供应商',
      titleEn: 'Compute, chips and vendors',
      questions: [
        {
          id: 'compute-supply',
          question: '新加坡的 AI 算力够用吗？',
          questionEn: 'Is there enough AI compute in Singapore?',
          answer:
            '2026 年 10 月 6 日，部长说：本地企业靠本地和海外的数据中心容量满足需求，业界反馈供应充足。政府没有给出到 2030 年的预测。本地数据中心容量超过 1.6 吉瓦，新增容量有限：路线图的目标是近期新增至少 300 兆瓦；2026 年 8 月 21 日，四家运营商各获得暂定的 50 兆瓦。企业算力计划（ECI）预留最多 1.5 亿新元，让符合条件的企业与大型云服务商和顾问合作；到 2026 年 5 月已有 350 多家企业加入。部长说这番话之后，情况有一项变化：2026 年 11 月 19 日起，美国要求向新加坡出口先进芯片须有许可证，见下一题。',
          answerEn:
            'On 6 October 2026 the Minister said local firms meet their needs with local and overseas data centre capacity, and industry reports enough supply. The Government gave no forecast to 2030. Singapore has more than 1.6 GW of data centre capacity, and new capacity is limited: the roadmap aims for at least 300 MW more in the near term, and four operators received a provisional 50 MW each on 21 August 2026. The Enterprise Compute Initiative sets aside up to S$150 million and pairs eligible firms with major cloud providers and consultants; more than 350 companies had joined by May 2026. One thing changed after the statement of the Minister: from 19 November 2026 the United States requires a licence to export advanced chips to Singapore. See the next question.',
          records: [
            'debate:written-answer-na-24934',
            'debate:oral-answer-4199',
            'policy:dc-cfa2-200mw-allocation-2026',
          ],
          sources: [
            {
              label: 'DISG：企业算力计划（ECI）',
              labelEn: 'DISG: Enterprise Compute Initiative',
              url: 'https://www.disg.gov.sg/enterprise-compute-initiative',
            },
            {
              label: 'MDDI：国家 AI 战略更新（2026 年 5 月，PDF）',
              labelEn: 'MDDI: National AI Strategy update (May 2026, PDF)',
              url: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
            },
            {
              label: 'MDDI：数据中心容量超过 1.6 吉瓦（2026 年 9 月 8 日）',
              labelEn: 'MDDI: more than 1.6 GW of data centre capacity (8 September 2026)',
              url: 'https://www.mddi.gov.sg/newsroom/new-digital-infrastructure-bill-to-strengthen-the-foundations-for-singapore-s-digital-economy/',
            },
          ],
        },
        {
          id: 'export-controls',
          question: '美国的芯片出口管制，对在新加坡的公司有什么影响？',
          questionEn: 'How do United States chip export controls affect a company here?',
          answer:
            '2026 年 11 月 19 日，美国商务部的一项暂行最终规则生效。向新加坡、马来西亚、印尼、泰国或巴西出口、再出口或转移先进芯片，须申请许可证。买方的总部或最终母公司在美国时不需要许可证，但要履行报告义务。规则还限制海外数据中心向总部在 D:5 国家组（包括中国）或澳门的公司远程提供大量算力。规则同时废除了拜登任内的《AI 扩散规则》。意见征求到 2027 年 1 月 19 日。11 月 16 日，数码发展及新闻部和贸工部说，正在研究细节，并与受影响的企业沟通。11 月 17 日，部长与美国商务部副部长会面，双方同意跟进具体安排，让新加坡用户继续取得美国的先进技术。11 月 25 日，美国把 7 个实体加入实体清单，所在地包括马来西亚、新加坡和泰国。新加坡自己的立场没有变：2025 年 2 月 18 日，政府在国会表明，不让企业借道本地规避别国的出口管制。',
          answerEn:
            'On 19 November 2026 an interim final rule of the United States Department of Commerce took effect. A licence is required to export, reexport or transfer advanced chips to Singapore, Malaysia, Indonesia, Thailand or Brazil. No licence is required when the headquarters or the ultimate parent of the buyer is in the United States, but reporting duties apply. The rule also restricts overseas data centres that remotely supply large volumes of compute to companies headquartered in Country Group D:5 (which includes China) or Macau. The rule also rescinds the AI Diffusion Rule of the Biden administration. Comments close on 19 January 2027. On 16 November, MDDI and MTI said they study the details and engage affected companies. On 17 November the Minister met the US Under Secretary of Commerce; they agreed to follow up on practical arrangements so that Singapore users keep trusted access to advanced US technologies. On 25 November the United States added 7 entities to the Entity List, under Malaysia, Singapore and Thailand. The position of Singapore is the same: on 18 February 2025 the Government said it does not let firms use Singapore to bypass the export controls of other countries.',
          records: ['debate:oral-answer-3785', 'debate:written-answer-18677', 'debate:written-answer-25057'],
          sources: [
            {
              label: '美国联邦公报：先进芯片远程使用规则（2026 年 11 月 19 日）',
              labelEn: 'US Federal Register: rule on remote access to advanced semiconductors (19 November 2026)',
              url: 'https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors',
            },
            {
              label: 'MDDI 与贸工部的联合声明（2026 年 11 月 16 日）',
              labelEn: 'MDDI and MTI joint statement (16 November 2026)',
              url: 'https://www.mddi.gov.sg/newsroom/mddi-meti-joint-media-statement-on-us-interim-final-rule-on-addressing-remote-access-to-advanced-semiconductors/',
            },
            {
              label: 'MDDI：部长与美国商务部副部长会面（2026 年 11 月 17 日）',
              labelEn: 'MDDI: meeting with the US Under Secretary of Commerce (17 November 2026)',
              url: 'https://www.mddi.gov.sg/newsroom/minister-josephine-teo-meeting-with-us-under-secretary-of-commerce-for-industry-and-security-jeffrey-kessler-on-17-november-2026/',
            },
            {
              label: '美国联邦公报：实体清单新增（2026 年 11 月 25 日）',
              labelEn: 'US Federal Register: additions to the Entity List (25 November 2026)',
              url: 'https://www.federalregister.gov/documents/2026/11/25/2026-23999/additions-to-the-entity-list',
            },
            {
              label: '新加坡关税局：战略物品管制',
              labelEn: 'Singapore Customs: strategic goods control',
              url: 'https://www.customs.gov.sg/permits-and-licences/trade-controls-and-prohibitions/strategic-goods-control/strategic-goods-control-overview/',
            },
          ],
        },
        {
          id: 'foreign-vendors',
          question: '政府限制使用外国的 AI 模型或供应商吗？',
          questionEn: 'Does the Government restrict foreign AI models or vendors?',
          answer:
            '记录里没有针对某个模型的公开禁令。2025 年 3 月 3 日，议员问公务员能否使用 DeepSeek，政府只说有评估工具的框架，没有点名产品。对公共部门的数据，政府按风险处理：最小权限、不留存、加密，敏感数据可以要求留在本地。2026 年 4 月 7 日，政务部长承认：有些国家的法律有域外效力，可以凌驾合同条款。',
          answerEn:
            'The record shows no public ban on a named model. Asked about DeepSeek on 3 March 2025, the Government pointed to its framework to assess tools and did not name the product. For public-sector data it uses a risk-based approach: least-privilege access, no retention, encryption, and data residency for sensitive data. On 7 April 2026 the Minister of State acknowledged that some foreign laws reach across borders and can override contract terms.',
          records: ['debate:oral-answer-3822', 'debate:oral-answer-4100', 'debate:written-answer-na-25361'],
        },
      ],
    },
    {
      id: 'company',
      title: '公司、人、钱',
      titleEn: 'Company, people and money',
      questions: [
        {
          id: 'relocation',
          question: '把公司设在新加坡，就只受新加坡管辖吗？',
          questionEn: 'Does a Singapore company fall under Singapore rules only?',
          answer:
            '记录里有一个反例：Manus。它在 2025 年年中把总部从中国迁到新加坡，Meta 在 2025 年 12 月宣布收购。新加坡没有介入：2026 年 2 月 3 日，政府说竞争监管机构没有审查；2 月 4 日又说这是商业协议。2026 年 4 月 27 日，中国国家发改委否决了这笔交易；8 月 11 日，Manus 宣布与 Meta 分离。在国会，议员提出了本地雇佣指标和空壳结构的问题。',
          answerEn:
            'The record holds one case that says no: Manus. It moved its headquarters from China to Singapore in mid-2025, and Meta announced the acquisition in December 2025. Singapore did not step in: on 3 February 2026 the Government said its competition regulator had no review, and on 4 February it called the deal a commercial agreement. China blocked the deal on 27 April 2026, and Manus announced its separation from Meta on 11 August. In Parliament, MPs raised local hiring targets and shell structures.',
          records: ['debate:oral-answer-4013', 'debate:written-answer-21666'],
          more: [
            { label: '大事年表（含 Manus 两条）', labelEn: 'Timeline, with both Manus events', href: '/timeline/' },
          ],
        },
        {
          id: 'work-passes',
          question: '创始人和 AI 人才用哪种工作准证？',
          questionEn: 'Which work passes fit founders and AI hires?',
          answer:
            '本站的记录没有覆盖工作准证的细则。以下内容来自官方页面，核对日期是 2026 年 12 月 20 日。就业准证（EP）：月薪至少 5,600 新元，2027 年 1 月 1 日起的新申请是 6,000 新元；金融业和年长的申请人门槛更高，还要通过 COMPASS 计分。创业准证（EntrePass）：给有风投支持或拥有创新技术的公司创始人，本人至少持股 30%。Tech.Pass 从 2027 年 1 月 28 日起停止接受申请，由 ONE Pass 的“AI 与科技”类别取代：过去 12 个月月薪至少 30,000 新元，其中固定月薪至少 22,500 新元；过去 10 年里累计 5 年担任科技公司创始人、高管或技术岗位；所在公司还要达到规模门槛，例如初创公司融资至少 3,000 万美元。',
          answerEn:
            'The records on this site do not cover work pass rules. These facts come from the official pages, checked on 20 December 2026. Employment Pass: a salary of at least S$5,600 a month, or S$6,000 for new applications from 1 January 2027; the bar is higher with age and in financial services, and the COMPASS points test applies. EntrePass: for the founder of a venture-backed or innovative company, with at least 30% of the shares. Tech.Pass accepts no application from 28 January 2027. The ONE Pass (AI and Tech) track replaces it: S$30,000 a month for the last 12 months, with a fixed salary of at least S$22,500; five cumulative years in the last 10 as a tech founder, C-suite leader or in a technical role; and a company that meets a size test, for example a start-up that raised at least US$30 million.',
          records: [],
          sources: [
            {
              label: '人力部：就业准证（EP）',
              labelEn: 'MOM: Employment Pass',
              url: 'https://www.mom.gov.sg/passes-and-permits/employment-pass',
            },
            {
              label: '人力部：创业准证（EntrePass）',
              labelEn: 'MOM: EntrePass',
              url: 'https://www.mom.gov.sg/passes-and-permits/entrepass',
            },
            {
              label: '人力部：ONE Pass',
              labelEn: 'MOM: Overseas Networks & Expertise Pass',
              url: 'https://www.mom.gov.sg/passes-and-permits/overseas-networks-expertise-pass',
            },
            {
              label: '经发局：Tech.Pass',
              labelEn: 'EDB: Tech.Pass',
              url: 'https://www.edb.gov.sg/en/how-we-help/incentives-and-facilitation/tech-pass',
            },
            {
              label: '人力部：ONE Pass 申请条件',
              labelEn: 'MOM: ONE Pass eligibility',
              url: 'https://www.mom.gov.sg/passes-and-permits/overseas-networks-expertise-pass/eligibility',
            },
          ],
        },
        {
          id: 'funding',
          question: '政府有哪些计划资助企业采用 AI？',
          questionEn: 'Which government schemes pay for AI adoption?',
          answer:
            '2026 年 9 月 9 日，政府在国会列出：专门针对 AI 的有企业算力计划（ECI）和 Champions of AI；通用的有生产力解决方案津贴（PSG）、企业发展津贴（EDG）和企业劳动力转型配套。这份清单后来变了。PSG、EDG 和市场进入援助津贴（MRA）在 2026 年 9 月 29 日停办。9 月 30 日起，企业改为申请 EDGE 津贴：中小企业最高补 70%，非中小企业最高补 50%，各项活动合计每年最多 100,000 新元。税务方面，2026 年预算案把企业创新计划的 400% 税务扣除扩大到 AI 支出。这一项只适用于 2027 和 2028 课税年，每年上限 50,000 新元，不能换成现金。政府在国会没有给出这些计划的发放金额。',
          answerEn:
            'On 9 September 2026 the Government listed them. The AI-specific schemes are the Enterprise Compute Initiative and Champions of AI. The general schemes are the Productivity Solutions Grant (PSG), the Enterprise Development Grant (EDG) and the Enterprise Workforce Transformation Package. The list has changed since then. PSG, EDG and the Market Readiness Assistance grant ceased on 29 September 2026. From 30 September a firm applies for the EDGE Grant: up to 70% support for SMEs, up to 50% for non-SMEs, and up to S$100,000 a year across all activities. On tax, Budget 2026 extended the 400% deduction of the Enterprise Innovation Scheme to AI spending. This applies to the Years of Assessment 2027 and 2028 only, with a cap of S$50,000 a year and no cash conversion. In Parliament the Government gave no payout figures for these schemes.',
          records: ['debate:written-answer-24638', 'policy:budget-2026-national-ai-acceleration'],
          sources: [
            {
              label: '企发局：EDGE 津贴',
              labelEn: 'Enterprise Singapore: EDGE Grant',
              url: 'https://www.enterprisesg.gov.sg/financial-support/edge-grant',
            },
            {
              label: '企发局：EDG、MRA 和 PSG 的停办通知',
              labelEn: 'Enterprise Singapore: notice that EDG, MRA and PSG ceased',
              url: 'https://www.enterprisesg.gov.sg/financial-support/enterprise-development-grant',
            },
            {
              label: '税务局：企业创新计划（EIS）',
              labelEn: 'IRAS: Enterprise Innovation Scheme (EIS)',
              url: 'https://www.iras.gov.sg/schemes/disbursement-schemes/enterprise-innovation-scheme-(eis)',
            },
          ],
          more: [{ label: '政府的 AI 计划一览', labelEn: 'Government AI programmes', href: '/levers/' }],
        },
        {
          id: 'talent',
          question: '在新加坡招得到 AI 人才吗？',
          questionEn: 'Can I hire AI people in Singapore?',
          answer:
            '2026 年 4 月 8 日，政府在国会给出数字：2025 年 12 月，金融和资讯通信两个行业共有 9,400 个专业职位空缺，同一季度裁员 960 人。政府说，被裁的人往往没有这些空缺要求的技术能力。职业转换计划三年内把 7,300 多人送进科技和工程岗位。本站的 AI 招聘指数每月统计在招的 AI 职位和薪酬。',
          answerEn:
            'On 8 April 2026 the Government gave numbers: in December 2025 finance and infocomm had 9,400 open PMET positions, against 960 PMET retrenchments in the same quarter. It said retrenched workers often lack the technical skills that the open roles need. The Career Conversion Programme placed more than 7,300 workers into tech and engineering roles in three years. The AI Jobs Index of this site counts open AI positions and pay each month.',
          records: ['debate:oral-answer-4115'],
          more: [
            { label: 'AI 招聘指数', labelEn: 'AI Jobs Index', href: '/data/#jobs' },
            { label: '人才培养计划', labelEn: 'Talent programmes', href: '/talent/' },
          ],
        },
        {
          id: 'regulated-sectors',
          question: '金融和医疗客户对 AI 供应商有什么要求？',
          questionEn: 'What do finance and healthcare customers need from an AI vendor?',
          answer:
            '金融：金融管理局（MAS）在 2026 年 10 月 7 日发布《AI 风险管理指南》定稿，2027 年 10 月 7 日生效。金融机构要从这一天起达到“监督”和“风险管理制度”两节的要求，并在 2028 年 10 月 7 日前达到“生命周期控制”和“能力”两节的要求。指南覆盖金融机构的所有 AI 用途，包括 AI 智能体，也包括由外部机构开发或提供的 AI。医疗：2026 年 8 月 4 日，卫生部长说，处理病人数据的 AI 工具受《医疗服务法》和《个人数据保护法》约束，云端和本地部署都一样。公立医疗机构还要求模型供应商作出有法律约束力的承诺：不留存任何输入和输出数据。',
          answerEn:
            'Finance: MAS issued the final Guidelines on AI Risk Management on 7 October 2026; they take effect on 7 October 2027. A financial institution meets the sections on oversight and on risk management systems from that date, and the sections on life-cycle controls and on capability by 7 October 2028. The Guidelines cover all AI use by financial institutions, AI agents included, and AI that an external party develops or provides. Healthcare: on 4 August 2026 the Health Minister said the Healthcare Services Act and the PDPA apply to AI tools that process patient data, in the cloud or on-premise. Public healthcare institutions also require model providers to give a legally binding commitment to retain no input or output data.',
          records: ['debate:written-answer-na-24270', 'debate:written-answer-23875', 'debate:written-answer-na-23974'],
          sources: [
            {
              label: '金融管理局：AI 风险管理指南',
              labelEn: 'MAS: Guidelines on AI Risk Management',
              url: 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions',
            },
            {
              label: '金融管理局：指南全文（PDF）',
              labelEn: 'MAS: full text of the Guidelines (PDF)',
              url: 'https://www.mas.gov.sg/-/media/mas-media-library/regulation/guidelines/bd/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions/guidelines-on-artificial-intelligence-risk-management.pdf',
            },
          ],
        },
      ],
    },
  ],
  official: [
    {
      label: '会计与企业管制局：注册本地公司',
      labelEn: 'ACRA: register a local company',
      url: 'https://www.acra.gov.sg/register/business/registering-different-business-structures/local-company/registering-via-bizfile/',
    },
    {
      label: '人力部：就业准证（EP）',
      labelEn: 'MOM: Employment Pass',
      url: 'https://www.mom.gov.sg/passes-and-permits/employment-pass',
    },
    {
      label: '人力部：创业准证（EntrePass）',
      labelEn: 'MOM: EntrePass',
      url: 'https://www.mom.gov.sg/passes-and-permits/entrepass',
    },
    {
      label: '人力部：ONE Pass',
      labelEn: 'MOM: Overseas Networks & Expertise Pass',
      url: 'https://www.mom.gov.sg/passes-and-permits/overseas-networks-expertise-pass',
    },
    {
      label: 'Startup SG：创业支持入口',
      labelEn: 'Startup SG: support for startups',
      url: 'https://www.startupsg.gov.sg/',
    },
    {
      label: 'DISG：企业算力计划（ECI）',
      labelEn: 'DISG: Enterprise Compute Initiative',
      url: 'https://www.disg.gov.sg/enterprise-compute-initiative',
    },
    {
      label: '企发局：EDGE 津贴',
      labelEn: 'Enterprise Singapore: EDGE Grant',
      url: 'https://www.enterprisesg.gov.sg/financial-support/edge-grant',
    },
    {
      label: '税务局：企业创新计划（EIS）',
      labelEn: 'IRAS: Enterprise Innovation Scheme (EIS)',
      url: 'https://www.iras.gov.sg/schemes/disbursement-schemes/enterprise-innovation-scheme-(eis)',
    },
    {
      label: '个人数据保护委员会（PDPC）',
      labelEn: 'Personal Data Protection Commission',
      url: 'https://www.pdpc.gov.sg/',
    },
    {
      label: '新加坡关税局：战略物品管制',
      labelEn: 'Singapore Customs: strategic goods control',
      url: 'https://www.customs.gov.sg/permits-and-licences/trade-controls-and-prohibitions/strategic-goods-control/strategic-goods-control-overview/',
    },
  ],
};

const residents: Guide = {
  id: 'residents',
  title: 'AI 与在新加坡的生活',
  titleEn: 'AI and daily life in Singapore',
  summary: '居民常问的 12 个问题：工作、孩子、诈骗、政府怎样用 AI 和个人数据。每个回答都连到国会记录或官方页面。',
  summaryEn:
    'Twelve questions residents ask about work, children, scams, and how the Government uses AI and personal data. Each answer links to the record.',
  lead: '这一页写给在新加坡生活和工作的人。每个回答只说政府在国会说过什么、做了什么，并标明日期。政府没有回答的地方，也照实写出。',
  leadEn:
    'This page is for people who live and work in Singapore. Each answer states what the Government said in Parliament and what it did, with the date. Where the Government gave no answer, the page says so.',
  reviewedAt: '2026-12-20',
  sections: [
    {
      id: 'work',
      title: '工作',
      titleEn: 'Work',
      questions: [
        {
          id: 'job-loss',
          question: 'AI 会让我失业吗？政府怎么说？',
          questionEn: 'Will AI take my job? What does the Government say?',
          answer:
            '2026 年 5 月 6 日的国会辩论里，政府的说法是：保不住每一份工作，但会保护每一名工人。人力部 2026 年 8 月 5 日公布调查：约三成企业已采用 AI；其中 6% 减少了人手，8% 减少了招聘，19% 重新设计了岗位，14% 新设了 AI 岗位。裁员统计不单列 AI 这个原因。人力部在 2026 年 8 月 4 日说，很难把 AI 的影响单独分出来。',
          answerEn:
            'In the debate of 6 May 2026 the Government said it cannot protect every job but will protect every worker. MOM gave survey results on 5 August 2026: about three in ten firms had adopted AI; of those, 6% cut headcount, 8% hired less, 19% redesigned roles and 14% created AI jobs. Retrenchment statistics do not show AI as a separate cause. On 4 August 2026 MOM said it is difficult to isolate the effect of AI.',
          records: [
            'debate:motion-2976',
            'debate:written-answer-na-24176',
            'debate:written-answer-na-23956',
            'debate:written-answer-21302',
          ],
        },
        {
          id: 'entry-level',
          question: '我刚毕业。入门级职位在减少吗？',
          questionEn: 'I am a fresh graduate. Do entry-level jobs disappear?',
          answer:
            '按人力部的数字，没有明显减少。2026 年 9 月 21 日的劳动市场报告显示：职位空缺总数从 2026 年 3 月的 73,300 个降到 6 月的 68,600 个，下降主要来自金融服务与资讯通信业的专业职位。同一时期，入门级专业职位空缺从 32,800 个降到 31,700 个，占全部空缺的 45.3%；人力部说大致持平。2025 年 12 月是 32,500 个。裁员从第一季的 3,830 人增加到第二季的 4,620 人。这组数字只到 2026 年 6 月，第三季的报告还没有发布。本站的 AI 招聘指数每月更新。',
          answerEn:
            'Not much, in the MOM numbers. The Labour Market Report of 21 September 2026 shows total vacancies fell from 73,300 in March 2026 to 68,600 in June, mainly from PMET vacancies in financial services and in information and communications. In the same period entry-level PMET vacancies went from 32,800 to 31,700, or 45.3% of all vacancies; MOM called them broadly stable. The number was 32,500 in December 2025. Retrenchments rose from 3,830 in the first quarter to 4,620 in the second. These numbers end in June 2026; the report for the third quarter is not yet published. The AI Jobs Index of this site is updated each month.',
          records: ['debate:written-answer-na-24176'],
          sources: [
            {
              label: '人力部：2026 年第二季劳动市场报告',
              labelEn: 'MOM: Labour Market Report, second quarter 2026',
              url: 'https://www.mom.gov.sg/newsroom/press-releases/2026/0921-labour-market-report---second-quarter-2026',
            },
          ],
          more: [{ label: 'AI 招聘指数', labelEn: 'AI Jobs Index', href: '/data/#jobs' }],
        },
        {
          id: 'retraining',
          question: '想学 AI 或转行，有什么帮助？效果怎样？',
          questionEn: 'What help is there to learn AI or change career, and does it work?',
          answer:
            '2025 年约有 105,000 人参加了技能创前程资助的 AI 课程。2026 年 9 月 16 日起，政府提供 6 个月的免费高级 AI 工具订阅，目标是三年覆盖约 20 万人。18 岁以上的公民上完一门符合条件的 AI 课程后可以领取一次，现在有五种订阅可选。效果方面有两个数字：ICT 类转业课程的 8,000 名结业学员中，44% 在 6 个月内找到新工作；51 岁以上的职业转换计划参加者，近九成在 24 个月后仍然在职。政府不追踪结业后的工资变化。',
          answerEn:
            'About 105,000 people took SkillsFuture-supported AI courses in 2025. From 16 September 2026 the Government offers a free six-month premium AI tool subscription, with a target of about 200,000 people in three years. A citizen aged 18 or above can redeem it one time after an eligible AI course, and five subscriptions are available now. Two numbers show results: of 8,000 learners who completed ICT career transition courses, 44% found a new job within six months; of Career Conversion Programme participants aged 51 and above, close to nine in ten were still employed 24 months later. The Government does not track wage change after a course.',
          records: [
            'debate:oral-answer-3992',
            'debate:written-answer-25177',
            'debate:written-answer-22761',
            'debate:oral-answer-4198',
          ],
          sources: [
            {
              label: 'MySkillsFuture：课程与补助',
              labelEn: 'MySkillsFuture: courses and credit',
              url: 'https://www.myskillsfuture.gov.sg/',
            },
            {
              label: '职业转换计划（CCP）',
              labelEn: 'Career Conversion Programmes',
              url: 'https://www.swda.gov.sg/home/individuals/attachment-placement-programmes/career-conversion-programmes-for-individuals',
            },
            {
              label: 'MySkillsFuture：领取免费 AI 订阅',
              labelEn: 'MySkillsFuture: redeem the free AI subscription',
              url: 'https://www.myskillsfuture.gov.sg/content/portal/en/career-resources/career-resources/education-career-personal-development/redeem-ai-subscription.html',
            },
          ],
        },
        {
          id: 'drivers',
          question: '我开德士或私召车。自动驾驶什么时候来？',
          questionEn: 'I drive a taxi or a private-hire car. When do driverless cars arrive?',
          answer:
            '2026 年 10 月 7 日，交通部长说：榜鹅现在有 15 辆自动驾驶车；Waymo 在 2027 年开始测试，目标是 2028 年开始商业服务。到 2028 年底可能有几百辆，而活跃的德士和私召车司机有 72,000 人。政府不限制自动驾驶车的数量。政府设了两项职业转换计划，雇主可获最多 90% 的薪金补贴，首批约 350 个名额。陆交局在 2026 年 12 月 4 日发布第一份自动驾驶车辆报告：获批运行的有 30 辆，24 辆载客，6 辆用于物流和公用事业；2026 年 1 月到 9 月自动驾驶约 189,300 公里。报告记录了第三季 3 宗事件，第四季到 12 月 3 日 4 宗事件，没有造成伤亡的事故。下一份报告在 2027 年 2 月前发布。',
          answerEn:
            'On 7 October 2026 the Transport Minister said 15 autonomous vehicles operate in Punggol, and Waymo starts tests in 2027 with a target of commercial service in 2028. By the end of 2028 there may be several hundred such vehicles, against 72,000 active taxi and private-hire drivers. The Government sets no cap on the number. Two Career Conversion Programmes give employers up to 90% salary support, with about 350 places at the start. LTA published its first Autonomous Vehicle Pulse Report on 4 December 2026: 30 vehicles are approved for operations, 24 for passenger service and 6 for logistics and utility work; they drove about 189,300 km autonomously from January to September 2026. The report records three incidents in the third quarter and four in the fourth quarter up to 3 December, and no accident with injuries or deaths. The next report comes by February 2027.',
          records: ['debate:written-answer-na-25284', 'debate:written-answer-na-24991'],
          sources: [
            {
              label: '陆交局：自动驾驶车辆报告（2026 年 12 月 4 日）',
              labelEn: 'LTA: Autonomous Vehicle Pulse Report (4 December 2026)',
              url: 'https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/12/news-releases/launch-of-autonomous-vehicle-pulse-report-to--track-deployment-a.html',
            },
          ],
        },
      ],
    },
    {
      id: 'children',
      title: '孩子与学校',
      titleEn: 'Children and school',
      questions: [
        {
          id: 'schools',
          question: '学校怎样让我的孩子用 AI？',
          questionEn: 'How do schools use AI with my child?',
          answer:
            '教育部长在 2026 年 5 月 6 日说明：小一到小三只学 AI 常识，功课不要求直接使用 AI。小四起，学生可以在老师监督下使用专门的教育 AI 工具。学生数据经过匿名处理，不用来训练外部模型。全国考试和校内考试通常有人监考，不准用 AI。科技研究局的长期追踪研究从 2027 年开始收集数据，观察 AI 对学习和身心的影响。',
          answerEn:
            'The Education Minister explained on 6 May 2026: Primary 1 to 3 pupils learn about AI only, and no work requires direct AI use. From Primary 4 pupils may use purpose-built educational AI tools under teacher supervision. Pupil data is anonymised and is not used to train external models. National and school examinations are usually proctored, with no AI. A long-term A*STAR study collects data from 2027 on how AI use affects learning and well-being.',
          records: ['debate:oral-answer-4129', 'debate:written-answer-25141', 'debate:written-answer-23450'],
        },
        {
          id: 'chatbots-teens',
          question: '孩子向 AI 聊天机器人倾诉心事，政府怎么看？',
          questionEn: 'My teenager talks to an AI chatbot about feelings. What is the official view?',
          answer:
            '2026 年 2 月 27 日，卫生部说：生成式 AI 聊天机器人不能代替合格的心理健康服务，因为它可能给出错误或不当的回应。政府不追踪青少年使用这类机器人的情况，也没有禁止。2026 年 8 月 4 日，社会及家庭发展部说没有专门统计与 AI 有关的自伤个案。官方的求助渠道是全国心理热线 1771 和 mindline.sg。',
          answerEn:
            'On 27 February 2026 MOH said generative AI chatbots cannot replace qualified mental health providers, because they can give wrong or unsuitable replies. The Government does not track teenage use of these chatbots, and it set no ban. On 4 August 2026 MSF said it keeps no separate count of self-harm cases related to AI. The official help channels are the national mindline 1771 and mindline.sg.',
          records: ['debate:oral-answer-4051', 'debate:written-answer-na-24051'],
          sources: [
            {
              label: 'mindline.sg：心理健康资源',
              labelEn: 'mindline.sg: mental health help',
              url: 'https://www.mindline.sg/',
            },
          ],
        },
      ],
    },
    {
      id: 'scams',
      title: '诈骗与深度伪造',
      titleEn: 'Scams and deepfakes',
      questions: [
        {
          id: 'fake-officials',
          question: '怎样分辨真的政府来电和深度伪造的诈骗？',
          questionEn: 'How do I tell a real government call from a deepfake scam?',
          answer:
            '内政部长在 2026 年 8 月 5 日说：政府人员不会在电话里要你转账、要你的银行登录资料，也不会要你从非官方应用商店安装应用。有疑问可以拨 ScamShield 热线 1799。2026 年 11 月 2 日起，警方打出的电话统一显示 6000 0999，其他政府机构会陆续跟进。银行对高风险交易延迟 12 小时或更久。2026 年上半年，冒充政府人员的诈骗有 1,363 宗，去年同期是 1,772 宗；损失下降 31.7%，从 1.329 亿新元降到 9,080 万新元。',
          answerEn:
            'The Home Affairs Minister said on 5 August 2026 that officials never ask you by phone to transfer money, to give bank login details, or to install an app from an unofficial store. In doubt, call the ScamShield Helpline at 1799. From 2 November 2026, outgoing Police calls show the caller ID 6000 0999; other agencies follow later. Banks delay higher-risk transactions by 12 hours or more. In the first half of 2026 there were 1,363 cases of government official impersonation scams, against 1,772 a year earlier; losses fell 31.7%, from S$132.9 million to S$90.8 million.',
          records: ['debate:written-answer-na-24281', 'debate:oral-answer-4194', 'law:online-criminal-harms-act-ocha'],
          sources: [
            {
              label: 'ScamShield：警方统一来电号码 6000 0999',
              labelEn: 'ScamShield: the Police single caller ID 6000 0999',
              url: 'https://www.scamshield.gov.sg/scid/',
            },
            {
              label: 'ScamShield：查证与举报',
              labelEn: 'ScamShield: check and report',
              url: 'https://www.scamshield.gov.sg/',
            },
            {
              label: '警察部队：2026 年年中诈骗与网络犯罪简报（PDF）',
              labelEn: 'Police: Mid-Year Scam and Cybercrime Brief 2026 (PDF)',
              url: 'https://isomer-user-content.by.gov.sg/537/a4a04eb7-0d38-4cd0-86da-cea81f214ff2/Mid-Year%20Scam%20and%20Cybercrime%20Brief%202026.pdf',
            },
          ],
        },
        {
          id: 'fake-images',
          question: '有人用 AI 伪造了我或孩子的私密影像，怎么办？',
          questionEn: 'Someone made a fake intimate image of me or my child with AI. What can I do?',
          answer:
            '可以报警，也可以向网络安全委员会投诉。2026 年 8 月 17 日起，刑法涵盖 AI 生成的私密影像：未经同意制作或传播都是罪行。网络安全委员会从 2026 年 6 月 29 日起运作，可以指示平台让新加坡用户无法访问有关内容，包括平台上的相同副本。这项指示只管新加坡用户的访问。警方在 2026 年 5 月 6 日说，没有单独统计涉及 AI 伪造影像的案件。',
          answerEn:
            'You can report to the Police, and you can complain to the Online Safety Commission. From 17 August 2026 the criminal law covers AI-generated intimate images: it is a crime to produce or distribute one without consent. The Online Safety Commission started on 29 June 2026. It can direct a platform to disable access by Singapore users to the content, including identical copies on that platform. The direction covers access from Singapore only. On 6 May 2026 the Police said they keep no separate count of cases with AI-generated images.',
          records: [
            'debate:oral-answer-4128',
            'debate:written-answer-23654',
            'law:criminal-law-miscellaneous-amendments-act-2025',
            'law:online-safety-relief-and-accountability-act-2025',
          ],
          sources: [
            { label: '网络安全委员会（OSC）', labelEn: 'Online Safety Commission', url: 'https://www.osc.gov.sg/' },
          ],
        },
      ],
    },
    {
      id: 'government',
      title: '政府用 AI 与我的数据',
      titleEn: 'Government AI and my data',
      questions: [
        {
          id: 'human-check',
          question: '政府用 AI 作出与我有关的决定时，有人复核吗？',
          questionEn: 'When the Government uses AI in a decision about me, does a person check it?',
          answer:
            '记录里有三个例子。巴士专用道违规：试验中 AI 正确识别 415 宗，约九成，另有 257 宗误报；每一宗都由人员复核后才执法，申诉也由人员处理（2026 年 10 月 6 日）。陆交局在 2026 年 8 月说，这套系统从 2026 年第四季起逐步部署，2030 年前扩展到所有巴士路线。儿童保护的 SAFER 单位：现在的风险算法没有使用 AI（2026 年 10 月 7 日）。公立医疗机构的 AI 病历记录：医护人员必须先看过 AI 写的内容，才能放进病历（2026 年 8 月 4 日）。另有一项提案方向相反：内政部 2026 年 7 月 7 日提交的《道路交通（杂项修正）法案》，让自动系统判定指定的交通违规并自动发出通知书，车主申诉时才由交警人工复核。',
          answerEn:
            'The record holds three examples. Bus lane offences: in the trial the AI system detected 415 cases correctly, about 90%, with 257 false positives; an officer reviews each case before enforcement, and officers assess appeals (6 October 2026). LTA said in August 2026 that it deploys the system in stages from the fourth quarter of 2026, and on all bus routes by 2030. The SAFER unit for child protection: the current risk algorithm uses no AI (7 October 2026). AI clinical notes in public healthcare: the professional must read the AI notes before they enter the record (4 August 2026). One proposal goes the other way: the Road Traffic (Miscellaneous Amendments) Bill, which MHA introduced on 7 July 2026, lets an automated system decide that a prescribed traffic offence occurred and issue the notice automatically; the Traffic Police review a case manually when the owner appeals.',
          records: ['debate:written-answer-25086', 'debate:written-answer-25134', 'debate:written-answer-na-23974'],
          sources: [
            {
              label: '陆交局：巴士摄像头 AI 系统的部署时间（2026 年 8 月）',
              labelEn: 'LTA: deployment schedule for the AI system on bus cameras (August 2026)',
              url: 'https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/8/news-releases/recognising-excellence-in-public-transport-safety-and-security--.html',
            },
            {
              label: '内政部：《道路交通（杂项修正）法案》（2026 年 7 月 7 日）',
              labelEn: 'MHA: Road Traffic (Miscellaneous Amendments) Bill (7 July 2026)',
              url: 'https://www.mha.gov.sg/media-room/newsroom/road-traffic-miscellaneous-amendments-bill-2026/',
            },
          ],
          more: [
            {
              label: '政府在哪里用 AI',
              labelEn: 'Where the Government uses AI',
              href: '/government-ai/',
            },
          ],
        },
        {
          id: 'health-data',
          question: '我的医疗数据会用来训练 AI 吗？',
          questionEn: 'Is my health data used to train AI?',
          answer:
            '会，但先去除身份信息。卫生部长在 2026 年 8 月 5 日说明：国家医疗 AI 模型 SIMFONI 使用 TRUST 平台上去除身份信息的本地病人数据，部署前由独立的安全评估单位测试。议员问是否逐一征求病人同意，部长说这样做行不通。对外部的 AI 模型供应商，公立医疗机构要求有法律约束力的承诺：不留存输入和输出数据。',
          answerEn:
            'Yes, after the removal of identity data. The Health Minister explained on 5 August 2026 that the national medical AI model SIMFONI uses de-identified local patient data on the TRUST platform, and an independent safety unit tests it before deployment. An MP asked for explicit consent from each patient; the Minister called that a non-starter. For outside AI model providers, public healthcare institutions require a legally binding commitment to retain no input or output data.',
          records: ['debate:oral-answer-4166', 'debate:written-answer-23875'],
        },
        {
          id: 'singpass-face',
          question: '我没法使用 Singpass 人脸验证，怎么办？',
          questionEn: 'I cannot use Singpass face verification. What are my options?',
          answer:
            '有替代方法。2026 年 2 月 12 日，政府在国会确认：因病或残障无法使用人脸识别的人，可以用一次性密码或硬件令牌。金融管理局要求银行至少提供一种不经 Singpass 的验证方法。政府承认，这些方法的说明做得不够好。',
          answerEn:
            'Other methods exist. On 12 February 2026 the Government confirmed that a person who cannot use face recognition for a medical reason or a disability can use a one-time password or a hardware token. MAS requires banks to offer at least one method that does not use Singpass. The Government admitted that it must explain these methods better.',
          records: ['debate:oral-answer-4017'],
        },
        {
          id: 'company-data',
          question: '公司能用我的个人数据训练 AI 吗？',
          questionEn: 'Can a company use my personal data to train AI?',
          answer:
            '公司必须遵守《个人数据保护法》。个人数据保护委员会 2026 年 7 月 20 日的指南说：征求同意时，要明白写出数据会用来训练生成式 AI，不能藏在笼统的说明里。公司从你的数据推导出的资料，例如行为画像，也算个人数据（2026 年 5 月 5 日）。你可以向个人数据保护委员会投诉。',
          answerEn:
            'A company must follow the Personal Data Protection Act. PDPC guidelines of 20 July 2026 say a consent notice must state plainly that the data trains a generative AI model, and must not hide this in broad wording. Data that a company derives from your data, such as a behaviour profile, is also personal data (5 May 2026). You can report a concern to PDPC.',
          records: [
            'policy:pdpc-advisory-guidelines-personal-data-in-generative-ai-2026',
            'debate:written-answer-23162',
            'policy:personal-data-protection-act-pdpa',
          ],
          sources: [
            {
              label: 'PDPC：举报数据保护问题',
              labelEn: 'PDPC: report a data protection concern',
              url: 'https://www.pdpc.gov.sg/individuals/e-services/report-a-data-protection-concern',
            },
          ],
        },
      ],
    },
  ],
  official: [
    {
      label: 'ScamShield：查证与举报诈骗（热线 1799）',
      labelEn: 'ScamShield: check and report scams (helpline 1799)',
      url: 'https://www.scamshield.gov.sg/',
    },
    {
      label: '网络安全委员会（OSC）：投诉网络伤害',
      labelEn: 'Online Safety Commission: report online harm',
      url: 'https://www.osc.gov.sg/',
    },
    {
      label: 'PDPC：举报数据保护问题',
      labelEn: 'PDPC: report a data protection concern',
      url: 'https://www.pdpc.gov.sg/individuals/e-services/report-a-data-protection-concern',
    },
    {
      label: 'mindline.sg：心理健康资源（热线 1771）',
      labelEn: 'mindline.sg: mental health help (call 1771)',
      url: 'https://www.mindline.sg/',
    },
    {
      label: 'MySkillsFuture：课程与补助',
      labelEn: 'MySkillsFuture: courses and credit',
      url: 'https://www.myskillsfuture.gov.sg/',
    },
    {
      label: '职业转换计划（CCP）',
      labelEn: 'Career Conversion Programmes',
      url: 'https://www.swda.gov.sg/home/individuals/attachment-placement-programmes/career-conversion-programmes-for-individuals',
    },
  ],
};

export const guides: Guide[] = [founders, residents];
