// src/data/gov-ai-uses.ts
// ────────────────────────────────────────────────────────────────────────
// Where the Government uses AI, as stated in Parliament. One row per use.
//
// This is not an official register. Singapore publishes none. Each row
// holds only what a Minister said in a parliamentary answer that this site
// records. A use that no MP asked about is not here.
//
// Rules for this file:
//   - `status` and every sentence come from the cited answer. Do not infer.
//   - `oversight` states what the answer said about human review. When the
//     answer said nothing, write that it said nothing.
//   - `records` holds record keys (see src/utils/record.ts). The build
//     fails on a key that does not resolve.
//   - `asOf` is the date of the newest cited answer.

export type GovAiStatus = 'in-use' | 'trial' | 'in-development' | 'not-used' | 'no-ai';

export interface GovAiUse {
  id: string;
  /** What the system does, in a few words. */
  name: string;
  nameEn: string;
  agency: string;
  agencyEn: string;
  status: GovAiStatus;
  /** One or two sentences: what the Government said the system does, with numbers when given. */
  what: string;
  whatEn: string;
  /** What the Government said about human review and safeguards. */
  oversight: string;
  oversightEn: string;
  /** What was asked and not answered. */
  notDisclosed?: string;
  notDisclosedEn?: string;
  /** YYYY-MM-DD: the date of the newest cited answer. */
  asOf: string;
  records: string[];
}

export const govAiUses: GovAiUse[] = [
  {
    id: 'bus-lane-enforcement',
    name: '识别占用巴士专用道',
    nameEn: 'Detection of bus lane offences',
    agency: '陆路交通管理局（LTA）',
    agencyEn: 'Land Transport Authority (LTA)',
    status: 'trial',
    what: '系统分析巴士摄像头的画面。试验为期三个月，分析了 800 多小时画面：450 多宗违规中正确识别 415 宗，约九成；另有 257 宗误报。',
    whatEn:
      'The system analyses bus camera footage. In a three-month trial it analysed more than 800 hours: it detected 415 of more than 450 offences correctly, about 90%, with 257 false positives.',
    oversight: '每一宗 AI 识别的违规都由人员复核后才执法，申诉由人员处理。陆交局说目标是逐步减少人工复核。',
    oversightEn:
      'An officer reviews each AI detection before enforcement, and officers assess appeals. LTA said it aims to reduce human oversight over time.',
    asOf: '2026-10-06',
    records: ['debate:written-answer-25086'],
  },
  {
    id: 'traffic-violation-cameras',
    name: '交通违规执法摄像头',
    nameEn: 'Traffic violation enforcement cameras',
    agency: '交通警察',
    agencyEn: 'Traffic Police',
    status: 'in-use',
    what: '2026 年 3 月起启用 9 个摄像头，用视频分析和车牌识别检测闯红灯、违规掉头和越过双白线。交警说会继续研究用 AI 识别危险驾驶。',
    whatEn:
      'Nine cameras have operated since March 2026. They use video analytics and number plate recognition to detect red-light running, illegal U-turns and crossing of double white lines. The Traffic Police said it continues to study AI that identifies dangerous driving.',
    oversight: '答复没有说明是否由人员复核。',
    oversightEn: 'The answer did not say whether an officer reviews each detection.',
    notDisclosed: '识别危险驾驶的具体计划和时间表。',
    notDisclosedEn: 'A plan or a timeline for the detection of dangerous driving.',
    asOf: '2026-08-04',
    records: ['debate:written-answer-na-24088'],
  },
  {
    id: 'traffic-management',
    name: '交通灯调度与事故检测',
    nameEn: 'Traffic light control and incident detection',
    agency: '陆路交通管理局（LTA）',
    agencyEn: 'Land Transport Authority (LTA)',
    status: 'trial',
    what: '陆交局正在试点一套智能交通灯控制系统，试验用 ERP 2.0 的数据动态调整交通灯。另外用 AI 视频分析加强事故检测，未来几年逐步推出。',
    whatEn:
      'LTA pilots a smart traffic light control system and experiments with ERP 2.0 data to adjust the signals dynamically. It also adds AI video analytics to detect traffic incidents, with a progressive rollout in the coming years.',
    oversight: '答复没有提到人工复核。',
    oversightEn: 'The answer did not mention human review.',
    notDisclosed: '试点范围、时间表和减少拥堵的量化目标。',
    notDisclosedEn: 'The scope of the pilot, the timeline and a target for congestion.',
    asOf: '2026-08-04',
    records: ['debate:written-answer-23925'],
  },
  {
    id: 'safer-child-protection',
    name: '儿童保护个案的风险筛查（SAFER）',
    nameEn: 'Risk screening of child protection cases (SAFER)',
    agency: '社会及家庭发展部（MSF）',
    agencyEn: 'Ministry of Social and Family Development (MSF)',
    status: 'no-ai',
    what: 'SAFER 单位汇集各机构的数据，找出有儿童安全疑虑的个案。部长说，现在的风险算法没有使用 AI。',
    whatEn:
      'The SAFER unit combines data from several agencies to identify cases with child safety concerns. The Minister said the current risk algorithm uses no AI.',
    oversight: '个案由儿童保护人员评估和跟进。部长说，将来如果扩大使用数据分析或 AI，仍然会有严格的保障和人工监督。',
    oversightEn:
      'Child protection practitioners assess and follow each case. The Minister said a future expansion of data analytics or AI stays subject to rigorous safeguards and human oversight.',
    asOf: '2026-10-07',
    records: ['debate:written-answer-25134'],
  },
  {
    id: 'clinical-notes',
    name: 'AI 辅助病历记录',
    nameEn: 'AI-assisted clinical notes',
    agency: '卫生部（MOH）、公立医疗机构',
    agencyEn: 'Ministry of Health (MOH), public healthcare institutions',
    status: 'in-use',
    what: '公立医疗机构使用 AI 工具起草病历记录。卫生部说，这类工具不诊断、不治疗，所以不算《保健产品法》下的医疗器械。',
    whatEn:
      'Public healthcare institutions use AI tools to draft clinical notes. MOH said these tools do not diagnose or treat, so they are not medical devices under the Health Products Act.',
    oversight: '医护人员必须先看过 AI 生成的记录，才能放进病历。',
    oversightEn: 'The healthcare professional must read the AI notes before they enter the clinical record.',
    notDisclosed: '哪些机构已经部署。',
    notDisclosedEn: 'The institutions that have deployed the tools.',
    asOf: '2026-08-04',
    records: ['debate:written-answer-na-23974', 'debate:written-answer-23875'],
  },
  {
    id: 'simfoni',
    name: '国家医疗 AI 模型（SIMFONI）',
    nameEn: 'National medical AI model (SIMFONI)',
    agency: '卫生部（MOH）',
    agencyEn: 'Ministry of Health (MOH)',
    status: 'in-development',
    what: '模型为慢性病管理提供临床决策支持，先在公立医院的少数专科使用。它用 TRUST 平台上去除身份信息的本地病人数据，调整国际上已有的模型。',
    whatEn:
      'The model gives clinical decision support for chronic conditions, first in a few specialties of the public sector. It adapts existing international models with de-identified local patient data on the TRUST platform.',
    oversight:
      '部署前由独立的安全评估单位测试。AI 按临床规程使用，判断仍由医生作出。议员问是否逐一征求病人同意，部长说这样做行不通。',
    oversightEn:
      'An independent safety and evaluation unit tests the model before deployment. AI works under clinical protocols, and the clinician makes the judgement. An MP asked for consent from each patient; the Minister called that a non-starter.',
    asOf: '2026-08-05',
    records: ['debate:oral-answer-4166'],
  },
  {
    id: 'singpass-face',
    name: 'Singpass 人脸验证',
    nameEn: 'Singpass face verification',
    agency: '政府科技局（GovTech）',
    agencyEn: 'Government Technology Agency (GovTech)',
    status: 'in-use',
    what: '人脸验证是 Singpass 的默认验证方式，银行设置数字令牌时也使用。',
    whatEn:
      'Face verification is the default Singpass method. Banks also use it when a customer sets up a digital token.',
    oversight:
      '因病或残障无法使用的人，可以用一次性密码或硬件令牌。金融管理局要求银行至少提供一种不经 Singpass 的方法。政府承认这些方法的说明做得不够好。',
    oversightEn:
      'A person who cannot use it for a medical reason or a disability can use a one-time password or a hardware token. MAS requires banks to offer at least one method without Singpass. The Government admitted that it must explain these methods better.',
    asOf: '2026-02-12',
    records: ['debate:oral-answer-4017', 'debate:written-answer-16024'],
  },
  {
    id: 'indepth-deepfake-detector',
    name: '深度伪造检测平台（INDEPTH）',
    nameEn: 'Deepfake detection platform (INDEPTH)',
    agency: '数码发展及新闻部（MDDI）',
    agencyEn: 'Ministry of Digital Development and Information (MDDI)',
    status: 'in-use',
    what: 'INDEPTH 只给政府机构使用，不打算向公众开放。',
    whatEn: 'INDEPTH serves government agencies only. No public release is planned.',
    oversight: '答复没有提到人工复核。',
    oversightEn: 'The answer did not mention human review.',
    notDisclosed: '准确率指标和责任安排。部长说，公开检测能力不符合公共利益。',
    notDisclosedEn:
      'The accuracy benchmarks and the liability rules. The Minister said disclosure of the detection capability is not in the public interest.',
    asOf: '2026-05-06',
    records: ['debate:written-answer-23374'],
  },
  {
    id: 'security-predictive-analytics',
    name: '安全机构的预测分析与数据融合软件',
    nameEn: 'Predictive analytics and data-fusion software of security agencies',
    agency: '内政部（MHA）',
    agencyEn: 'Ministry of Home Affairs (MHA)',
    status: 'in-use',
    what: '安全机构使用第三方的预测分析和数据融合软件。内政部说，所有这类软件都按部内的 AI 治理框架评估，包括供应商的底层算法。',
    whatEn:
      'Security agencies use third-party predictive analytics and data-fusion software. MHA said it evaluates all such software against its AI governance framework, including the underlying algorithms of vendors.',
    oversight: '按用途评估风险。部署前后都有独立评估和审计。',
    oversightEn:
      'Risk is assessed for each use case. Independent assessments and audits run before and after deployment.',
    notDisclosed: '使用了哪些软件，审计由谁做，结果是什么。',
    notDisclosedEn: 'The software in use, the auditor and the audit results.',
    asOf: '2026-04-07',
    records: ['debate:written-answer-22734'],
  },
  {
    id: 'sim-anomaly-detection',
    name: '识别可疑的 SIM 卡购买和登记',
    nameEn: 'Detection of suspicious SIM card purchases and registrations',
    agency: '资讯通信媒体发展局（IMDA）、政府科技局、警察部队',
    agencyEn: 'IMDA, GovTech and the Singapore Police Force',
    status: 'in-use',
    what: '三个机构用数据分析找出可疑的购买和登记模式。政务部长确认反诈骗检测用到包括 AI 在内的技术。2025 年警方停用了超过 105,000 条与诈骗有关的手机线路。',
    whatEn:
      'The three agencies use data analytics to find suspicious purchase and registration patterns. The Senior Minister of State confirmed that anti-scam detection uses technology that includes AI. In 2025 the Police disrupted more than 105,000 mobile lines related to scams.',
    oversight: '答复没有提到人工复核。',
    oversightEn: 'The answer did not mention human review.',
    notDisclosed: '是否实时监测，阈值由谁定。理由是行动安全。',
    notDisclosedEn:
      'Whether monitoring is real-time, and who sets the thresholds. The reason given was operational security.',
    asOf: '2026-05-07',
    records: ['debate:oral-answer-4150'],
  },
  {
    id: 'police-statement-translation',
    name: '警方口供的 AI 翻译',
    nameEn: 'AI translation of police statements',
    agency: '内政部（MHA）、警察部队',
    agencyEn: 'Ministry of Home Affairs (MHA), Singapore Police Force',
    status: 'not-used',
    what: '议员建议给英语能力有限的被告一份 AI 翻译的口供作为核对。部长说，现有工具处理不好语码混用和口语，不够准确，所以没有采用。',
    whatEn:
      'An MP proposed an AI translation of the statement as a check for an accused person with limited English. The Minister said existing tools cannot handle code-switching and colloquial speech, so the Police do not use them.',
    oversight: '口供由合格的传译员读回并翻译，签名前可以更正。警方说会继续与技术伙伴开发合用的工具。',
    oversightEn:
      'A qualified interpreter reads the statement back in a language the person understands, and the person can correct it before signature. The Police said they continue work with technology partners on tools that are fit for purpose.',
    asOf: '2026-11-04',
    records: ['debate:written-answer-25597'],
  },
  {
    id: 'school-learning-tools',
    name: '学校的教育 AI 工具',
    nameEn: 'Educational AI tools in schools',
    agency: '教育部（MOE）',
    agencyEn: 'Ministry of Education (MOE)',
    status: 'in-use',
    what: '学生学习平台（SLS）里有写作助手和数学助手。小四起，学生可以在老师监督下使用；小一到小三的功课不要求直接使用 AI。',
    whatEn:
      'The Student Learning Space holds a writing assistant and a mathematics assistant. Pupils may use them from Primary 4 under teacher supervision; no work in Primary 1 to 3 requires direct AI use.',
    oversight:
      '学生数据经过匿名处理，不用来训练外部模型。使用市面上的工具前，要确认输入不含可识别个人的信息。全国考试和校内考试通常不准用 AI。',
    oversightEn:
      'Pupil data is anonymised and is not used to train external models. A commercial tool needs a check that inputs hold no personally identifiable information. National and school examinations usually allow no AI.',
    notDisclosed: '学生使用校外平台的 AI 工具前是否要通知家长或取得同意，书面答复没有另行说明。',
    notDisclosedEn:
      'Whether parents get notice or give consent before pupils use AI tools outside the Student Learning Space: the written answer gave no separate reply.',
    asOf: '2026-10-07',
    records: ['debate:oral-answer-4129', 'debate:written-answer-23450', 'debate:written-answer-25141'],
  },
  {
    id: 'public-officers-genai',
    name: '公务员使用的生成式 AI 工具',
    nameEn: 'Generative AI tools for public officers',
    agency: '数码发展及新闻部（MDDI）',
    agencyEn: 'Ministry of Digital Development and Information (MDDI)',
    status: 'in-use',
    what: '近七成公务员经常使用 AI 工具分析资料、起草文件和处理文书。部长说各机构的使用深度不一。',
    whatEn:
      'Almost 70% of public officers use AI tools regularly to analyse information, prepare drafts and process documents. The Minister said depth and maturity differ across agencies.',
    oversight: '各机构必须设置适当的保障和人工监督，并遵守政府统一的采购、治理和安全要求。',
    oversightEn:
      'Each agency must set appropriate safeguards and human oversight, within government-wide procurement, governance and security requirements.',
    notDisclosed:
      '有多少机构部署了生成式 AI 系统。部长说，单纯数系统的数量没有意义。2025 年，政府没有说明内部工具 Pair 是否依赖海外商业平台。',
    notDisclosedEn:
      'The number of agencies with generative AI systems. The Minister said a simple count is not a meaningful measure. In 2025 the Government did not say whether its internal tool Pair relies on overseas commercial platforms.',
    asOf: '2026-08-04',
    records: ['debate:written-answer-na-24002', 'debate:oral-answer-3822'],
  },
  {
    id: 'civil-service-agents',
    name: '公共服务里的智能体 AI',
    nameEn: 'Agentic AI in the public service',
    agency: '数码发展及新闻部（MDDI）、政府科技局',
    agencyEn: 'Ministry of Digital Development and Information (MDDI), GovTech',
    status: 'trial',
    what: '政府通过政府科技局和其他机构试用智能体 AI。2025 年政府说会谨慎推进，重点是让公务员学会与 AI 一起工作。',
    whatEn:
      'The Government trials agentic AI through GovTech and other agencies. In 2025 it said deployment proceeds with caution, with a focus on training officers to work with AI.',
    oversight: '政府说，现有的网络安全、数据保护和关键信息基础设施规则适用于智能体系统。',
    oversightEn:
      'The Government said existing cybersecurity, data protection and critical-infrastructure rules apply to agentic systems.',
    asOf: '2026-10-07',
    records: ['debate:oral-answer-4231', 'debate:written-answer-21161'],
  },
  {
    id: 'procurement-evaluation',
    name: '政府合同评审',
    nameEn: 'Evaluation of government contracts',
    agency: '公共服务署（PSD）',
    agencyEn: 'Public Service Division (PSD)',
    status: 'in-use',
    what: '审计署指出合同管理和评标有差错后，政府说已经开始在合适的环节使用 AI，让合同评审符合采购原则。',
    whatEn:
      'After the Auditor-General found errors in contract management and tender evaluation, the Government said it has begun to apply AI in suitable areas so that contract evaluation follows procurement principles.',
    oversight: '答复没有提到人工复核。',
    oversightEn: 'The answer did not mention human review.',
    notDisclosed: '用在哪些环节，效果如何。',
    notDisclosedEn: 'The steps where AI is used, and the results.',
    asOf: '2025-09-22',
    records: ['debate:written-answer-19554'],
  },
];
