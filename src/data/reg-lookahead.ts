// src/data/reg-lookahead.ts
// ────────────────────────────────────────────────────────────────────────
// Regulatory lookahead — the pipeline BEFORE the law: open public
// consultations (IMDA / PDPC / MDDI) and AI-relevant bills moving through
// Parliament. Rendered as the "监管前瞻" section on /legal-ai.
//
// WHY (2026-08-03 source-expansion plan): the DIB consultation opened
// 1 Jul and the site only caught it ~4 weeks later via manual research.
// This file + its weekly pipeline make DIB-class events day-1-week-1
// captures, and bill stage transitions arrive as small reviewable PRs.
//
// LIFECYCLE MODEL — this data file IS the diff baseline: the weekly
// pipeline re-observes every non-terminal record and edits status/stage
// IN PLACE, appending to the observation history. A git diff therefore
// reads as "stage: 'introduced' → 'passed'", which is exactly what
// phone-based PR review needs. Records are never deleted; terminal
// records (response-published / assented / withdrawn) stop being
// re-fetched.
//
// Division of labour with LegalItem (legal-ai.ts sections): this file
// tracks the PIPELINE (proposals in motion); LegalItem records the LAW.
// When a consultation becomes guidance or a bill is assented, the owner
// authors a proper LegalItem in the right section — see the DIB
// precedent (digital-infrastructure-bill entry, 2026-07-28).
//
// status/stage are English enum codes (labels via 4-lang dict keys —
// rule #13); title/summary are content fields with full 4-lang siblings.

export type ConsultationStatus = 'open' | 'closed' | 'response-published';

export interface ConsultationItem {
  /** URL slug id. */
  id: string;
  agency: 'IMDA' | 'PDPC' | 'MDDI';
  title: string;
  titleEn: string;
  titleJa?: string;
  titleKo?: string;
  summary: string;
  summaryEn: string;
  summaryJa?: string;
  summaryKo?: string;
  /** Status as last OBSERVED by the pipeline. Render-time effective
   *  status may differ: an 'open' item past its deadline renders closed
   *  immediately (see effectiveConsultationStatus). */
  status: ConsultationStatus;
  /** YYYY-MM-DD, LLM-extracted from the page and regex-validated; absent
   *  when the page doesn't state one cleanly (UI falls back to 见原文). */
  opensAt?: string;
  deadline?: string;
  statusHistory: Array<{ status: ConsultationStatus; observedAt: string }>;
  sourceUrl: string;
  addedAt: string;
  topicIds?: string[];
}

export type BillStage = 'introduced' | 'second-reading' | 'passed' | 'assented' | 'withdrawn';

export interface BillItem {
  /** Slug id derived from the bill title. */
  id: string;
  /** e.g. 'Bill 9/2026'. */
  billNumber?: string;
  title: string;
  titleEn: string;
  titleJa?: string;
  titleKo?: string;
  summary: string;
  summaryEn: string;
  summaryJa?: string;
  summaryKo?: string;
  stage: BillStage;
  introducedAt?: string;
  secondReadingAt?: string;
  passedAt?: string;
  assentedAt?: string;
  /** The date the Act came into operation, when the Act page states one. */
  commencedAt?: string;
  stageHistory: Array<{ stage: BillStage; observedAt: string }>;
  /** core = directly regulates AI/data/digital infrastructure (DIB
   *  class); adjacent = materially affects the AI ecosystem. */
  aiRelevance: 'core' | 'adjacent';
  sourceUrl: string;
  addedAt: string;
  topicIds?: string[];
}

export const consultations: ConsultationItem[] = [
  {
    id: 'public-consultation-on-digital-infrastructure-bill',
    agency: 'MDDI',
    title: '《数字基础设施法案》公众咨询',
    titleEn: 'Public Consultation on Digital Infrastructure Bill',
    titleJa: 'Digital Infrastructure Bill に関する公開協議',
    titleKo: '디지털 기반시설 법안에 대한 공개 협의',
    summary:
      '关于新加坡《数字基础设施法案》的公众咨询（2026 年 7 月 1 日至 22 日），该法案为主要数据中心和云计算服务提供商建立许可制度，旨在增强数字基础设施的安全性、韧性和环保可持续性。MDDI 与 IMDA 于 9 月 8 日发布咨询结果：25 位回应者总体支持法案目标，反馈集中在实施细节、许可门槛和安全要求框架；法案同日提交国会一读（Bill 20/2026）。',
    summaryEn:
      "Public consultation (1–22 July 2026) on Singapore's Digital Infrastructure Bill, which establishes licensing regimes for major data centre and cloud service providers to strengthen the security, resilience and environmental sustainability of digital infrastructure. MDDI and IMDA published the outcome on 8 September: 25 respondents were broadly supportive, with feedback on implementation details, licensing thresholds and the security-requirements framework; the Bill was introduced in Parliament the same day (Bill 20/2026).",
    summaryJa:
      'シンガポールのデジタルインフラ法案に関する公開協議（2026 年 7 月 1 日〜22 日）。本法案は主要なデータセンターとクラウドサービス事業者に対するライセンス制度を設け、デジタルインフラの安全性、レジリエンス、環境持続可能性を高めることを目指す。MDDI と IMDA は 9 月 8 日に協議結果を公表：25 者の回答は法案の目的をおおむね支持し、意見は実施の詳細、ライセンス基準、セキュリティ要件の枠組みに集中した。法案は同日、国会に提出された（Bill 20/2026）。',
    summaryKo:
      '주요 데이터센터 및 클라우드 서비스 제공자에 대한 라이선스 체계를 수립하는 싱가포르 디지털 인프라 법안에 대한 공개 협의(2026년 7월 1일~22일). 본 법안은 디지털 인프라의 보안, 회복력, 환경 지속가능성을 강화하는 것을 목표로 한다. MDDI와 IMDA는 9월 8일 협의 결과를 발표했다. 25개 응답자가 법안 목표를 대체로 지지했고, 피드백은 이행 세부사항, 라이선스 기준, 보안 요건 체계에 집중됐다. 법안은 같은 날 국회에 상정됐다(Bill 20/2026).',
    status: 'response-published',
    opensAt: '2026-07-01',
    deadline: '2026-07-22',
    statusHistory: [
      { status: 'closed', observedAt: '2026-08-03' },
      { status: 'response-published', observedAt: '2026-09-14' },
    ],
    // Consultation outcome page (8 Sep 2026); the original call-for-views
    // page is .../public-consultation-on-digital-infrastructure-bill/.
    sourceUrl: 'https://www.mddi.gov.sg/newsroom/public-consultation-on-the-digital-infrastructure-bill/',
    addedAt: '2026-08-03',
  },
  {
    id: 'public-consultation-on-the-proposed-advisory-guidelines-on-use-of-personal-data-in-generat',
    agency: 'PDPC',
    title: '《生成式 AI 使用个人数据拟议咨询指南》公众咨询',
    titleEn: 'Public Consultation on the Proposed Advisory Guidelines on Use of Personal Data in Generative AI',
    summary:
      '个人数据保护委员会（PDPC）就《生成式 AI 使用个人数据咨询指南》的拟议稿征询公众意见。PDPC 在 2026 年 7 月 20 日发布了正式指南。指南说明：机构用个人数据开发或改进生成式 AI 模型时，《个人数据保护法》的同意和告知义务如何适用。',
    summaryEn:
      'The PDPC consulted the public on its proposed Advisory Guidelines on Use of Personal Data in Generative AI. It issued the final guidelines on 20 July 2026. They explain how the consent and notification duties of the PDPA apply when an organisation uses personal data to develop or improve a generative AI model.',
    status: 'response-published',
    statusHistory: [{ status: 'response-published', observedAt: '2026-08-03' }],
    sourceUrl:
      'https://www.pdpc.gov.sg/organisations/regulations-decisions/public-consultations/public-consultation-on-the-proposed-advisory-guidelines-on-use-of-personal-data-in-generative-ai/',
    addedAt: '2026-08-03',
  },
];

export const bills: BillItem[] = [
  {
    id: 'digital-infrastructure-bill',
    passedAt: '2026-10-07',
    secondReadingAt: '2026-10-06',
    billNumber: 'Bill 20/2026',
    title: '数字基础设施法案',
    titleEn: 'Digital Infrastructure Bill',
    titleJa: 'デジタルインフラ法案',
    titleKo: '디지털 인프라 법안',
    summary:
      '《数字基础设施法案》（Bill 20/2026）于 2026 年 9 月 8 日在国会一读，10 月 7 日通过，10 月 29 日获总统批准，成为《2026 年数字基础设施法》（2026 年第 25 号法）。该法设立两套许可制度：一是主要数据中心与云服务商的安全与韧性许可，二是数据中心运营的环保可持续许可，具体要求由后续法规规定。生效日期由部长另行公布。',
    summaryEn:
      'The Digital Infrastructure Bill (Bill 20/2026) had its first reading in Parliament on 8 September 2026. Parliament passed it on 7 October and the President assented on 29 October. It is now the Digital Infrastructure Act 2026 (No. 25 of 2026). It establishes two licensing regimes: security and resilience for major data centres and cloud service providers, and environmental sustainability for data-centre operations, with detailed requirements to follow in subsidiary instruments. The Act comes into operation on a date that the Minister appoints.',
    summaryJa:
      'デジタルインフラ法案（Bill 20/2026）は 2026 年 9 月 8 日に国会で第一読会を経た。主要データセンターとクラウドサービス事業者の安全性・レジリエンス、およびデータセンター運営の環境持続可能性という 2 つのライセンス制度を設け、具体的な要件は下位法令で定める。',
    summaryKo:
      '디지털 인프라 법안(Bill 20/2026)은 2026년 9월 8일 국회에서 1독회를 거쳤다. 주요 데이터센터·클라우드 서비스 제공자의 보안·회복력, 그리고 데이터센터 운영의 환경 지속가능성이라는 두 가지 라이선스 제도를 신설하며, 세부 요건은 하위 법령으로 정한다.',
    stage: 'assented',
    introducedAt: '2026-09-08',
    assentedAt: '2026-10-29',
    stageHistory: [
      { stage: 'introduced', observedAt: '2026-09-14' },
      { stage: 'passed', observedAt: '2026-10-16' },
      { stage: 'assented', observedAt: '2026-12-19' },
    ],
    aiRelevance: 'core',
    sourceUrl: 'https://sso.agc.gov.sg/Acts-Supp/25-2026/Published',
    addedAt: '2026-09-14',
  },
  {
    id: 'info-communications-media-development-authority-amendment-bill',
    billNumber: 'Bill 9/2026',
    title: '信息通信媒体发展局（修订）法案',
    titleEn: 'Info-communications Media Development Authority (Amendment) Bill',
    titleJa: 'IMDA（修正）法案',
    titleKo: 'Info-communications Media Development Authority (개정) 법안',
    summary:
      '修订《2016 年资讯通信媒体发展局法》：加强媒体业公平市场行为和有效竞争的条款，减轻媒体业的监管负担，增加 IMDA 的权力，并相应修订《1999 年电信法》。法案全文没有提到人工智能。国会在 2026 年 5 月 7 日通过，总统在 5 月 25 日批准，10 月 2 日生效。',
    summaryEn:
      'Amends the Info-communications Media Development Authority Act 2016. It strengthens the provisions on fair market conduct and competition in the media industry, reduces the regulatory burden on that industry, gives IMDA additional powers, and amends the Telecommunications Act 1999 to match. The text does not mention artificial intelligence. Parliament passed it on 7 May 2026, the President assented on 25 May, and it came into operation on 2 October 2026.',
    stage: 'assented',
    introducedAt: '2026-04-07',
    secondReadingAt: '2026-05-06',
    passedAt: '2026-05-07',
    assentedAt: '2026-05-25',
    commencedAt: '2026-10-02',
    stageHistory: [
      { stage: 'passed', observedAt: '2026-08-03' },
      { stage: 'assented', observedAt: '2026-12-19' },
    ],
    aiRelevance: 'adjacent',
    sourceUrl: 'https://sso.agc.gov.sg/Acts-Supp/13-2026/Published',
    addedAt: '2026-08-03',
  },
];

/** Render-time staleness guard: an 'open' consultation whose deadline has
 *  passed must never display as open just because the weekly cron hasn't
 *  observed it yet. */
export function effectiveConsultationStatus(item: ConsultationItem, today: string): ConsultationStatus {
  if (item.status === 'open' && item.deadline && item.deadline < today) return 'closed';
  return item.status;
}

export function openConsultations(today: string): ConsultationItem[] {
  return consultations
    .filter((c) => effectiveConsultationStatus(c, today) === 'open')
    .sort((a, b) => (a.deadline ?? '9999').localeCompare(b.deadline ?? '9999'));
}

export function activeBills(): BillItem[] {
  return bills
    .filter((b) => b.stage !== 'assented' && b.stage !== 'withdrawn')
    .sort((a, b) => (b.introducedAt ?? '').localeCompare(a.introducedAt ?? ''));
}

export function archivedLookahead(today: string): { consultations: ConsultationItem[]; bills: BillItem[] } {
  return {
    consultations: consultations.filter((c) => effectiveConsultationStatus(c, today) !== 'open'),
    bills: bills.filter((b) => b.stage === 'assented' || b.stage === 'withdrawn'),
  };
}
