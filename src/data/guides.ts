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
  reviewedAt: '2026-12-19',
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
            '《2021 年版权法》第 244 条允许“计算数据分析”，模型训练属于这一类。条件是你合法取得这些内容。这一条从 2021 年 11 月起生效。它只管分析这一步。模型输出的内容是否侵权，是另一个问题。',
          answerEn:
            'Section 244 of the Copyright Act 2021 allows computational data analysis, which includes model training. The condition is lawful access to the material. The section has been in force since November 2021. It covers the analysis step only. Whether a model output infringes a work is a separate question.',
          records: ['policy:copyright-act-2021-section-244-computational-data-analysis-exception'],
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
            '没有专门的法律。IMDA 在 2026 年 1 月发布《智能体 AI 治理框架》，5 月更新，属于自愿性质。网络安全局在 2026 年 6 月 17 日补充了保护智能体 AI 的指引。2026 年 10 月 7 日，政府在国会说：现有的网络安全、数据保护和关键信息基础设施规则，已经适用于智能体系统。11 月 4 日，部长说 IMDA 和网络安全局正在研究怎样加强严重 AI 事故的报告。',
          answerEn:
            'No law is specific to agents. IMDA published the Model AI Governance Framework for Agentic AI in January 2026 and updated it in May; it is voluntary. CSA added guidance on securing agentic AI on 17 June 2026. On 7 October 2026 the Government said existing cybersecurity, data protection and critical-infrastructure rules already apply to agentic systems. On 4 November the Minister said IMDA and CSA study how to strengthen reporting of serious AI incidents.',
          records: [
            'policy:model-ai-governance-framework-for-agentic-ai',
            'policy:securing-agentic-ai-addendum',
            'debate:oral-answer-4231',
            'debate:written-answer-na-25771',
          ],
        },
        {
          id: 'whats-next',
          question: '接下来有哪些规则会变？',
          questionEn: 'Which rule changes are coming?',
          answer:
            '国会在 2026 年 10 月 7 日通过《2026 年数字基础设施法》。它给大型云服务商和数据中心运营者发牌照，生效日期还没有公布。交通部长预计在 2027 年下半年向国会提交自动驾驶车辆法案。本站的法律页列出正在追踪的每一项法案和公众咨询，并标明所处阶段。',
          answerEn:
            'Parliament passed the Digital Infrastructure Act 2026 on 7 October 2026. It licenses large cloud providers and data centre operators; the start date is not yet set. The Transport Minister expects to table a Bill on autonomous vehicles in the second half of 2027. The legal page of this site lists each Bill and public consultation that the site tracks, with its stage.',
          records: [
            'law:digital-infrastructure-act-2026',
            'policy:digital-infrastructure-bill-consultation-2026',
            'debate:written-answer-na-24991',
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
            '2026 年 10 月 6 日，部长说：本地企业靠本地和海外的数据中心容量满足需求，业界反馈供应充足。政府没有给出到 2030 年的预测。本地新增容量有限：路线图的基线是 300 兆瓦；2026 年 8 月 21 日，四家运营商各获得暂定的 50 兆瓦。企业算力计划（ECI）预留最多 1.5 亿新元，让符合条件的企业与大型云服务商和顾问合作。',
          answerEn:
            'On 6 October 2026 the Minister said local firms meet their needs with local and overseas data centre capacity, and industry reports enough supply. The Government gave no forecast to 2030. New local capacity is limited: the roadmap baseline is 300 MW, and four operators received a provisional 50 MW each on 21 August 2026. The Enterprise Compute Initiative sets aside up to S$150 million and pairs eligible firms with major cloud providers and consultants.',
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
          ],
        },
        {
          id: 'export-controls',
          question: '美国的芯片出口管制，对在新加坡的公司有什么影响？',
          questionEn: 'How do United States chip export controls affect a company here?',
          answer:
            '2025 年 2 月 18 日，政府在国会表明：新加坡不让企业借道本地规避别国的出口管制，对违法行为会执法。2026 年 10 月 6 日，部长说政府正在关注更严的芯片管制和远程使用海外算力的限制，并与企业沟通影响。政府没有宣布新措施。新加坡关税局依照本国法律管制战略物品。',
          answerEn:
            'On 18 February 2025 the Government said Singapore does not let firms use it to bypass the export controls of other countries, and it acts against violations. On 6 October 2026 the Minister said the Government monitors tighter chip controls and limits on remote access to overseas compute, and speaks with firms about the effect. It announced no new measure. Singapore Customs controls strategic goods under Singapore law.',
          records: ['debate:oral-answer-3785', 'debate:written-answer-18677', 'debate:written-answer-25057'],
          sources: [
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
            '本站的记录没有覆盖工作准证的细则。以下内容来自官方页面，核对日期是 2026 年 12 月 19 日。就业准证（EP）：月薪至少 5,600 新元，2027 年 1 月 1 日起的新申请是 6,000 新元；金融业和年长的申请人门槛更高，还要通过 COMPASS 计分。创业准证（EntrePass）：给有风投支持或拥有创新技术的公司创始人，本人至少持股 30%。Tech.Pass 从 2027 年 1 月 28 日起停止接受申请，由 ONE Pass 的“AI 与科技”类别取代：过去 12 个月月薪至少 30,000 新元，并有 5 年科技公司创始人、高管或技术岗位的经验。',
          answerEn:
            'The records on this site do not cover work pass rules. These facts come from the official pages, checked on 19 December 2026. Employment Pass: a salary of at least S$5,600 a month, or S$6,000 for new applications from 1 January 2027; the bar is higher with age and in financial services, and the COMPASS points test applies. EntrePass: for the founder of a venture-backed or innovative company, with at least 30% of the shares. Tech.Pass accepts no application from 28 January 2027. The ONE Pass (AI and Tech) track replaces it: S$30,000 a month for the last 12 months, and five years as a tech founder, C-suite leader or technical expert.',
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
          ],
        },
        {
          id: 'funding',
          question: '政府有哪些计划资助企业采用 AI？',
          questionEn: 'Which government schemes pay for AI adoption?',
          answer:
            '2026 年 9 月 9 日，政府在国会列出：专门针对 AI 的有企业算力计划（ECI）和 Champions of AI；通用的有生产力解决方案津贴（PSG）、企业发展津贴（EDG）和企业劳动力转型配套。政府说这些计划开放给所有行业的本地企业。政府没有给出发放金额，理由是 AI 专项计划在 2025 或 2026 年才启动。2026 年预算案把企业创新计划的 400% 税务扣除扩大到 AI 支出。每个计划有自己的条件，例如 PSG 的部分方案要求至少 30% 本地股权。',
          answerEn:
            'On 9 September 2026 the Government listed them. The AI-specific schemes are the Enterprise Compute Initiative and Champions of AI. The general schemes are the Productivity Solutions Grant, the Enterprise Development Grant and the Enterprise Workforce Transformation Package. It said they are open to Singapore-based firms in all sectors. It gave no payout figures, because the AI schemes started in 2025 or 2026. Budget 2026 extended the 400% tax deduction of the Enterprise Innovation Scheme to AI spending. Each scheme has its own conditions: some PSG solutions need at least 30% local shareholding.',
          records: ['debate:written-answer-24638', 'policy:budget-2026-national-ai-acceleration'],
          sources: [
            {
              label: 'GoBusiness：生产力解决方案津贴（PSG）',
              labelEn: 'GoBusiness: Productivity Solutions Grant',
              url: 'https://grants.gobusiness.gov.sg/support/productivity-solutions-grant',
            },
            {
              label: '企发局：企业发展津贴（EDG）',
              labelEn: 'Enterprise Singapore: Enterprise Development Grant',
              url: 'https://www.enterprisesg.gov.sg/financial-support/enterprise-development-grant',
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
            '金融：金融管理局（MAS）在 2025 年 11 月就《AI 风险管理指南》征求意见。指南对董事会监督、风险框架和全生命周期控制提出期望，覆盖金融机构的所有 AI 用途，包括智能体。医疗：2026 年 8 月 4 日，卫生部长说，处理病人数据的 AI 工具受《医疗服务法》和《个人数据保护法》约束，云端和本地部署都一样。公立医疗机构还要求模型供应商作出有法律约束力的承诺：不留存任何输入和输出数据。',
          answerEn:
            'Finance: MAS consulted in November 2025 on Guidelines on AI Risk Management. They set expectations for board oversight, risk frameworks and life-cycle controls, and they cover all AI use by financial institutions, agents included. Healthcare: on 4 August 2026 the Health Minister said the Healthcare Services Act and the PDPA apply to AI tools that process patient data, in the cloud or on-premise. Public healthcare institutions also require model providers to give a legally binding commitment to retain no input or output data.',
          records: ['debate:written-answer-na-24270', 'debate:written-answer-23875', 'debate:written-answer-na-23974'],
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
      label: 'GoBusiness：生产力解决方案津贴（PSG）',
      labelEn: 'GoBusiness: Productivity Solutions Grant',
      url: 'https://grants.gobusiness.gov.sg/support/productivity-solutions-grant',
    },
    {
      label: '企发局：企业发展津贴（EDG）',
      labelEn: 'Enterprise Singapore: Enterprise Development Grant',
      url: 'https://www.enterprisesg.gov.sg/financial-support/enterprise-development-grant',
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
  reviewedAt: '2026-12-19',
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
            '按人力部 2026 年 8 月 5 日的数字，没有。职位空缺总数从 2025 年 12 月的 77,700 个降到 2026 年 3 月的 73,300 个，下降主要来自非专业职位。同一时期，入门级专业职位空缺从 32,500 个略升到 32,800 个。这组数字只到 2026 年 3 月。本站的 AI 招聘指数每月更新。',
          answerEn:
            'Not in the MOM numbers of 5 August 2026. Total vacancies fell from 77,700 in December 2025 to 73,300 in March 2026, and the fall came mainly from non-PMET jobs. In the same period entry-level PMET vacancies rose a little, from 32,500 to 32,800. These numbers end in March 2026. The AI Jobs Index of this site is updated each month.',
          records: ['debate:written-answer-na-24176'],
          more: [{ label: 'AI 招聘指数', labelEn: 'AI Jobs Index', href: '/data/#jobs' }],
        },
        {
          id: 'retraining',
          question: '想学 AI 或转行，有什么帮助？效果怎样？',
          questionEn: 'What help is there to learn AI or change career, and does it work?',
          answer:
            '2025 年约有 105,000 人参加了技能创前程资助的 AI 课程。2026 年 9 月 16 日起，政府提供 6 个月的免费高级 AI 工具订阅，目标是三年覆盖约 20 万人。效果方面有两个数字：ICT 类转业课程的 8,000 名结业学员中，44% 在 6 个月内找到新工作；51 岁以上的职业转换计划参加者，近九成在 24 个月后仍然在职。政府不追踪结业后的工资变化。',
          answerEn:
            'About 105,000 people took SkillsFuture-supported AI courses in 2025. From 16 September 2026 the Government offers a free six-month premium AI tool subscription, with a target of about 200,000 people in three years. Two numbers show results: of 8,000 learners who completed ICT career transition courses, 44% found a new job within six months; of Career Conversion Programme participants aged 51 and above, close to nine in ten were still employed 24 months later. The Government does not track wage change after a course.',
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
          ],
        },
        {
          id: 'drivers',
          question: '我开德士或私召车。自动驾驶什么时候来？',
          questionEn: 'I drive a taxi or a private-hire car. When do driverless cars arrive?',
          answer:
            '2026 年 10 月 7 日，交通部长说：榜鹅现在有 15 辆自动驾驶车；Waymo 在 2027 年开始测试，目标是 2028 年开始商业服务。到 2028 年底可能有几百辆，而活跃的德士和私召车司机有 72,000 人。政府不限制自动驾驶车的数量。政府设了两项职业转换计划，雇主可获最多 90% 的薪金补贴，首批约 350 个名额。',
          answerEn:
            'On 7 October 2026 the Transport Minister said 15 autonomous vehicles operate in Punggol, and Waymo starts tests in 2027 with a target of commercial service in 2028. By the end of 2028 there may be several hundred such vehicles, against 72,000 active taxi and private-hire drivers. The Government sets no cap on the number. Two Career Conversion Programmes give employers up to 90% salary support, with about 350 places at the start.',
          records: ['debate:written-answer-na-25284', 'debate:written-answer-na-24991'],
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
            '内政部长在 2026 年 8 月 5 日说：政府人员不会在电话里要你转账、要你的银行登录资料，也不会要你从非官方应用商店安装应用。有疑问可以拨 ScamShield 热线 1799。2026 年 11 月 2 日起，警方打出的电话统一显示 6000 0999，其他政府机构会陆续跟进。银行对高风险交易延迟 12 小时或更久。2026 年上半年，冒充类诈骗的损失下降 30%，案件下降 10%。',
          answerEn:
            'The Home Affairs Minister said on 5 August 2026 that officials never ask you by phone to transfer money, to give bank login details, or to install an app from an unofficial store. In doubt, call the ScamShield Helpline at 1799. From 2 November 2026, outgoing Police calls show the caller ID 6000 0999; other agencies follow later. Banks delay higher-risk transactions by 12 hours or more. In the first half of 2026, losses from impersonation scams fell 30% and cases fell 10%.',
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
            '记录里有三个例子。巴士专用道违规：试验中 AI 正确识别 415 宗，约九成，另有 257 宗误报；每一宗都由人员复核后才执法，申诉也由人员处理（2026 年 10 月 6 日）。儿童保护的 SAFER 单位：现在的风险算法没有使用 AI（2026 年 10 月 7 日）。公立医疗机构的 AI 病历记录：医护人员必须先看过 AI 写的内容，才能放进病历（2026 年 8 月 4 日）。',
          answerEn:
            'The record holds three examples. Bus lane offences: in the trial the AI system detected 415 cases correctly, about 90%, with 257 false positives; an officer reviews each case before enforcement, and officers assess appeals (6 October 2026). The SAFER unit for child protection: the current risk algorithm uses no AI (7 October 2026). AI clinical notes in public healthcare: the professional must read the AI notes before they enter the record (4 August 2026).',
          records: ['debate:written-answer-25086', 'debate:written-answer-25134', 'debate:written-answer-na-23974'],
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
