// src/data/targets.ts
// ────────────────────────────────────────────────────────────────────────
// The Government's stated AI targets: a number or a date that it gave in
// public, the deadline, and the newest official progress figure.
//
// The purpose is a check in later years: was the target met, and did the
// Government report on it?
//
// Rules for this file:
//   - `commitment` and `progress` state only what a cited record or a cited
//     official page says. When no progress figure exists, write that.
//   - `statedAt` is the date of the statement. `dueBy` comes from the
//     statement; `dueNote` gives the words that set it. Omit `dueBy` when
//     the statement gave no deadline.
//   - Set `status` to 'met' or 'missed' only with an official source.
//   - Do not rewrite an old row when the Government changes a target. Add
//     the change to `progress` with its date.
//   - `records` holds record keys (see src/utils/record.ts). The build
//     fails on a key that does not resolve.

import type { GuideSource } from '~/data/guides';

export type TargetStatus = 'open' | 'met' | 'missed' | 'no-deadline';

export interface GovTarget {
  id: string;
  title: string;
  titleEn: string;
  owner: string;
  ownerEn: string;
  /** YYYY-MM-DD or YYYY-MM: the date of the statement. */
  statedAt: string;
  /** YYYY, YYYY-MM or YYYY-MM-DD. Omit when the statement gave no deadline. */
  dueBy?: string;
  /** The words that set the deadline, or a note that no deadline was given. */
  dueNote: string;
  dueNoteEn: string;
  commitment: string;
  commitmentEn: string;
  progress: string;
  progressEn: string;
  /** YYYY-MM-DD: the date of the newest progress statement. */
  progressAt?: string;
  status: TargetStatus;
  records: string[];
  sources?: GuideSource[];
}

/** YYYY-MM-DD: the last check of every row against the record and the sources. */
export const targetsReviewedAt = '2026-12-20';

export const govTargets: GovTarget[] = [
  {
    id: 'government-caller-id',
    title: '警方试行政府来电统一号码',
    titleEn: 'Police pilot of one caller number for government calls',
    owner: '内政部（MHA）、警察部队',
    ownerEn: 'Ministry of Home Affairs (MHA), Singapore Police Force',
    statedAt: '2026-08-05',
    dueBy: '2026-12',
    dueNote: '部长说警方“今年稍后”试行。',
    dueNoteEn: 'The Minister said the Police would run the pilot "later this year".',
    commitment: '政府给所有打给公众的电话使用一个容易辨认的号码前缀，由警察部队先试行。',
    commitmentEn:
      'The Government introduces one recognisable number prefix for all its calls to the public. The Police run the pilot.',
    progress:
      '已做到。2026 年 11 月 2 日起，警方打出的电话统一显示 6000 0999，通话后有一条 gov.sg 发出的短信。警方是第一个使用统一号码的机构，其他机构的日期没有公布。',
    progressEn:
      'Done. From 2 November 2026, outgoing Police calls show the caller ID 6000 0999, followed by an SMS from the gov.sg sender. The Police are the first agency. No date is given for the other agencies.',
    progressAt: '2026-11-02',
    status: 'met',
    records: ['debate:written-answer-na-24281', 'debate:oral-answer-4194'],
    sources: [
      {
        label: 'MDDI：警方率先使用统一来电号码 6000 0999',
        labelEn: 'MDDI: the Police launch the single caller ID 6000 0999',
        url: 'https://www.mddi.gov.sg/newsroom/singapore-police-force-is-first-government-agency-to-launch-single-caller-id----6000-0999----to-protect-public-against-scams-impersonating-singapore-government-officials/',
      },
      {
        label: 'ScamShield：警方统一来电号码',
        labelEn: 'ScamShield: the Police single caller ID',
        url: 'https://www.scamshield.gov.sg/scid/',
      },
    ],
  },
  {
    id: 'autonomous-vehicle-bill',
    title: '向国会提交自动驾驶车辆法案',
    titleEn: 'A Bill on autonomous vehicles before Parliament',
    owner: '交通部（MOT）',
    ownerEn: 'Ministry of Transport (MOT)',
    statedAt: '2026-10-06',
    dueBy: '2027-12',
    dueNote: '部长说“很可能在 2027 年下半年”。',
    dueNoteEn: 'The Minister said "likely in the second half of 2027".',
    commitment: '政府制定一套完整的自动驾驶车辆法律框架，规定牌照制度和安全规则，并向国会提交法案。',
    commitmentEn:
      'The Government develops a full legal framework for autonomous vehicles, with a licensing regime and safety rules, and tables the Bill in Parliament.',
    progress:
      '法案还没有提交。交通部从 2026 年 5 月 4 日起就自动驾驶车辆的法律框架公开征求意见。交通部 2026 年 9 月 8 日向国会提交的法案，把现有沙盒延长到 2028 年 12 月 31 日。陆交局 2026 年 12 月 4 日发布第一份自动驾驶车辆报告：获批运行的有 30 辆。',
    progressEn:
      'The Bill is not yet tabled. MOT opened a public consultation on the legal framework for autonomous vehicles on 4 May 2026. A Bill that MOT introduced on 8 September 2026 extends the current sandbox to 31 December 2028. LTA published its first Autonomous Vehicle Pulse Report on 4 December 2026: 30 vehicles are approved for operations.',
    progressAt: '2026-12-04',
    status: 'open',
    records: ['debate:written-answer-na-24991', 'debate:written-answer-na-25284'],
    sources: [
      {
        label: '交通部：自动驾驶车辆法律框架公众咨询',
        labelEn: 'MOT: public consultation on the legal framework for autonomous vehicles',
        url: 'https://www.mot.gov.sg/news-resources/newsroom/launch-of-public-consultation-on-singapore-s-legislative-framework-for-autonomous-vehicles/',
      },
      {
        label: '交通部：延长沙盒到 2028 年 12 月 31 日的法案',
        labelEn: 'MOT: Bill that extends the sandbox to 31 December 2028',
        url: 'https://www.mot.gov.sg/news-resources/newsroom/media-factsheet--first-reading-of-land-transport-and-related-matters--no--2--bill-/',
      },
      {
        label: '陆交局：自动驾驶车辆报告',
        labelEn: 'LTA: Autonomous Vehicle Pulse Report',
        url: 'https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/12/news-releases/launch-of-autonomous-vehicle-pulse-report-to--track-deployment-a.html',
      },
    ],
  },
  {
    id: 'ai-practitioners-15000',
    title: 'AI 从业者增加到 15,000 人',
    titleEn: '15,000 AI practitioners',
    owner: '数码发展及新闻部（MDDI）',
    ownerEn: 'Ministry of Digital Development and Information (MDDI)',
    statedAt: '2024-03-01',
    dueBy: '2029-03',
    dueNote: '2024 年 3 月 1 日，部长说“未来五年”。国家 AI 战略 2.0 在 2023 年 12 月提出这个数字。',
    dueNoteEn:
      'On 1 March 2024 the Minister said "over the next five years". The National AI Strategy 2.0 set the number in December 2023.',
    commitment: '把 AI 从业者从不到 5,000 人增加到 15,000 人。从业者指数据科学家和机器学习工程师。',
    commitmentEn:
      'The pool of AI practitioners grows from under 5,000 to 15,000. Practitioners are data scientists and machine learning engineers.',
    progress:
      '2025 年 3 月 7 日，部长说过去一年左右人数增加了近 25%。2025 年 5 月 28 日，《海峡时报》引述 IMDA 说，现有 6,000 多名 AI 专业人员。此后没有公布新的人数：2026 年 5 月的国家 AI 战略更新也没有给。',
    progressEn:
      'On 7 March 2025 the Minister said the pool had grown by nearly 25% in about one year. On 28 May 2025 The Straits Times reported IMDA as saying the pool had more than 6,000 AI professionals. No head count came after that: the National AI Strategy update of May 2026 gives none.',
    progressAt: '2025-05-28',
    status: 'open',
    records: ['policy:national-ai-strategy-20-nais-20'],
    sources: [
      {
        label: 'MDDI：2024 年拨款委员会辩论，部长演讲',
        labelEn: 'MDDI: speech at the Committee of Supply debate 2024',
        url: 'https://www.mddi.gov.sg/newsroom/minister-committee-of-supply-debate-2024/',
      },
      {
        label: 'MDDI：2025 年拨款委员会辩论，部长演讲',
        labelEn: 'MDDI: speech at the Committee of Supply debate 2025',
        url: 'https://mddi.gov.sg/media-centre/parliament/speech-by-minister-josephine-teo-at-the-committee-of-supply-debate-2025',
      },
      {
        label: '经发局转载《海峡时报》：现有 6,000 多名 AI 专业人员（2025 年 5 月 28 日）',
        labelEn: 'EDB, from The Straits Times: more than 6,000 AI professionals (28 May 2025)',
        url: 'https://www.edb.gov.sg/en/business-insights/insights/singapore-doubles-down-on-ai-with-800-new-training-spaces-500-business-projects',
      },
    ],
  },
  {
    id: 'naiip-10000-enterprises',
    title: '帮助 10,000 家企业采用 AI',
    titleEn: '10,000 enterprises supported to adopt AI',
    owner: '数码发展及新闻部（MDDI）、资讯通信媒体发展局（IMDA）',
    ownerEn: 'MDDI and IMDA',
    statedAt: '2026-03-02',
    dueBy: '2029-03',
    dueNote: '2026 年 3 月 2 日的说明写“未来三年”。',
    dueNoteEn: 'The factsheet of 2 March 2026 said "over the next three years".',
    commitment:
      '全国 AI 影响力计划（NAIIP）支持 10,000 家企业推进 AI 应用。说明引用的基线：2024 年有 14.5% 的中小企业采用了 AI，2023 年是 4.2%。',
    commitmentEn:
      'The National AI Impact Programme supports 10,000 enterprises to advance their AI adoption. The factsheet cites a baseline: 14.5% of SMEs had adopted AI in 2024, against 4.2% in 2023.',
    progress: '还没有公布已支持的企业数量。',
    progressEn: 'No number of supported enterprises is published yet.',
    status: 'open',
    records: ['debate:cos-mddi-2026', 'policy:nais-update-2026'],
    sources: [
      {
        label: 'MDDI：全国 AI 影响力计划说明',
        labelEn: 'MDDI: factsheet on the National AI Impact Programme',
        url: 'https://www.mddi.gov.sg/newsroom/national-ai-impact-programme--empowering-enterprises-and-workers-to-transform-with-ai/',
      },
    ],
  },
  {
    id: 'free-ai-tools-200000',
    title: '免费高级 AI 工具订阅覆盖约 20 万人',
    titleEn: 'Free premium AI tools for about 200,000 people',
    owner: '人力部（MOM）',
    ownerEn: 'Ministry of Manpower (MOM)',
    statedAt: '2026-10-07',
    dueBy: '2029-09',
    dueNote: '计划在 2026 年 9 月 16 日启动，目标期限是三年。',
    dueNoteEn: 'The scheme started on 16 September 2026, with a target period of three years.',
    commitment: '为期 6 个月的免费高级 AI 工具订阅，三年内覆盖约 20 万人。',
    commitmentEn: 'A free six-month subscription to a premium AI tool reaches about 200,000 people in three years.',
    progress: '2026 年 10 月 7 日，议员问已领取的人数和最受欢迎的工具。政府没有给出数字，理由是计划启动不到两周。',
    progressEn:
      'On 7 October 2026 an MP asked for the number of redemptions and the most popular tools. The Government gave no number, because the scheme had run for less than two weeks.',
    progressAt: '2026-10-07',
    status: 'open',
    records: ['debate:written-answer-25177'],
  },
  {
    id: 'public-ai-research-1b',
    title: '公共 AI 研究投入超过 10 亿新元',
    titleEn: 'More than S$1 billion for public AI research',
    owner: '数码发展及新闻部（MDDI）',
    ownerEn: 'Ministry of Digital Development and Information (MDDI)',
    statedAt: '2026-01-24',
    dueBy: '2030',
    dueNote: '新闻稿写“五年，2025 年至 2030 年”。',
    dueNoteEn: 'The press release said "over five years, from 2025 to 2030".',
    commitment: '政府在国家 AI 研发计划下追加投入超过 10 亿新元，加强公共 AI 研究能力。',
    commitmentEn:
      'The Government adds more than S$1 billion under the National AI Research and Development Plan to strengthen public AI research.',
    progress: '还没有公布已拨出的金额。',
    progressEn: 'No amount spent is published yet.',
    status: 'open',
    records: ['policy:public-ai-research-investment-2026-2030'],
  },
  {
    id: 'ai-bilingual-100000',
    title: '支持 10 万名工人成为“AI 双语”人才',
    titleEn: '100,000 workers supported to become "AI Bilingual"',
    owner: '数码发展及新闻部（MDDI）、资讯通信媒体发展局（IMDA）',
    ownerEn: 'MDDI and IMDA',
    statedAt: '2026-03-02',
    dueNote: '说明没有给这个数字单独定期限。同一份说明里，企业目标的期限是三年。',
    dueNoteEn:
      'The factsheet gave no separate deadline for this number. In the same factsheet the enterprise target has three years.',
    commitment: '“AI 双语”指既懂本行，又会在本行使用 AI。先从会计和法律专业开始，通过 TeSA 计划扩大。',
    commitmentEn:
      '"AI Bilingual" means a worker knows a domain and can apply AI in it. The start is with accountancy and legal professionals, through the TeSA programme.',
    progress: '还没有公布已支持的人数。',
    progressEn: 'No number of supported workers is published yet.',
    status: 'no-deadline',
    records: ['debate:cos-mddi-2026'],
    sources: [
      {
        label: 'MDDI：全国 AI 影响力计划说明',
        labelEn: 'MDDI: factsheet on the National AI Impact Programme',
        url: 'https://www.mddi.gov.sg/newsroom/national-ai-impact-programme--empowering-enterprises-and-workers-to-transform-with-ai/',
      },
    ],
  },
  {
    id: 'ai-enabled-solutions-50pct',
    title: '预先批准的中小企业方案中，AI 方案占比从 30% 提高到 50%',
    titleEn: 'AI-enabled share of pre-approved SME solutions from 30% to 50%',
    owner: '资讯通信媒体发展局（IMDA）',
    ownerEn: 'IMDA',
    statedAt: '2026-03-02',
    dueNote: '说明没有给期限。',
    dueNoteEn: 'The factsheet gave no deadline.',
    commitment: '中小企业可以用津贴购买预先批准的数码方案。IMDA 要把其中 AI 方案的占比从现在的 30% 提高到 50%。',
    commitmentEn:
      'SMEs can buy pre-approved digital solutions with grant support. IMDA raises the AI-enabled share of these solutions from 30% now to 50%.',
    progress: '还没有公布新的占比。',
    progressEn: 'No new share is published yet.',
    status: 'no-deadline',
    records: ['debate:cos-mddi-2026'],
    sources: [
      {
        label: 'MDDI：全国 AI 影响力计划说明',
        labelEn: 'MDDI: factsheet on the National AI Impact Programme',
        url: 'https://www.mddi.gov.sg/newsroom/national-ai-impact-programme--empowering-enterprises-and-workers-to-transform-with-ai/',
      },
    ],
  },
  {
    id: 'enterprise-compute-150m',
    title: '企业算力计划：最多 1.5 亿新元',
    titleEn: 'Enterprise Compute Initiative: up to S$150 million',
    owner: '财政部（MOF）、数码产业发展司（DISG）',
    ownerEn: 'Ministry of Finance (MOF), Digital Industry Singapore (DISG)',
    statedAt: '2025-02',
    dueNote: '官方页面说，计划从每家云服务商各自的启动日起运行一年，分批进行。页面没有给统一的截止日期。',
    dueNoteEn:
      'The official page says the programme runs for one year from the launch date of each cloud provider, in staggered cohorts. It gives no single end date.',
    commitment: '2025 年预算案预留最多 1.5 亿新元，向本地企业提供云服务额度和顾问服务，用来做 AI 转型项目。',
    commitmentEn:
      'Budget 2025 set aside up to S$150 million. Singapore-based companies get cloud credits and consultancy services for AI transformation projects.',
    progress:
      '2026 年 5 月的国家 AI 战略更新说，已有 350 多家企业加入。2026 年 9 月 9 日，议员问每季度发放了多少。政府说计划在 2025 或 2026 年才启动，给出数字为时过早。',
    progressEn:
      'The National AI Strategy update of May 2026 says more than 350 companies have been onboarded. On 9 September 2026 an MP asked for the amount paid in each quarter. The Government said the schemes started in 2025 or 2026 and it was too early for figures.',
    progressAt: '2026-09-09',
    status: 'no-deadline',
    records: ['debate:written-answer-24638'],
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
    ],
  },
  {
    id: 'data-centre-300mw',
    title: '数据中心：近期新增至少 300 兆瓦容量',
    titleEn: 'Data centres: at least 300 MW of new capacity in the near term',
    owner: '资讯通信媒体发展局（IMDA）、经济发展局（EDB）',
    ownerEn: 'IMDA and the Economic Development Board (EDB)',
    statedAt: '2024-05-30',
    dueNote: '路线图只说“近期”，没有给年份。',
    dueNoteEn: 'The roadmap said "in the near term" and gave no year.',
    commitment: '《绿色数据中心路线图》提出近期新增至少 300 兆瓦的数据中心容量。',
    commitmentEn:
      'The Green Data Centre Roadmap provides at least 300 MW of additional data centre capacity in the near term.',
    progress:
      '2026 年 8 月 21 日，四家运营商各获得暂定的 50 兆瓦，共 200 兆瓦。2026 年 9 月 9 日，议员问是否检讨 300 兆瓦这个基线，政府说会继续检讨是否需要更多容量，没有给出新数字。2026 年 12 月，经发局与 AWS 签署备忘录，拟另外分配 100 兆瓦，条款还没有定。',
    progressEn:
      'On 21 August 2026 four operators received a provisional 50 MW each, 200 MW in total. On 9 September 2026 an MP asked for a review of the 300 MW baseline. The Government said it continues to review the need for more capacity and gave no new number. In December 2026, EDB and AWS signed an MOU on a proposed further 100 MW; the terms are not final.',
    progressAt: '2026-12-14',
    status: 'no-deadline',
    records: ['policy:dc-cfa2-200mw-allocation-2026', 'debate:oral-answer-4199'],
    sources: [
      {
        label: 'IMDA：绿色数据中心路线图（PDF）',
        labelEn: 'IMDA: Green Data Centre Roadmap (PDF)',
        url: 'https://www.imda.gov.sg/-/media/imda/files/how-we-can-help/green-dc-roadmap/green-dc-roadmap.pdf',
      },
      {
        label: '经发局：与 AWS 的 100 兆瓦备忘录',
        labelEn: 'EDB: MOU with AWS on a proposed 100 MW',
        url: 'https://www.edb.gov.sg/en/news-and-insights/aws-and-edb-sign-memorandum-of-understanding-on-proposed-100mw-of-new-data-centre-capacity-in-singapore',
      },
    ],
  },
];
