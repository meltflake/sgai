// src/data/tracker.ts
//
// Singapore AI Observatory dashboard — 6-dimension view of Singapore's AI reality.
// No grading. Each dimension has: headline number + third-party ranking anchors +
// target progress + trend + editorial interpretation + key shortcoming + metrics table.
//
// Design doc: docs/20260502-tracker-dashboard-design.md

import { jobsIndexMetricRows } from '~/data/ai-jobs-index';
import { capitalMetricRows } from '~/data/ai-capital';

export type Trend = 'up' | 'flat' | 'down'; // visual: ↗ → ↘
export type DimensionId = 'investment' | 'talent' | 'compute' | 'adoption' | 'research' | 'governance';

/**
 * External evidence anchor for a dimension.
 * Despite the name, not strictly a "ranking" — it covers any authoritative
 * external signal: third-party rankings (Tortoise / Oxford / WIPO / Stanford),
 * policy facts (Budget 2026 line items), international governance artefacts
 * (Singapore Consensus / ASEAN Guide), etc. The `rank` field carries the
 * concrete claim (e.g. "#3", "100+ participants", "400% tax deduction").
 */
export interface RankingAnchor {
  source: string;
  sourceEn?: string;
  sourceJa?: string;
  sourceKo?: string;
  rank: string;
  rankEn?: string;
  rankJa?: string;
  rankKo?: string;
  url: string;
}

export interface ProgressAgainstTarget {
  current?: string;
  currentEn?: string;
  currentJa?: string;
  currentKo?: string;
  target?: string;
  targetEn?: string;
  targetJa?: string;
  targetKo?: string;
  /** 0–100; when present, UI renders a progress bar. Caller must clamp. */
  pct?: number;
  description?: string;
  descriptionEn?: string;
  descriptionJa?: string;
  descriptionKo?: string;
  url?: string;
}

export interface MetricRow {
  name: string;
  nameEn?: string;
  nameJa?: string;
  nameKo?: string;
  value: string;
  valueEn?: string;
  valueJa?: string;
  valueKo?: string;
  source: string;
  sourceEn?: string;
  sourceJa?: string;
  sourceKo?: string;
  sourceUrl: string;
  /** Sub-group label (used by adoption dimension to split "enterprise adoption" vs "government use") */
  category?: string;
  categoryEn?: string;
  categoryJa?: string;
  categoryKo?: string;
  /**
   * Currency date of THIS row's claim — 'YYYY-MM-DD' or 'YYYY-MM' for
   * monthly snapshots. Rendered as a "数据截至" chip (P0-2). Deliberately
   * optional: rows without a dated source keep no chip rather than a
   * guessed date. Must never be newer than the underlying source datum.
   */
  asOfDate?: string;
}

export interface DimensionBase {
  id: DimensionId;
  icon: string;
  title: string;
  titleEn?: string;
  titleJa?: string;
  titleKo?: string;
  oneLiner: string;
  oneLinerEn?: string;
  oneLinerJa?: string;
  oneLinerKo?: string;
  /** Optional SERP-facing <title> override for the dim detail page. Falls
   *  back to `${title} · trackerPageTitle` when absent. Keep query-aligned
   *  (e.g. "AI adoption in Singapore"), ≤60 chars before the brand suffix. */
  seoTitle?: string;
  seoTitleEn?: string;
  seoTitleJa?: string;
  seoTitleKo?: string;
  trend: Trend;
  rankingAnchors: RankingAnchor[];
  shortcoming: string;
  shortcomingEn?: string;
  shortcomingJa?: string;
  shortcomingKo?: string;
  metrics: MetricRow[];
  relatedLeverNumbers?: number[];
  relatedPolicyIds?: string[];
  relatedDebateIds?: string[];
  relatedPostSlugs?: string[];
  /** YYYY-MM-DD; the date this dimension was first added to the repo. Used by
   *  src/utils/derived-updates.ts to surface a homepage "Recent updates" entry.
   *  Old records may be undefined → not surfaced. */
  addedAt?: string;
  topicIds?: string[]; // controlled topic ids (src/data/topics.ts); explicit values override topic-mappings
}

export interface QuantifiedDimension extends DimensionBase {
  kind: 'quantified';
  headline: string;
  headlineEn?: string;
  headlineJa?: string;
  headlineKo?: string;
  /**
   * Currency date of the headline claim — 'YYYY-MM-DD' (year or year-month
   * granularity allowed when that is all the source discloses). Rendered as
   * a "数据截至" chip (P0-2). Derivation rule: newest dated source the
   * headline itself rests on, NOT the newest anchor on the page. Optional:
   * absent = no chip (better than a guessed date).
   */
  headlineAsOf?: string;
  benchmark: string;
  benchmarkEn?: string;
  benchmarkJa?: string;
  benchmarkKo?: string;
  progress?: ProgressAgainstTarget;
  judgment: string;
  judgmentEn?: string;
  judgmentJa?: string;
  judgmentKo?: string;
}

export interface QualitativeDimension extends DimensionBase {
  kind: 'qualitative';
  badge: string;
  badgeEn?: string;
  badgeJa?: string;
  badgeKo?: string;
  /** Currency date of the dimension's judgment (same semantics as
   *  QuantifiedDimension.headlineAsOf; P0-2). */
  asOfDate?: string;
  judgment: string;
  judgmentEn?: string;
  judgmentJa?: string;
  judgmentKo?: string;
}

export type Dimension = QuantifiedDimension | QualitativeDimension;

export interface OverallSummary {
  oneLiner: string;
  oneLinerEn?: string;
  oneLinerJa?: string;
  oneLinerKo?: string;
  asOf: string;
  topRankings: RankingAnchor[];
  methodologyNote: string;
  methodologyNoteEn?: string;
  methodologyNoteJa?: string;
  methodologyNoteKo?: string;
}

export const dataDate = '2026-12-20'; // full source re-check of every dimension (see CHANGELOG 0.35.0)

export const overallSummary: OverallSummary = {
  oneLiner:
    '6 个维度看新加坡 AI：投入强、治理强、基建强；AI 从业者人数离目标还远、原创研究偏少是结构性短板。数字和编辑解读各自呈现，访客自己判断。',
  oneLinerEn:
    'Six dimensions on Singapore AI: strong investment, governance, and infrastructure; a practitioner pool far from its target and limited frontier research are structural weaknesses. Numbers and editorial interpretation are shown side by side — readers decide.',
  asOf: dataDate,
  topRankings: [
    {
      source: 'Microsoft AI Diffusion Report (2026 Q2)',
      rank: '#2 (64.3%)',
      url: 'https://blogs.microsoft.com/on-the-issues/2026/09/21/the-continued-state-of-global-ai-diffusion-in-2026/',
    },
    {
      source: 'QS Data Science & AI 2026',
      rank: 'NUS #3 · NTU #4',
      url: 'https://www.comp.nus.edu.sg/news/nus-soc-4th-globally-in-computer-science-and-information-systems-3rd-in-data-science-ai-2026',
    },
    {
      source: 'Stanford AI Index 2026 (AI authors and inventors per capita)',
      rank: '#2',
      url: 'https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf',
    },
    {
      source: 'WIPO Global Innovation Index 2026',
      rank: '#5',
      url: 'https://www.wipo.int/en/web/global-innovation-index/2026/index',
    },
  ],
  methodologyNote: '每个维度呈现核心数字 + 第三方排名 + 目标进度 + 趋势 + 编辑解读，不打总评分。',
  methodologyNoteKo:
    '각 차원은 핵심 수치 + 제3자 순위 + 목표 달성률 + 추세 + 편집 해석으로 제시되며, 종합 점수는 제시하지 않습니다.',
  methodologyNoteJa:
    '各側面は、中核数字 + サードパーティランキング + 目標進捗 + トレンド + 編集解読を提示し、総合スコアは付けません。',
  methodologyNoteEn:
    'Each dimension shows headline numbers + third-party rankings + target progress + trend + editorial interpretation — no overall grade.',
};

export const dimensions: Dimension[] = [
  {
    id: 'investment',
    kind: 'quantified',
    icon: '💰',
    title: '投入强度',
    titleKo: '투자 강도',
    titleJa: '投入強度',
    titleEn: 'Investment Intensity',
    oneLiner: '政府舍得花钱吗？',
    oneLinerKo: '정부가 기꺼이 돈을 쓰고 있나요?',
    oneLinerJa: '政府は支出をいとわないのか？',
    oneLinerEn: 'Is the government willing to spend?',
    trend: 'up',
    headline: '政府承诺 > S$2B',
    headlineEn: '> S$2B committed',
    // Headline rests on two "over S$1 billion" five-year pledges: Budget 2024
    // (compute, talent, industry) and the NAIRD plan of 2026-01-24 (2025–2030).
    headlineAsOf: '2026-01',
    benchmark: '两笔五年承诺，各超过 S$1B；2025 年私人 AI 投资 US$1.82B',
    benchmarkEn: 'Two five-year pledges of over S$1B each; private AI investment US$1.82B in 2025',
    progress: {
      description:
        '2024 年预算案：五年超过 S$1B（算力、人才、产业）。2026 年 1 月：公共 AI 研究再加超过 S$1B（2025–2030）。企业算力计划最多 S$150M，已有 350 多家企业加入。Budget 2026 把 AI 支出纳入 400% 税务扣除（YA2027–2028，每年上限 S$50,000）。',
      descriptionEn:
        'Budget 2024: more than S$1B in five years (compute, talent, industry). January 2026: a further S$1B+ for public AI research (2025–2030). Enterprise Compute Initiative: up to S$150M, with more than 350 companies onboarded. Budget 2026 adds AI spending to the 400% tax deduction (YA2027–2028, cap S$50,000 a year).',
    },
    rankingAnchors: [
      {
        source: 'Stanford AI Index 2026',
        rank: '2025 年私人 AI 投资 US$1.82B；2013–2025 累计 US$9.09B',
        rankEn: 'Private AI investment US$1.82B in 2025; US$9.09B for 2013–2025',
        url: 'https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf',
      },
      {
        source: 'Budget 2026',
        rank: 'AI 支出可享 400% 税务扣除（YA2027–2028，每年上限 S$50,000）',
        rankEn: '400% tax deduction for AI spending (YA2027–2028, cap S$50,000 a year)',
        url: 'https://www.singaporebudget.gov.sg/budget-speech/budget-statement/c-harness-ai-as-a-strategic-advantage',
      },
      {
        source: 'MDDI 国家 AI 战略更新（2026.5）',
        sourceEn: 'MDDI National AI Strategy update (2026-05)',
        rank: 'AWS 到 2028 年共 S$23.5B；Microsoft 到 2029 年 S$7.0B',
        rankEn: 'AWS S$23.5B by 2028; Microsoft S$7.0B by 2029',
        url: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
      },
    ],
    judgment:
      '政府有两笔各超过 S$1B 的五年承诺：2024 年预算案投向算力、人才和产业，2026 年 1 月再给公共 AI 研究（2025–2030）。RIE2030 研发总额 S$37B。Budget 2026 没有新增 AI 专项拨款，改用 400% 税务扣除鼓励企业自己花钱。私人资本方面，Stanford AI Index 2026 记录 2025 年新加坡私人 AI 投资 US$1.82B。云厂商的承诺更大：政府文件写 AWS 到 2028 年共 S$23.5B，Microsoft 到 2029 年 S$7.0B。财政投入之外还有另一条线：GIC 与淡马锡 2025–2026 年先后入股 Anthropic 与 OpenAI，主权资本直接持有前沿模型公司股权。淡马锡年报 2026 进一步给出可核对的目标：AI 相关投资占组合比例从 6% 提到 10–15%（2031 年 3 月前，不含持股的新加坡公司自身投入）。',
    judgmentEn:
      'The Government has two five-year pledges of more than S$1B each: Budget 2024 for compute, talent and industry, and January 2026 for public AI research (2025–2030). RIE2030 has a total R&D budget of S$37B. Budget 2026 added no new AI fund; it uses a 400% tax deduction to make companies spend their own money. On private capital, the Stanford AI Index 2026 records US$1.82B of private AI investment in Singapore in 2025. The cloud commitments are larger: a government paper gives S$23.5B for AWS by 2028 and S$7.0B for Microsoft by 2029. There is a second track outside the Budget: GIC and Temasek took stakes in Anthropic and OpenAI across 2025–2026. Temasek Review 2026 gives a target that can be checked: AI-related investment goes from 6% to 10–15% of the portfolio by March 2031 (not counting the spending of its Singapore portfolio companies).',
    shortcoming:
      '政府没有公布这些承诺已经花出多少：公共 AI 研究和企业算力计划都没有支出数字。几笔承诺互有重叠（最多 S$500M 的算力在 2024 年的 S$1B 之内），跨年比较要小心。钱花在算力和大企业上较多，SME 端补贴渗透不够。',
    shortcomingEn:
      'The Government does not publish how much of these pledges is spent: no spending figure exists for public AI research or the Enterprise Compute Initiative. Some pledges overlap (the compute sum of up to S$500M is inside the S$1B of 2024), so comparisons across years need care. Most money goes to compute and large enterprises; SME-side support does not reach far.',
    relatedPostSlugs: ['sovereign-capital-frontier-ai'],
    metrics: [
      // Derived at render time from the capital ledger (ai-capital.ts) —
      // the amplification ratio, computed, never hand-copied.
      ...capitalMetricRows(),
      {
        name: '政府 AI 专项投入',
        nameEn: 'Government AI commitments',
        value:
          '> S$2B：2024 年预算案 S$1B+（五年；算力、人才、产业）+ 公共 AI 研究 S$1B+（2025–2030）；另有企业算力计划最多 S$150M',
        valueEn:
          '> S$2B: Budget 2024 S$1B+ (five years; compute, talent, industry) + public AI research S$1B+ (2025–2030); plus up to S$150M for the Enterprise Compute Initiative',
        source: 'Budget 2024 / MDDI, 2024–2026',
        sourceEn: 'Budget 2024 / MDDI, 2024–2026',
        sourceUrl: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
        asOfDate: '2026-05',
      },
      {
        name: '公共 AI 研究投资 (2025-2030)',
        nameEn: 'Public AI R&D investment (2025-2030)',
        value: '> S$1B（五年，国家 AI 研发计划）',
        valueEn: '> S$1B (five years, National AI R&D Plan)',
        source: 'MDDI, 2026.1.24',
        sourceEn: 'MDDI, 2026-01-24',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/singapore-invests-over-s-1-billion-in-national-ai-research-and-development-plan-to-strengthen-ai-research-capabilities-and-our-position-as-global-ai-hub/',
        asOfDate: '2026-01-24',
      },
      {
        name: '私人 AI 投资',
        nameEn: 'Private AI investment',
        value: 'US$1.82B（2025）；2013–2025 累计 US$9.09B；2025 年新获融资的 AI 公司 49 家',
        valueEn: 'US$1.82B (2025); US$9.09B for 2013–2025; 49 newly funded AI companies in 2025',
        source: 'Stanford AI Index 2026',
        sourceEn: 'Stanford AI Index 2026',
        sourceUrl: 'https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf',
        asOfDate: '2025',
      },
      {
        name: 'AI 计算专项',
        nameEn: 'AI compute allocation',
        value: '最多 S$500M（先进芯片；含在 2024 年的 S$1B 内）',
        valueEn: 'Up to S$500M (advanced chips; inside the S$1B of 2024)',
        source: 'Budget 2024 / EDB, 2024.2',
        sourceEn: 'Budget 2024 / EDB, 2024-02',
        sourceUrl:
          'https://www.edb.gov.sg/en/news-and-insights/singapore-goes-full-throttle-on-ai-to-secure-future-for-workforce-allocates-s500m-for-advanced-hardware',
        asOfDate: '2024-02',
      },
      {
        name: '下一代超算投资',
        nameEn: 'Next-generation supercomputer',
        value: 'S$270M 计划；ASPIRE 2B 于 2026-06-08 启用（最高 115 PFLOPS，1,536 张 NVIDIA H200）',
        valueEn: 'S$270M programme; ASPIRE 2B launched on 2026-06-08 (up to 115 PFLOPS, 1,536 NVIDIA H200 GPUs)',
        source: 'NSCC, 2026.6.8',
        sourceEn: 'NSCC, 2026-06-08',
        sourceUrl:
          'https://www.nscc.sg/wp-content/uploads/2026/06/Singapore-Launches-Next-Generation-Supercomputer-to-Scale-AI-Scientific-Discovery-and-Hybrid-Quantum-Research-1.pdf',
        asOfDate: '2026-06-08',
      },
      {
        name: 'AI 科学计划',
        nameKo: 'AI 과학 계획',
        nameJa: 'AI 科学計画',
        nameEn: 'AI for Science programme',
        value: 'S$120M',
        valueEn: 'S$120M',
        source: 'Smart Nation 2.0, 2024.10',
        sourceEn: 'Smart Nation 2.0, 2024-10',
        sourceUrl: 'https://www.mddi.gov.sg/newsroom/further-120m-investment-in-ai-for-science/',
        asOfDate: '2024-10-01',
      },
      {
        name: 'RIE2030 研发总投入',
        nameKo: 'RIE2030 R&D 총 투입',
        nameJa: 'RIE2030 研究開発総投入',
        nameEn: 'RIE2030 total R&D budget',
        value: 'S$37B（含 AI 相关，2026-2030）',
        valueKo: 'S$37B (AI 관련 포함, 2026-2030)',
        valueJa: 'S$37B（AI 関連を含む、2026-2030）',
        valueEn: 'S$37B (incl. AI-related, 2026-2030)',
        source: 'NRF, 2025.12',
        sourceEn: 'NRF, 2025-12',
        sourceUrl:
          'https://www.singaporebudget.gov.sg/budget-speech/budget-statement/b-advance-our-refreshed-economic-strategy',
      },
      {
        name: 'AI Singapore 初始拨款',
        nameKo: 'AI Singapore 초기 배정',
        nameJa: 'AI Singapore 初期配分',
        nameEn: 'AI Singapore seed funding',
        value: 'S$150M',
        valueEn: 'S$150M',
        source: 'NRF, 2017',
        sourceEn: 'NRF, 2017',
        sourceUrl: 'https://aisingapore.org/',
      },
      {
        name: '科技巨头基础设施承诺',
        nameEn: 'Big Tech infrastructure commitments',
        value: 'AWS S$23.5B（至 2028）/ Microsoft S$7.0B（至 2029）/ Google US$5B',
        valueEn: 'AWS S$23.5B (by 2028) / Microsoft S$7.0B (by 2029) / Google US$5B',
        source: 'MDDI 国家 AI 战略更新, 2026.5；EDB',
        sourceEn: 'MDDI National AI Strategy update, 2026-05; EDB',
        sourceUrl: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
        asOfDate: '2026-05',
      },
      {
        name: 'OpenAI for Singapore',
        nameKo: 'OpenAI for Singapore',
        nameJa: 'OpenAI for Singapore',
        nameEn: 'OpenAI for Singapore',
        value: 'S$300M+ 承诺；200+ 本地技术岗位',
        valueKo: 'S$300M+ 약속; 200개 이상 현지 기술 직무',
        valueJa: 'S$300M+ コミットメント；200 以上の現地技術職',
        valueEn: 'S$300M+ commitment; 200+ Singapore-based technical roles',
        source: 'OpenAI / MDDI, 2026.5',
        sourceKo: 'OpenAI / MDDI, 2026.5',
        sourceJa: 'OpenAI / MDDI, 2026.5',
        sourceEn: 'OpenAI / MDDI, 2026-05',
        sourceUrl: 'https://openai.com/index/introducing-openai-for-singapore/',
        asOfDate: '2026-05-19',
      },
      {
        name: 'AI 创业融资总额',
        nameEn: 'AI startup funding (cumulative)',
        value: 'US$14.6B（188 家获融资公司累计，含风投和私募；共 729 家 AI 公司，Tracxn 口径）',
        valueEn:
          'US$14.6B (188 funded companies, venture capital and private equity; 729 AI companies in total, per Tracxn)',
        source: 'Tracxn, 2026.12',
        sourceEn: 'Tracxn, 2026-12',
        sourceUrl:
          'https://tracxn.com/d/artificial-intelligence/ai-startups-in-singapore/__YBFhVmcmOHEexm4oJQjCpjL_x5V8m4mhfvfBLMMT4pI',
        asOfDate: '2026-12-20',
      },
      {
        name: 'Budget 2026 AI 税收激励',
        nameKo: 'Budget 2026 AI 세제 인센티브',
        nameJa: 'Budget 2026 AI 税控除',
        nameEn: 'Budget 2026 AI tax incentive',
        value: '400% 税前扣除（上限 S$50K/年，YA2027-2028）',
        valueKo: '400% 세전 공제（상한 S$50K/연도, YA2027-2028）',
        valueJa: '400% 税前控除（上限 S$50K/年、YA2027-2028）',
        valueEn: '400% tax deduction (cap S$50K/year, YA2027-2028)',
        source: 'Budget 2026, 2026.2',
        sourceEn: 'Budget 2026, 2026-02',
        sourceUrl:
          'https://www.singaporebudget.gov.sg/budget-speech/budget-statement/c-harness-ai-as-a-strategic-advantage',
      },
      {
        name: 'Microsoft 数据中心投资',
        nameEn: 'Microsoft data centre investment',
        value: 'US$5.5B（2025–2029，云与 AI 基础设施及运营）',
        valueEn: 'US$5.5B (2025–2029, cloud and AI infrastructure and operations)',
        source: 'Microsoft, 2026.4.1',
        sourceEn: 'Microsoft, 2026-04-01',
        sourceUrl:
          'https://news.microsoft.com/source/asia/2026/04/01/microsoft-announces-5-5-billion-spend-and-new-microsoft-elevate-programs-to-support-every-tertiary-student-educator-and-nonprofit-to-power-singapores-ai-future/',
        asOfDate: '2026-04-01',
      },
      {
        name: 'AWS 数据中心投资',
        nameEn: 'AWS data centre investment',
        value: 'S$12B（2024–2028），累计超过 S$23B；2026 年 12 月与 EDB 签备忘录，拟新增 100MW 数据中心容量',
        valueEn:
          'S$12B (2024–2028), more than S$23B in total; MOU with EDB in December 2026 on a proposed 100 MW of new data centre capacity',
        source: 'EDB / AWS, 2026.12',
        sourceEn: 'EDB / AWS, 2026-12',
        sourceUrl:
          'https://www.edb.gov.sg/en/news-and-insights/aws-and-edb-sign-memorandum-of-understanding-on-proposed-100mw-of-new-data-centre-capacity-in-singapore',
        asOfDate: '2026-12',
      },
      {
        name: 'Google 数据中心 + AI 投资',
        nameEn: 'Google data centre + AI investment',
        value: 'US$5B（四座数据中心和云区域）',
        valueEn: 'US$5B (four data centres and cloud regions)',
        source: 'EDB / Google, 2026.2',
        sourceEn: 'EDB / Google, 2026-02',
        sourceUrl:
          'https://www.edb.gov.sg/en/news-and-insights/google-deepens-ai-investment-in-singapore-with-expanded-rnd',
        asOfDate: '2026-02',
      },
      {
        name: 'Enterprise Compute Initiative (ECI)',
        nameEn: 'Enterprise Compute Initiative (ECI)',
        value: '最多 S$150M（2025 年预算案）；350 多家企业已加入',
        valueEn: 'Up to S$150M (Budget 2025); more than 350 companies onboarded',
        source: 'MDDI 国家 AI 战略更新, 2026.5',
        sourceEn: 'MDDI National AI Strategy update, 2026-05',
        sourceUrl: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
        asOfDate: '2026-05',
      },
      {
        name: 'Anchor Fund @ 65 第二批',
        nameKo: 'Anchor Fund @ 65 제2배치',
        nameJa: 'Anchor Fund @ 65 第二陣',
        nameEn: 'Anchor Fund @ 65 (second tranche)',
        value: 'S$1.5B（IPO 锚定基金，2026）',
        valueKo: 'S$1.5B（IPO 앵커 펀드, 2026）',
        valueJa: 'S$1.5B（IPO アンカーファンド、2026）',
        valueEn: 'S$1.5B (IPO anchor fund, 2026)',
        source: 'Budget 2026, 2026.2',
        sourceEn: 'Budget 2026, 2026-02',
        sourceUrl:
          'https://www.singaporebudget.gov.sg/budget-speech/budget-statement/b-advance-our-refreshed-economic-strategy',
      },
      {
        name: 'Financial Sector Development Fund 注资',
        nameEn: 'Financial Sector Development Fund top-up',
        value: 'S$1.5B（扩大股市发展计划；不是 AI 专项）',
        valueEn: 'S$1.5B (expands the Equity Market Development Programme; not an AI fund)',
        source: 'Budget 2026, 2026.2',
        sourceEn: 'Budget 2026, 2026-02',
        sourceUrl:
          'https://www.singaporebudget.gov.sg/budget-speech/budget-statement/b-advance-our-refreshed-economic-strategy',
        asOfDate: '2026-02',
      },
      {
        name: 'BCA BETC Grant',
        nameEn: 'BCA BETC Grant',
        value: 'S$100M（建造业数字基建，2025 起）',
        valueKo: 'S$100M（건설업 디지털 기반 시설, 2025년부터）',
        valueJa: 'S$100M（建設業デジタル基盤、2025 年から）',
        valueEn: 'S$100M (built environment digital infrastructure, from 2025)',
        source: 'BCA, 2025',
        sourceEn: 'BCA, 2025',
        sourceUrl:
          'https://www1.bca.gov.sg/resources/newsroom/built-environment-sector-gets-a-100m-boost-to-drive-next-phase-of-industry-transformation-complementing-taskforce-efforts-to-strengthen-business-sustainability-and-talent-pipelines/',
      },
      {
        name: 'Built Environment AI CoE',
        nameEn: 'Built Environment AI CoE',
        value: 'S$30M（国家发展部与 SUTD，2026 年 2 月宣布）',
        valueEn: 'S$30M (MND with SUTD, announced February 2026)',
        source: 'MND / BCA, 2026.2.5',
        sourceEn: 'MND / BCA, 2026-02-05',
        sourceUrl:
          'https://www1.bca.gov.sg/resources/newsroom/stronger-support-and-partnerships-to-bring-urban-innovations-to-the-market/',
        asOfDate: '2026-02-05',
      },
      {
        name: 'NEA Weather Science Programme',
        nameEn: 'NEA Weather Science Programme',
        value: 'S$25M（2024 起）',
        valueKo: 'S$25M（2024년부터）',
        valueJa: 'S$25M（2024 年から）',
        valueEn: 'S$25M (from 2024)',
        source: 'NEA, 2024',
        sourceEn: 'NEA, 2024',
        sourceUrl: 'https://www.nea.gov.sg/',
      },
      {
        name: 'HTX 人形机器人中心 (H2RC)',
        nameKo: 'HTX 휴머노이드 로봇 센터 (H2RC)',
        nameJa: 'HTX ヒューマノイドロボットセンター(H2RC)',
        nameEn: 'HTX Humanoid Robotics Centre (H2RC)',
        value: 'S$100M（2026 Q2 启动）',
        valueKo: 'S$100M（2026 Q2 시작）',
        valueJa: 'S$100M（2026 Q2 開始）',
        valueEn: 'S$100M (launching Q2 2026)',
        source: 'HTX, 2026',
        sourceEn: 'HTX, 2026',
        sourceUrl: 'https://www.htx.gov.sg/',
      },
      {
        name: 'National Multimodal LLM Programme',
        nameEn: 'National Multimodal LLM Programme',
        value: 'S$70M（A*STAR 主导）',
        valueKo: 'S$70M（A*STAR 주도）',
        valueJa: 'S$70M（A*STAR が主導）',
        valueEn: 'S$70M (led by A*STAR)',
        source: 'A*STAR / AISG',
        sourceEn: 'A*STAR / AISG',
        sourceUrl: 'https://www.a-star.edu.sg/',
      },
    ],
    relatedLeverNumbers: [1],
  },
  {
    id: 'talent',
    kind: 'quantified',
    icon: '👩‍💻',
    title: '人才储备',
    titleKo: '인재 보유',
    titleJa: '人材貯蔵',
    titleEn: 'Talent Pipeline',
    oneLiner: '人够不够、自给率多少？',
    oneLinerKo: '인력이 충분한가, 자급률은 얼마인가?',
    oneLinerJa: '十分な人材がいるか、自給率はどの程度か？',
    oneLinerEn: 'Are there enough people, and how self-sufficient is the supply?',
    trend: 'up',
    headline: '6,000+ / 15,000',
    headlineEn: '6,000+ / 15,000',
    // The 5,000-of-15,000 figure comes from the MDDI NAIRD announcement
    // (Jan 2026); the live jobs-index row carries its own per-row stamp.
    headlineAsOf: '2025-05',
    benchmark: 'IMDA 2025 年 5 月的人数；之后没有公布新数字',
    benchmarkEn: 'IMDA count of May 2025; no newer count is published',
    progress: {
      current: '6,000+',
      currentEn: '6,000+',
      target: '15,000（约 2029 年）',
      targetEn: '15,000 (about 2029)',
      pct: 40,
      description:
        '目标在 2024 年 3 月提出：五年内从不到 5,000 人增加到 15,000 人。部长 2025 年 3 月说一年增加近 25%。',
      descriptionEn:
        'The target is from March 2024: from under 5,000 to 15,000 in five years. In March 2025 the Minister said the pool grew by nearly 25% in one year.',
      url: 'https://www.mddi.gov.sg/newsroom/speech-by-minister-josephine-teo-at-the-committee-of-supply-debate-2025/',
    },
    rankingAnchors: [
      {
        source: 'SkillsFuture (2025)',
        rank: '105,000+ 人 / 137,000 人次 / 约 1,600 门 AI 课程',
        rankEn: '105,000+ people / 137,000 training places / about 1,600 AI courses',
        url: 'https://www.moe.gov.sg/news/parliamentary-replies/20260203-take-up-rate-of-skillsfuture-supported-ai-related-training-course',
      },
      {
        source: 'TeSA（IMDA 年报 2025/26）',
        sourceEn: 'TeSA (IMDA Annual Report 2025/26)',
        rank: '24,300+ 本地人就业 + 440,000+ 人技能提升（自 2016）',
        rankEn: '24,300+ locals placed + 440,000+ people upskilled (since 2016)',
        url: 'https://www.imda.gov.sg/assets/1b26d928-5c96-405c-bb0a-d3e2964974dd.pdf',
      },
      {
        source: 'IMDA SGDE 2026',
        rank: '科技从业人员 222,200 人（2025，+3.8%）',
        rankEn: '222,200 tech professionals (2025, +3.8%)',
        url: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
      },
    ],
    judgment:
      '政府的目标是把 AI 从业者从不到 5,000 人增加到 15,000 人。最新的人数是 IMDA 2025 年 5 月说的 6,000 多人，之后没有更新。培训规模在涨：2025 年有 105,000 多人上了 SkillsFuture 支持的 AI 课程，TeSA 自 2016 年安置了 24,300 多名本地人。深度培养的规模小：AIAP 自 2018 年培养了 400 多人。2026 年的调查里，85.7% 的受访工人在工作中用 AI 工具。使用已经普及，缺的是能做 AI 的人。',
    judgmentEn:
      'The target is to grow the pool of AI practitioners from under 5,000 to 15,000. The newest count is "more than 6,000", given by IMDA in May 2025; no update came after it. Training volume grows: in 2025 more than 105,000 people took AI courses supported by SkillsFuture, and TeSA has placed more than 24,300 locals since 2016. Deep training is small: AIAP has trained just over 400 people since 2018. In the 2026 survey, 85.7% of workers use AI tools at work. Use is common; the shortage is in people who can build AI.',
    shortcoming:
      '政府不定期公布 AI 从业者人数，目标进度很难核对；AIAP 八年培养 400 多人，产能小；本地名校 AI 博士流失率高（去美/去工业界）；“AI 双语”10 万人计划还没有公布参加人数；非工程岗位（产品、设计、销售）培训供给薄弱。',
    shortcomingEn:
      'The Government does not publish the practitioner count on a schedule, so progress to the target is hard to check. AIAP trained just over 400 people in eight years. Top local AI PhDs leave for the US or industry. The "AI Bilingual" plan for 100,000 workers has no published take-up. Non-engineering AI roles (product, design, sales) have few training places.',
    metrics: [
      // Live demand-side row derived at render time from the AI Jobs Index
      // (src/data/ai-jobs-index.ts).
      ...jobsIndexMetricRows(),
      {
        name: 'AI 专业人才目标',
        nameEn: 'AI practitioner target',
        value: '不到 5,000 → 15,000（五年，2024 年 3 月提出）；IMDA 2025 年 5 月：现有 6,000 多人',
        valueEn: 'Under 5,000 → 15,000 (five years, stated March 2024); IMDA in May 2025: more than 6,000 now',
        source: 'MDDI COS 2025；IMDA（EDB 转载）, 2025.5',
        sourceEn: 'MDDI COS 2025; IMDA (via EDB), 2025-05',
        sourceUrl:
          'https://www.edb.gov.sg/en/business-insights/insights/singapore-doubles-down-on-ai-with-800-new-training-spaces-500-business-projects',
        asOfDate: '2025-05',
      },
      {
        name: '科技从业人员',
        nameEn: 'Tech professionals',
        value: '222,200 人（2025，同比 +3.8%）',
        valueEn: '222,200 (2025, +3.8% year on year)',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        asOfDate: '2025',
      },
      {
        name: 'SkillsFuture AI 培训',
        nameEn: 'SkillsFuture AI training',
        value: '105,000+ 人，137,000 人次，约 1,600 门 AI 课程（2025）',
        valueEn: '105,000+ people, 137,000 training places, about 1,600 AI courses (2025)',
        source: 'MOE 国会答复, 2026.2.3',
        sourceEn: 'MOE parliamentary reply, 2026-02-03',
        sourceUrl:
          'https://www.moe.gov.sg/news/parliamentary-replies/20260203-take-up-rate-of-skillsfuture-supported-ai-related-training-course',
        asOfDate: '2025',
      },
      {
        name: 'TeSA 科技人才安置',
        nameEn: 'TeSA tech jobs placed',
        value: '24,300+ 本地人就业（自 2016）',
        valueEn: '24,300+ locals placed (since 2016)',
        source: 'IMDA 年报 2025/26, 2026.10',
        sourceEn: 'IMDA Annual Report 2025/26, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/1b26d928-5c96-405c-bb0a-d3e2964974dd.pdf',
      },
      {
        name: 'TeSA 技能提升',
        nameEn: 'TeSA reskilling',
        value: '440,000+ 人（自 2016）',
        valueEn: '440,000+ people (since 2016)',
        source: 'IMDA 年报 2025/26, 2026.10',
        sourceEn: 'IMDA Annual Report 2025/26, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/1b26d928-5c96-405c-bb0a-d3e2964974dd.pdf',
      },
      {
        name: 'AIAP 学徒计划',
        nameEn: 'AIAP apprenticeship',
        value: '自 2018 年培养 400 多名 AI 从业者；85% 以上进入各行业的 AI 工程岗位，15% 留在 AISG',
        valueEn:
          'Over 400 AI practitioners trained since 2018; over 85% took AI engineering roles across the economy, 15% joined AISG',
        source: 'MDDI 国会答复, 2026.2.24',
        sourceEn: 'MDDI parliamentary reply, 2026-02-24',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/mddi-s-response-to-pq-on-impact-assessment-of-investments-into-ai-manpower-and-capability-development-from-2022-to-date/',
        asOfDate: '2026-02-24',
      },
      {
        name: 'Google AI 技能倡议',
        nameEn: 'Google AI skills initiative',
        value: '28,000 人（Skills Ignition SG）；目标 2027 年覆盖 50,000 名学生和教师',
        valueEn: '28,000 people (Skills Ignition SG); target 50,000 students and educators by 2027',
        source: 'Google, 2026.2.10',
        sourceEn: 'Google, 2026-02-10',
        sourceUrl: 'https://blog.google/company-news/inside-google/around-the-globe/google-asia/google-singapore-2026/',
        asOfDate: '2026-02-10',
      },
      {
        name: '职场 AI 使用率',
        nameEn: 'Workplace AI usage',
        value: '85.7% 的受访工人在工作中用 AI 工具（2026；2025 年为 77.6%）；用 AI 的工人里 72.9% 说效率提高',
        valueEn:
          '85.7% of surveyed workers use AI tools at work (2026; 77.6% in 2025); 72.9% of AI-using workers report higher productivity',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        asOfDate: '2026-10',
      },
      {
        name: 'AI 培训需求',
        nameEn: 'AI training need',
        value: '三分之二以上受访工人认为需要 AI 培训；过去 12 个月参加过的占 36.7%',
        valueEn:
          'More than two-thirds of surveyed workers see a need for AI training; 36.7% attended AI training in the past 12 months',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        asOfDate: '2026-10',
      },
      {
        name: 'AI Springboard 企业计划',
        nameEn: 'AI Springboard enterprise scheme',
        value: '300 家企业；AWS 给每家最高 S$600,000 的云额度和培训，政府承担顾问费最高 S$105,000',
        valueEn:
          '300 enterprises; AWS gives up to S$600,000 in cloud credits and training, the Government pays up to S$105,000 of consulting costs',
        source: 'EDB / AWS, 2025.6',
        sourceEn: 'EDB / AWS, 2025-06',
        sourceUrl:
          'https://www.edb.gov.sg/en/about-edb/media-releases-publications/aws-disg-launch-ai-springboard-to-support-300-firms.html',
        asOfDate: '2025-06',
      },
      {
        name: 'NAIIP 国家 AI 影响计划',
        nameEn: 'NAIIP National AI Impact Programme',
        value:
          '三年支持 10,000 家企业 + 100,000 名“AI 双语”工人；另让 40,000 名科技从业者提升技能（三年）；尚未公布进度',
        valueEn:
          '10,000 enterprises in three years + 100,000 "AI Bilingual" workers; also 40,000 tech professionals to upskill in three years; no progress figure is published',
        source: 'MDDI, 2026.3；国家 AI 战略更新, 2026.5',
        sourceEn: 'MDDI, 2026-03; National AI Strategy update, 2026-05',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/national-ai-impact-programme--empowering-enterprises-and-workers-to-transform-with-ai/',
        asOfDate: '2026-05',
      },
      {
        name: 'AI Bilingual 100K 计划',
        nameKo: 'AI 이중언어 100K 계획',
        nameJa: 'AI 双言語 100K 計画',
        nameEn: 'AI Bilingual 100K programme',
        value: '首批落地：会计 (ISCA) + 法律 (SAL/SCCA)，1H 2026 上线',
        valueKo: '첫 번째 시행: 회계(ISCA) + 법률(SAL/SCCA), 2026년 상반기 출시',
        valueJa: '初回配備：会計(ISCA) + 法律(SAL/SCCA)、1H 2026 上線',
        valueEn: 'First waves: accounting (ISCA) + legal (SAL/SCCA), launching H1 2026',
        source: 'MDDI COS 2026',
        sourceEn: 'MDDI COS 2026',
        sourceUrl: 'https://sprs.parl.gov.sg/search/#/sprs3topic?reportid=budget-2895',
      },
      {
        name: 'SkillsFuture AI 课程补贴',
        nameKo: 'SkillsFuture AI 과정 지원금',
        nameJa: 'SkillsFuture AI コース補助',
        nameEn: 'SkillsFuture AI course subsidy',
        value: '50% / 70% 分层补贴 + Mid-Career S$4,000 Credit',
        valueKo: '50% / 70% 계층별 지원금 + Mid-Career S$4,000 크레딧',
        valueJa: '50% / 70% 段階的補助 + ミッドキャリア S$4,000 クレジット',
        valueEn: '50% / 70% tiered subsidy + Mid-Career S$4,000 Credit',
        source: 'SSG, 2026',
        sourceEn: 'SSG, 2026',
        sourceUrl: 'https://www.skillsfuture.gov.sg/',
      },
      {
        name: '100E Programme（AI Singapore）',
        nameEn: '100E Programme (AI Singapore)',
        value: '每项目 S$150K 共投，累计 100+ 完成',
        valueKo: '프로그램당 S$150K 투자, 누적 100+ 완료',
        valueJa: '各プロジェクト S$150K 共同投資、累計 100+ 完了',
        valueEn: 'S$150K co-investment per project, 100+ completed',
        source: 'AISG',
        sourceEn: 'AISG',
        sourceUrl: 'https://aisingapore.org/innovation/100e/',
      },
    ],
    relatedLeverNumbers: [3],
  },
  {
    id: 'compute',
    kind: 'quantified',
    icon: '🖥️',
    title: '算力底座',
    titleKo: '연산력 기반',
    titleJa: '計算能力基盤',
    titleEn: 'Compute Stack',
    oneLiner: '跑得起前沿模型吗？',
    oneLinerKo: '최전선 모델을 운영할 수 있을까?',
    oneLinerJa: '最先端モデルを実行できるか？',
    oneLinerEn: 'Can it run frontier models?',
    trend: 'flat',
    // i18n-allow-unpaired — language-neutral metric value (megawatts); record's zh title is `算力底座`
    headline: '1.6 GW+',
    headlineEn: '1.6 GW+',
    // "more than 1.6 gigawatts of data centre capacity": MDDI release on the
    // Digital Infrastructure Bill, 2026-09-08.
    headlineAsOf: '2026-09',
    benchmark: '数据中心容量（官方口径）；国家超算 ASPIRE 2B 最高 115 PFLOPS',
    benchmarkEn: 'Data centre capacity (official figure); national supercomputer ASPIRE 2B at up to 115 PFLOPS',
    progress: {
      description:
        '绿色数据中心路线图的目标是近期新增至少 300MW（目标，不是已分配）。2026 年 8 月 DC-CFA2 暂定分配 200MW（四家各 50MW，至少 50% 绿色能源），政府说 18 到 24 个月后再评估下一轮。2026 年 12 月 EDB 与 AWS 签备忘录，拟另给 100MW。',
      descriptionEn:
        'The Green Data Centre Roadmap aims for at least 300 MW of new capacity in the near term (an aim, not an allocation). In August 2026, DC-CFA2 provisionally allocated 200 MW (50 MW to each of four operators, at least 50% green energy); the next call is reviewed in 18 to 24 months. In December 2026, EDB and AWS signed an MOU on a proposed further 100 MW.',
    },
    rankingAnchors: [
      {
        source: 'MDDI（2026.9）',
        sourceEn: 'MDDI (2026-09)',
        rank: '数据中心容量超过 1.6GW',
        rankEn: 'More than 1.6 GW of data centre capacity',
        url: 'https://www.mddi.gov.sg/newsroom/new-digital-infrastructure-bill-to-strengthen-the-foundations-for-singapore-s-digital-economy/',
      },
      {
        source: 'NSCC ASPIRE 2B（2026.6）',
        sourceEn: 'NSCC ASPIRE 2B (2026-06)',
        rank: '最高 115 PFLOPS，1,536 张 NVIDIA H200',
        rankEn: 'Up to 115 PFLOPS, 1,536 NVIDIA H200 GPUs',
        url: 'https://www.nscc.sg/wp-content/uploads/2026/06/Singapore-Launches-Next-Generation-Supercomputer-to-Scale-AI-Scientific-Discovery-and-Hybrid-Quantum-Research-1.pdf',
      },
      {
        source: 'EDB / IMDA DC-CFA2（2026.8）',
        sourceEn: 'EDB / IMDA DC-CFA2 (2026-08)',
        rank: '暂定分配 200MW 新容量',
        rankEn: '200 MW of new capacity, provisionally allocated',
        url: 'https://www.edb.gov.sg/en/about-edb/media-releases-publications/four-data-centre-proposals-selected-as-part-of-second-data-centre.html',
      },
    ],
    judgment:
      '国家科研算力在 2026 年 6 月换代：ASPIRE 2B 最高 115 PFLOPS，NSCC 说接近现有国家系统总和的四倍（ASPIRE 2A+ 为 21.7 PFLOPS）。商用侧有超过 1.6GW 的数据中心容量，政府 2026 年 10 月说市场供应足够应付目前的需求。HTX 自有 B200 SuperPOD。趋势标为持平（→）有两个原因。第一，新增容量受电力和绿电条件限制，每一轮只放一两百兆瓦。第二，2026 年 11 月 19 日起，美国要求向新加坡出口先进芯片须申请许可证，总部在美国的公司有豁免。',
    judgmentEn:
      'National research compute moved up a generation in June 2026: ASPIRE 2B gives up to 115 PFLOPS, close to four times the current national systems combined (ASPIRE 2A+ gives 21.7 PFLOPS). On the commercial side, data centre capacity is more than 1.6 GW, and in October 2026 the Government said market supply meets current needs. HTX owns a B200 SuperPOD. The trend is flat (→) for two reasons. First, power and green-energy conditions limit new capacity to one or two hundred megawatts in each round. Second, from 19 November 2026 the United States requires a licence to export advanced chips to Singapore, with an exemption for companies headquartered in the United States.',
    shortcoming:
      '电力配额和绿电条件限制扩张，下一轮容量征集要 18 到 24 个月后才评估；前沿芯片全靠进口，2026 年 11 月起还要美国的许可证，地缘风险已经成为实际约束；自研芯片或定制 ASIC 缺位；东南亚邻国（马来西亚、印尼）正在抢容量，新加坡的"算力中心"地位不是天然的。',
    shortcomingEn:
      'Power quotas and green-energy conditions limit expansion; the next capacity call is reviewed only in 18 to 24 months. Frontier chips are all imported, and from November 2026 they also need a US licence, so the geopolitical risk is now a real constraint. Domestic chip or custom-ASIC capability is absent. Regional rivals (Malaysia, Indonesia) compete for capacity — the "compute hub" status of Singapore is not a given.',
    metrics: [
      {
        name: '数据中心容量',
        nameEn: 'Data centre capacity',
        value: '超过 1.6GW',
        valueEn: 'More than 1.6 GW',
        source: 'MDDI, 2026.9.8',
        sourceEn: 'MDDI, 2026-09-08',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/new-digital-infrastructure-bill-to-strengthen-the-foundations-for-singapore-s-digital-economy/',
        asOfDate: '2026-09-08',
      },
      {
        name: 'DC-CFA2 新增容量分配',
        nameEn: 'DC-CFA2 new capacity allocation',
        value:
          '暂定分配 200MW，四家运营商各 50MW（Digital Realty / Equinix / Keppel / STT GDC），至少 50% 绿色能源；18 到 24 个月后评估下一轮',
        valueEn:
          '200 MW provisionally allocated, 50 MW each to Digital Realty / Equinix / Keppel / STT GDC, at least 50% green energy; next call reviewed in 18 to 24 months',
        source: 'EDB / IMDA, 2026.8.21',
        sourceEn: 'EDB / IMDA, 2026-08-21',
        sourceUrl:
          'https://www.edb.gov.sg/en/about-edb/media-releases-publications/four-data-centre-proposals-selected-as-part-of-second-data-centre.html',
        asOfDate: '2026-08-21',
      },
      {
        name: '绿色数据中心路线图',
        nameEn: 'Green Data Centre Roadmap',
        value: '近期新增至少 300MW（目标，不是已分配）',
        valueEn: 'At least 300 MW of additional capacity in the near term (an aim, not an allocation)',
        source: 'MDDI 国会答复, 2024.11',
        sourceEn: 'MDDI parliamentary reply, 2024-11',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/pq-on-current-projected-ai-specific-compute-available-national-cloud/',
        asOfDate: '2024-11',
      },
      {
        name: 'AWS 新增容量备忘录',
        nameEn: 'AWS capacity MOU',
        value: '拟分配 100MW 数据中心容量，条款待定',
        valueEn: 'Proposed allocation of 100 MW of data centre capacity; terms not final',
        source: 'EDB / AWS, 2026.12',
        sourceEn: 'EDB / AWS, 2026-12',
        sourceUrl:
          'https://www.edb.gov.sg/en/news-and-insights/aws-and-edb-sign-memorandum-of-understanding-on-proposed-100mw-of-new-data-centre-capacity-in-singapore',
        asOfDate: '2026-12',
      },
      {
        name: 'NSCC ASPIRE 2B',
        nameEn: 'NSCC ASPIRE 2B',
        value: '2026-06-08 启用；最高 115 PFLOPS；1,536 张 NVIDIA H200；184,320 个 CPU 核',
        valueEn: 'Launched 2026-06-08; up to 115 PFLOPS; 1,536 NVIDIA H200 GPUs; 184,320 CPU cores',
        source: 'NSCC, 2026.6.8',
        sourceEn: 'NSCC, 2026-06-08',
        sourceUrl:
          'https://www.nscc.sg/wp-content/uploads/2026/06/Singapore-Launches-Next-Generation-Supercomputer-to-Scale-AI-Scientific-Discovery-and-Hybrid-Quantum-Research-1.pdf',
        asOfDate: '2026-06-08',
      },
      {
        name: 'NSCC ASPIRE 2A+',
        nameEn: 'NSCC ASPIRE 2A+',
        value: '320 张 NVIDIA H100，21.7 PFLOPS',
        valueEn: '320 NVIDIA H100 GPUs, 21.7 PFLOPS',
        source: 'MDDI 国家 AI 战略更新, 2026.5',
        sourceEn: 'MDDI National AI Strategy update, 2026-05',
        sourceUrl: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
        asOfDate: '2026-05',
      },
      {
        name: '国家先进算力平台',
        nameEn: 'National advanced compute platform',
        value: '规划中：把本地设施、云服务和海外伙伴中心接成一个国家平台',
        valueEn:
          'Planned: one national platform that joins local infrastructure, cloud services and partner centres abroad',
        source: 'MDDI 国家 AI 战略更新, 2026.5',
        sourceEn: 'MDDI National AI Strategy update, 2026-05',
        sourceUrl: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
        asOfDate: '2026-05',
      },
      {
        name: '商用 GPU 集群',
        nameKo: '상용 GPU 클러스터',
        nameJa: '商用 GPU クラスター',
        nameEn: 'Commercial GPU clusters',
        value: 'SMC 最高 2,048 张 H100/集群；Singtel GPU-as-a-Service',
        valueKo: 'SMC 최대 2,048개 H100/클러스터; Singtel GPU-as-a-Service',
        valueJa: 'SMC 最高 2,048 張 H100/クラスター；Singtel GPU-as-a-Service',
        valueEn: 'SMC up to 2,048 H100s per cluster; Singtel GPU-as-a-Service',
        source: 'Introl, 2025.8',
        sourceEn: 'Introl, 2025-08',
        sourceUrl: 'https://www.imda.gov.sg/',
      },
      {
        name: 'NVIDIA 营收里的新加坡',
        nameEn: 'Singapore in NVIDIA revenue',
        value:
          '按客户总部计，新加坡并入“其他”：巴西、印尼、马来西亚、新加坡、泰国合计不到总营收 1%。此前流传的“占 15%”是按开票地计算的旧口径',
        valueEn:
          'By customer headquarters, Singapore is inside "Other": Brazil, Indonesia, Malaysia, Singapore and Thailand together are less than 1% of total revenue. The earlier "15%" figure used the billing location',
        source: 'NVIDIA 10-Q（截至 2026.10.25）',
        sourceEn: 'NVIDIA 10-Q (quarter ended 2026-10-25)',
        sourceUrl: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/R20.htm',
        asOfDate: '2026-10-25',
      },
      {
        name: '5G 覆盖',
        nameKo: '5G 커버리지',
        nameJa: '5G カバレッジ',
        nameEn: '5G coverage',
        value: '95%+ 独立组网全国覆盖（2022.7 达成，提前 3 年）',
        valueKo: '95%+ 독립형 네트워크 전국 커버리지（2022.7 달성, 3년 앞당김）',
        valueJa: '95%+ スタンドアロンネットワーク全国カバレッジ（2022.7 達成、予定より 3 年早い）',
        valueEn: '95%+ standalone nationwide coverage (achieved 2022-07, 3 years ahead of schedule)',
        source: 'Singtel / CNA, 2022',
        sourceEn: 'Singtel / CNA, 2022',
        sourceUrl: 'https://www.imda.gov.sg/',
      },
      {
        name: 'HTX NGINE — 家国安全算力',
        nameKo: 'HTX NGINE — 국가 안보 컴퓨팅 파워',
        nameJa: 'HTX NGINE — 国家セキュリティコンピュータ',
        nameEn: 'HTX NGINE — homeland security compute',
        value: 'NVIDIA B200 DGX SuperPOD（自有）',
        valueKo: 'NVIDIA B200 DGX SuperPOD（자체 소유）',
        valueJa: 'NVIDIA B200 DGX SuperPOD（自有）',
        valueEn: 'NVIDIA B200 DGX SuperPOD (owned)',
        source: 'HTX',
        sourceEn: 'HTX',
        sourceUrl:
          'https://www.htx.gov.sg/whats-happening/all-news---events/all-news/2025/the-ngine-behind-htx-ai-ambitions',
      },
      {
        name: 'Synapxe HEALIX',
        nameEn: 'Synapxe HEALIX',
        value: '国家医疗数据 + AI 基础设施',
        valueKo: '국가 의료 데이터 + AI 기반시설',
        valueJa: '国家医療データ + AI 基盤設備',
        valueEn: 'National healthcare data + AI infrastructure',
        source: 'Synapxe',
        sourceEn: 'Synapxe',
        sourceUrl: 'https://www.synapxe.sg/',
      },
      {
        name: 'URA Virtual Singapore',
        nameEn: 'URA Virtual Singapore',
        value: '国家级数字孪生 + ePlanner 3D + Smart Planning Assistant',
        valueKo: '국가급 디지털 트윈 + ePlanner 3D + Smart Planning Assistant',
        valueJa: '国家級デジタルツイン + ePlanner 3D + スマートプランニングアシスタント',
        valueEn: 'National digital twin + ePlanner 3D + Smart Planning Assistant',
        source: 'URA',
        sourceEn: 'URA',
        sourceUrl: 'https://www.ura.gov.sg/',
      },
      {
        name: 'GovTech Agentspace',
        nameEn: 'GovTech Agentspace',
        value: '亚洲首例 air-gapped agentic AI（公共部门）',
        valueKo: '아시아 최초 air-gapped agentic AI（공공 부문）',
        valueJa: 'アジア初の air-gapped agentic AI（公共部門）',
        valueEn: "Asia's first air-gapped agentic AI (public sector)",
        source: 'GovTech',
        sourceEn: 'GovTech',
        sourceUrl: 'https://www.tech.gov.sg/',
      },
      {
        name: 'Microsoft 数据中心投资',
        nameEn: 'Microsoft data centre investment',
        value: 'US$5.5B（2025–2029，云与 AI 基础设施及运营）',
        valueEn: 'US$5.5B (2025–2029, cloud and AI infrastructure and operations)',
        source: 'Microsoft, 2026.4.1',
        sourceEn: 'Microsoft, 2026-04-01',
        sourceUrl:
          'https://news.microsoft.com/source/asia/2026/04/01/microsoft-announces-5-5-billion-spend-and-new-microsoft-elevate-programs-to-support-every-tertiary-student-educator-and-nonprofit-to-power-singapores-ai-future/',
        asOfDate: '2026-04-01',
      },
      {
        name: 'AWS 数据中心投资',
        nameEn: 'AWS data centre investment',
        value: 'S$12B（2024–2028），累计超过 S$23B；2026 年 12 月与 EDB 签备忘录，拟新增 100MW 数据中心容量',
        valueEn:
          'S$12B (2024–2028), more than S$23B in total; MOU with EDB in December 2026 on a proposed 100 MW of new data centre capacity',
        source: 'EDB / AWS, 2026.12',
        sourceEn: 'EDB / AWS, 2026-12',
        sourceUrl:
          'https://www.edb.gov.sg/en/news-and-insights/aws-and-edb-sign-memorandum-of-understanding-on-proposed-100mw-of-new-data-centre-capacity-in-singapore',
        asOfDate: '2026-12',
      },
      {
        name: 'Google 数据中心 + AI 投资',
        nameEn: 'Google data centre + AI investment',
        value: 'US$5B（四座数据中心和云区域）',
        valueEn: 'US$5B (four data centres and cloud regions)',
        source: 'EDB / Google, 2026.2',
        sourceEn: 'EDB / Google, 2026-02',
        sourceUrl:
          'https://www.edb.gov.sg/en/news-and-insights/google-deepens-ai-investment-in-singapore-with-expanded-rnd',
        asOfDate: '2026-02',
      },
    ],
    relatedLeverNumbers: [1],
  },
  {
    id: 'adoption',
    kind: 'quantified',
    icon: '🏢',
    title: '产业渗透',
    titleKo: '산업 침투',
    titleJa: '産業浸透',
    titleEn: 'Industry Adoption',
    seoTitle: '新加坡 AI 产业渗透率 — 企业采用数据追踪',
    seoTitleEn: 'AI Adoption in Singapore — enterprise uptake data tracker',
    seoTitleJa: 'シンガポールの AI 導入率 — 企業採用データトラッカー',
    seoTitleKo: '싱가포르 AI 도입률 — 기업 채택 데이터 트래커',
    oneLiner: '企业真在用吗？',
    oneLinerKo: '기업이 실제로 사용 중인가?',
    oneLinerJa: '企業は本当に使用しているか？',
    oneLinerEn: 'Are enterprises actually using AI?',
    trend: 'up',
    headline: '70.4% 非中小企业 / 23.4% 中小企业',
    headlineEn: '70.4% non-SMEs / 23.4% SMEs',
    // Headline figures are the 2024 IMDA survey vintage (benchmark cites the
    // 2023→2024 SME jump). The Microsoft 60.9% (2026) is an anchor, not the
    // headline claim, so it does not move this stamp.
    headlineAsOf: '2025',
    benchmark: '2024 年为 62.5% / 14.5%；2025 年全部企业 23.5%',
    benchmarkEn: '62.5% / 14.5% in 2024; 23.5% of all enterprises in 2025',
    progress: {
      description: 'NAIIP 目标：三年支持 10,000 家企业、100,000 名“AI 双语”工人；尚未公布进度',
      descriptionEn:
        'NAIIP target: 10,000 enterprises in three years and 100,000 "AI Bilingual" workers; no progress figure is published',
      url: 'https://www.mddi.gov.sg/newsroom/national-ai-impact-programme--empowering-enterprises-and-workers-to-transform-with-ai/',
    },
    rankingAnchors: [
      {
        source: 'Microsoft AI 扩散报告（2026.9）',
        sourceEn: 'Microsoft AI Diffusion Report (2026-09)',
        rank: '64.3%，仅次于阿联酋（73.3%）',
        rankEn: '64.3%, behind the UAE only (73.3%)',
        url: 'https://blogs.microsoft.com/on-the-issues/2026/09/21/the-continued-state-of-global-ai-diffusion-in-2026/',
      },
      {
        source: 'IMDA SGDE 2026',
        rank: '数字经济占 GDP 19.3%，S$144.1B（2025）',
        rankEn: 'Digital economy 19.3% of GDP, S$144.1B (2025)',
        url: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
      },
      {
        source: 'DBS 年报 2025',
        sourceEn: 'DBS Annual Report 2025',
        rank: '2,000+ 模型 / 430+ 用例 / 约 S$1B 经济价值',
        rankEn: '2,000+ models / 430+ use cases / about S$1B economic value',
        url: 'https://www.dbs.com/annualreports/2025/ceo-reflections.html',
      },
    ],
    judgment:
      '企业采用在 2025 年明显上升：非中小企业 70.4%，中小企业 23.4%（2024 年为 62.5% 和 14.5%），10 人以上的企业为 34.6%。Microsoft 的测算里新加坡 64.3%，仅次于阿联酋。但用得浅：已采用 AI 的企业近九成用现成工具，28.3% 做了定制，23.0% 自建或外包开发；约五分之二在扩大部署或已全面部署。政府自用方面，Pair 已覆盖八成以上公务员，每月有 73,000 多人使用，公务员自建了 31,000 多个 AIBots。榜鹅的自动驾驶接驳车到 2026 年 7 月有 11,500 多名乘客。',
    judgmentEn:
      'Enterprise adoption rose clearly in 2025: 70.4% of non-SMEs and 23.4% of SMEs (62.5% and 14.5% in 2024), and 34.6% of enterprises with 10 or more employees. Microsoft puts Singapore at 64.3%, behind the UAE only. But use is shallow: close to 9 in 10 AI-adopting firms use off-the-shelf tools, 28.3% customise them, and 23.0% build in-house or outsource; about 2 in 5 expand deployment or have full deployment. In government, Pair has reached over 80% of public officers, more than 73,000 use it each month, and officers have built more than 31,000 AIBots. The autonomous shuttles in Punggol carried more than 11,500 riders by July 2026.',
    shortcoming:
      '中小企业 23.4% 涨得快，绝对值仍低；多数企业停在现成工具，深度整合的少；NAIIP 有目标没有进度数字，执行情况无法核对；政府自用以效率工具为主，用于决策的 AI 披露有限。',
    shortcomingEn:
      'SME adoption at 23.4% grows fast but the level is still low. Most firms stay with off-the-shelf tools; few integrate AI deeply. NAIIP has targets and no progress figure, so its execution cannot be checked. Government use is mostly productivity tools; disclosure on AI used for decisions is limited.',
    metrics: [
      {
        name: '非中小企业 AI 采用率',
        nameEn: 'Non-SME AI adoption',
        value: '70.4%（2025；2024 年为 62.5%）',
        valueEn: '70.4% (2025; 62.5% in 2024)',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2025',
      },
      {
        name: '中小企业 AI 采用率',
        nameEn: 'SME AI adoption',
        value: '23.4%（2025；2024 年为 14.5%）',
        valueEn: '23.4% (2025; 14.5% in 2024)',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2025',
      },
      {
        name: '全部企业 AI 采用率',
        nameEn: 'AI adoption, all enterprises',
        value: '23.5%（2025；2024 年为 14.7%）；10 人以上的企业 34.6%',
        valueEn: '23.5% (2025; 14.7% in 2024); 34.6% of enterprises with 10 or more employees',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2025',
      },
      {
        name: 'AI 部署深度',
        nameEn: 'Depth of AI deployment',
        value: '已采用 AI 的企业里，约五分之二在扩大部署（33.0%）或已全面部署（6.6%）',
        valueEn: 'Among AI-adopting firms, about 2 in 5 expand deployment (33.0%) or have full deployment (6.6%)',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2026-10',
      },
      {
        name: 'AI 工具形态',
        nameEn: 'AI tool sophistication',
        value: '近九成用现成商用工具 / 28.3% 定制商用工具 / 23.0% 自建或外包开发（已采用 AI 的企业）',
        valueEn:
          'Close to 9 in 10 use off-the-shelf commercial tools / 28.3% customise commercial tools / 23.0% build in-house or outsource (AI-adopting firms)',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2026-10',
      },
      {
        name: 'AI 使用广度（业务职能）',
        nameEn: 'AI usage breadth (business functions)',
        nameJa: 'AI 利用の広がり（業務機能）',
        nameKo: 'AI 활용 폭(업무 기능)',
        value: 'SME 平均 3 个职能 / 非 SME 平均 5 个；最常见：IT、客服、财务会计',
        valueEn:
          'SMEs use AI in 3 business functions on average; non-SMEs 5. Most common: IT, customer service, finance & accounting',
        valueJa: 'SME は平均 3 機能、非 SME は平均 5 機能で AI を利用。最多は IT、カスタマーサービス、財務会計',
        valueKo: 'SME는 평균 3개, 비SME는 평균 5개 업무 기능에 AI 사용. 가장 흔한 곳은 IT, 고객서비스, 재무회계',
        source: 'IMDA 委托脉冲调查（SGDE 2025）',
        sourceEn: 'IMDA-commissioned pulse survey (SGDE 2025)',
        sourceJa: 'IMDA 委託パルス調査（SGDE 2025）',
        sourceKo: 'IMDA 의뢰 펄스 조사(SGDE 2025)',
        sourceUrl:
          'https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2025/singapore-digital-economy',
        asOfDate: '2025-10',
      },
      {
        name: '数字经济占 GDP',
        nameEn: 'Digital economy share of GDP',
        value: '19.3%，S$144.1B（2025；2024 年修订为 18.8%）',
        valueEn: '19.3%, S$144.1B (2025; 2024 revised to 18.8%)',
        source: 'IMDA SGDE Report 2026, 2026.10',
        sourceEn: 'IMDA SGDE Report 2026, 2026-10',
        sourceUrl: 'https://www.imda.gov.sg/assets/8e4d9951-bc53-4612-80ba-77ee4feaa6da',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2025',
      },
      {
        name: 'AI 创业公司',
        nameEn: 'AI startups',
        value: '729 家，其中 188 家获得融资（Tracxn 口径）',
        valueEn: '729, of which 188 are funded (per Tracxn)',
        source: 'Tracxn, 2026.12',
        sourceEn: 'Tracxn, 2026-12',
        sourceUrl:
          'https://tracxn.com/d/artificial-intelligence/ai-startups-in-singapore/__YBFhVmcmOHEexm4oJQjCpjL_x5V8m4mhfvfBLMMT4pI',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2026-12-20',
      },
      {
        name: '独角兽',
        nameEn: 'Unicorns',
        value: '36 家（全部行业，总部在新加坡）',
        valueEn: '36 (all sectors, headquartered in Singapore)',
        source: 'Dealroom, 2026.12',
        sourceEn: 'Dealroom, 2026-12',
        sourceUrl: 'https://dealroom.co/unicorns/singapore/',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2026-12',
      },
      {
        name: 'AI 创投交易',
        nameEn: 'AI venture deals',
        value: '2025 年 AI 交易金额超过 S$1.8B，占新加坡交易金额 30%、交易数量 42.8%',
        valueEn: 'AI deal value above S$1.8B in 2025: 30% of Singapore deal value and 42.8% of deal volume',
        source: 'Enterprise Singapore, 2026.5.28',
        sourceEn: 'Enterprise Singapore, 2026-05-28',
        sourceUrl:
          'https://www.enterprisesg.gov.sg/-/media/esg/files/media-centre/media-releases/2026/may/mr02726_singapores-venture-funding-shows-resilience-amid-sea-slowdown.pdf',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2025',
      },
      {
        name: 'AI Verify Sandbox',
        nameEn: 'AI Verify Sandbox',
        value: '已支持 30 个应用的测试，来自 14 个行业、12 个地区',
        valueEn: 'Testing of 30 applications from 14 sectors across 12 geographies',
        source: 'AI Verify Foundation, 2026.5.18',
        sourceEn: 'AI Verify Foundation, 2026-05-18',
        sourceUrl: 'https://aiverifyfoundation.sg/events/recap-of-ai-assurance-exchange-ise-and-atxsummit-2026/',
        category: '企业采用',
        categoryEn: 'Enterprise Adoption',
        asOfDate: '2026-05-18',
      },
      {
        name: '医疗 AI 案例',
        nameKo: '의료 AI 사례',
        nameJa: '医療 AI ケース',
        nameEn: 'Healthcare AI deployments',
        value:
          'ACE-AI 预测糖尿病/高脂血症风险（Synapxe 开发，2027 年初推广至 1,100+ Healthier SG 诊所）；RUSSELL-GPT 减少医生文档时间 50%；Ng Teng Fong 医院流感暴发床位预测算法',
        valueKo:
          'ACE-AI 당뇨병/고지혈증 위험 예측(Synapxe 개발, 2027년 초 1,100+ Healthier SG 클리닉으로 확대); RUSSELL-GPT 의사 문서작성 시간 50% 감소; Ng Teng Fong 병원 독감 발생 병상 예측 알고리즘',
        valueJa:
          'ACE-AI は糖尿病/脂質異常症リスク予測（Synapxe 開発、2027 年初めに 1,100+ Healthier SG クリニックに展開）；RUSSELL-GPT は医師のドキュメント時間を 50% 削減；Ng Teng Fong 病院のインフルエンザ暴発ベッド予測アルゴリズム',
        valueEn:
          'ACE-AI predicts diabetes/hyperlipidemia risk (built by Synapxe, rolling out to 1,100+ Healthier SG clinics in early 2027); RUSSELL-GPT cuts physician documentation time by 50%; Ng Teng Fong Hospital flu-outbreak bed-demand forecasting algorithm',
        source: 'MOH COS 2026 / WEF / NUHS, 2025-2026',
        sourceEn: 'MOH COS 2026 / WEF / NUHS, 2025-2026',
        sourceUrl:
          'https://www.straitstimes.com/singapore/politics/ai-genetic-screening-and-flexible-financing-to-bolster-preventive-medicine-for-super-aged-spore-ong',
        category: '政府自用',
        categoryKo: '정부 자체 사용',
        categoryJa: '政府自用',
        categoryEn: 'Government Adoption',
      },
      {
        name: '国家 AI 任务',
        nameEn: 'National AI Missions',
        value: '四个重点领域：先进制造、金融服务、互联互通、医疗',
        valueEn: 'Four priority sectors: Advanced Manufacturing, Financial Services, Connectivity, Healthcare',
        source: 'MDDI 国家 AI 战略更新, 2026.5',
        sourceEn: 'MDDI National AI Strategy update, 2026-05',
        sourceUrl: 'https://isomer-user-content.by.gov.sg/39/cb52d9a0-0d6c-484d-96fe-571031b37eb7/NAIS_update.pdf',
        category: '政府自用',
        categoryEn: 'Government Adoption',
        asOfDate: '2026-05',
      },
      {
        name: 'Note Buddy 临床 AI 助手',
        nameKo: 'Note Buddy 임상 AI 어시스턴트',
        nameJa: 'Note Buddy 臨床 AI アシスタント',
        nameEn: 'Note Buddy clinical AI assistant',
        value: '5,000+ 医护使用，67K 病历记录（截至 2025-12）',
        valueKo: '5,000명+ 의료진 사용, 67K 병력 기록(2025년 12월 기준)',
        valueJa: '5,000+ 医療従事者が使用、67K 病歴記録（2025-12 時点）',
        valueEn: '5,000+ clinicians using it, 67K case notes (as of 2025-12)',
        source: 'Synapxe / SingHealth, 2025',
        sourceEn: 'Synapxe / SingHealth, 2025',
        sourceUrl: 'https://www.synapxe.sg/',
        category: '政府自用',
        categoryKo: '정부 자체 사용',
        categoryJa: '政府自用',
        categoryEn: 'Government Adoption',
      },
      {
        name: 'GovTech Pair 公务员 AI',
        nameEn: 'GovTech Pair (civil-service AI)',
        value:
          '覆盖八成以上公务员；每月 73,000+ 人使用；7,700+ 个定制 Pair 助手；AIBots 上已建 31,000+ 个机器人（2026.5）。2026 年 11 月：15 万公务员里过半每月至少用一次 AI 工具',
        valueEn:
          'Reached over 80% of public officers; 73,000+ active each month; 7,700+ custom Pair Assistants; 31,000+ bots built on AIBots (2026-05). November 2026: well over half of 150,000 public officers use AI tools at least once a month',
        source: 'MDDI 国家 AI 战略更新, 2026.5；部长演讲, 2026.11.20',
        sourceEn: 'MDDI National AI Strategy update, 2026-05; Minister speech, 2026-11-20',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/minister-josephine-teo-speech-at-govtech-s-digital-services-awards-2026/',
        category: '政府自用',
        categoryEn: 'Government Adoption',
        asOfDate: '2026-11-20',
      },
      {
        name: 'Punggol 自动驾驶接驳车',
        nameEn: 'Punggol autonomous shuttles',
        value: '截至 2026-07-12，11,500 多名乘客搭乘过',
        valueEn: 'More than 11,500 unique riders as of 2026-07-12',
        source: 'LTA, 2026.7.29',
        sourceEn: 'LTA, 2026-07-29',
        sourceUrl:
          'https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/7/news-releases/service-enhancements-autonomous-shuttle-Punggol.html',
        category: '政府自用',
        categoryEn: 'Government Adoption',
        asOfDate: '2026-07-12',
      },
      {
        name: '获批运行的自动驾驶车辆',
        nameEn: 'Autonomous vehicles approved for operations',
        value: '30 辆（24 辆载客，6 辆物流和公用事业）；2026 年 1 至 9 月自动驾驶约 189,300 公里',
        valueEn:
          '30 (24 for passenger service, 6 for logistics and utility); about 189,300 km driven autonomously from January to September 2026',
        source: 'LTA 自动驾驶车辆报告, 2026.12.4',
        sourceEn: 'LTA Autonomous Vehicle Pulse Report, 2026-12-04',
        sourceUrl:
          'https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/12/news-releases/launch-of-autonomous-vehicle-pulse-report-to--track-deployment-a.html',
        category: '政府自用',
        categoryEn: 'Government Adoption',
        asOfDate: '2026-12-04',
      },
      {
        name: 'PSA Tuas Mega Port',
        nameEn: 'PSA Tuas Mega Port',
        value: '2040s 全球最大全自动港',
        valueKo: '2040년대 세계 최대 완전 자동화 항구',
        valueJa: '2040 年代世界最大全自動港湾',
        valueEn: "World's largest fully automated port by the 2040s",
        source: 'PSA Singapore',
        sourceEn: 'PSA Singapore',
        sourceUrl:
          'https://www.singaporepsa.com/2022/09/01/psa-singapore-opens-tuas-port-a-focal-point-of-the-wider-tuas-ecosystem/',
        category: '政府自用',
        categoryKo: '정부 자체 사용',
        categoryJa: '政府自用',
        categoryEn: 'Government Adoption',
      },
      {
        name: 'Changi 机场 AI 治理认证',
        nameKo: 'Changi 공항 AI 거버넌스 인증',
        nameJa: 'Changi 空港 AI ガバナンス認証',
        nameEn: 'Changi Airport AI governance certification',
        value: '全球首张 ISO/IEC 42001 AI 治理认证',
        valueKo: '전 세계 최초 ISO/IEC 42001 AI 거버넌스 인증',
        valueJa: '世界初 ISO/IEC 42001 AI ガバナンス認証',
        valueEn: "World's first ISO/IEC 42001 AI governance certification",
        source: 'Changi Airport Group, 2025',
        sourceEn: 'Changi Airport Group, 2025',
        sourceUrl: 'https://www.changiairport.com/',
        category: '政府自用',
        categoryKo: '정부 자체 사용',
        categoryJa: '政府自用',
        categoryEn: 'Government Adoption',
      },
      {
        name: 'HDB Tengah 智能能源镇',
        nameKo: 'HDB Tengah 스마트 에너지 타운',
        nameJa: 'HDB Tengah スマートエネルギータウン',
        nameEn: 'HDB Tengah smart-energy town',
        value: '首座智能能源镇，4.2 万户',
        valueKo: '첫 번째 스마트 에너지 타운, 4.2만 가구',
        valueJa: '初座スマートエネルギータウン、4.2 万戸',
        valueEn: 'First smart-energy town, 42,000 households',
        source: 'HDB',
        sourceEn: 'HDB',
        sourceUrl: 'https://www.hdb.gov.sg/about-us/our-towns-and-estates/tengah',
        category: '政府自用',
        categoryKo: '정부 자체 사용',
        categoryJa: '政府自用',
        categoryEn: 'Government Adoption',
      },
      {
        name: 'JTC Punggol Digital District',
        nameEn: 'JTC Punggol Digital District',
        value: '首个全区智能区，能耗预计降 30%',
        valueKo: '첫 번째 전역 스마트 구역, 에너지 소비량 30% 감소 예상',
        valueJa: '初全区スマート区、エネルギー消費は 30% 低下予定',
        valueEn: 'First district-wide smart precinct, projected 30% energy reduction',
        source: 'JTC',
        sourceEn: 'JTC',
        sourceUrl: 'https://www.jtc.gov.sg/find-space/punggol-digital-district',
        category: '政府自用',
        categoryKo: '정부 자체 사용',
        categoryJa: '政府自用',
        categoryEn: 'Government Adoption',
      },
    ],
    relatedLeverNumbers: [4, 5],
  },
  {
    id: 'research',
    kind: 'quantified',
    icon: '🔬',
    title: '研究质量',
    titleKo: '연구 품질',
    titleJa: '研究品質',
    titleEn: 'Research Quality',
    oneLiner: '有真东西出来吗？',
    oneLinerKo: '진짜 성과물이 나왔나요?',
    oneLinerJa: '本当に成果は出ているのか？',
    oneLinerEn: 'Is original research coming out?',
    trend: 'flat',
    headline: '每百万人 765 篇 AI 论文',
    headlineEn: '765 AI papers per million people',
    // Publication date of the Wiley analysis the headline rests on (the
    // underlying datum is 2022, stated in the metric row itself).
    headlineAsOf: '2024',
    benchmark: '2024 年，除梵蒂冈外全球最高 · QS 2026 数据科学与 AI：NUS #3、NTU #4',
    benchmarkEn: '2024, highest in the world after Vatican · QS 2026 Data Science & AI: NUS #3, NTU #4',
    progress: {
      description: 'SEA-LION 已到 v5（最大 397B 参数）；ICLR 2025 和 AAAI-26 在新加坡举办',
      descriptionEn: 'SEA-LION is at v5 (up to 397B parameters); ICLR 2025 and AAAI-26 were held in Singapore',
    },
    rankingAnchors: [
      {
        source: 'CSET / Our World in Data',
        rank: '每百万人 765 篇 AI 论文（2024），除梵蒂冈外全球最高',
        rankEn: '765 AI papers per million people (2024), highest in the world after Vatican',
        url: 'https://ourworldindata.org/grapher/scholarly-publications-on-artificial-intelligence-per-million-people',
      },
      {
        source: 'QS 学科排名 2026（NUS）',
        sourceEn: 'QS Subject Rankings 2026 (NUS)',
        rank: '数据科学与 AI：NUS #3',
        rankEn: 'Data Science & AI: NUS #3',
        url: 'https://www.comp.nus.edu.sg/news/nus-soc-4th-globally-in-computer-science-and-information-systems-3rd-in-data-science-ai-2026',
      },
      {
        source: 'QS 学科排名 2026（NTU）',
        sourceEn: 'QS Subject Rankings 2026 (NTU)',
        rank: '数据科学与 AI：NTU #4',
        rankEn: 'Data Science & AI: NTU #4',
        url: 'https://www.ntu.edu.sg/news/detail/ntu-subjects-rank-among-world-s-best-in-qs-subject-rankings',
      },
      {
        source: 'Stanford AI Index 2026',
        rank: '每 10 万人 109.5 名 AI 作者和发明人，仅次于瑞士（110.5）',
        rankEn: '109.5 AI authors and inventors per 100,000 people, behind Switzerland only (110.5)',
        url: 'https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf',
      },
    ],
    judgment:
      '产出密度高：2024 年每百万人 765 篇 AI 论文，除梵蒂冈外全球最高；Stanford AI Index 2026 里，每 10 万人的 AI 作者和发明人数仅次于瑞士。QS 2026 数据科学与 AI 学科，NUS 第 3、NTU 第 4。ICLR 2025 和 AAAI-26 都在新加坡举办。SEA-LION 已到 v5，但它是在 Qwen 等开源基座上微调的，不是从零训练的模型。顶级原创仍少一档：没有 OpenAI、Anthropic 量级的本地前沿模型公司。',
    judgmentEn:
      'Output density is high: 765 AI papers per million people in 2024, the highest in the world after Vatican; in the Stanford AI Index 2026, only Switzerland has more AI authors and inventors per 100,000 people. In QS 2026 Data Science & AI, NUS is #3 and NTU is #4. ICLR 2025 and AAAI-26 were both held in Singapore. SEA-LION is at v5, but it is fine-tuned on open base models such as Qwen; it is not trained from zero. Frontier-grade original work is still one step behind: no local frontier-model company of OpenAI or Anthropic size exists.',
    shortcoming:
      '自研模型建立在别人的开源基座上；顶尖博士流失率高；产学研转化对企业自用强但对外输出弱（无 OpenAI / Anthropic 量级的 spinoff）；原创研究的国际可见度依赖少数明星教授。',
    shortcomingEn:
      'The national model is built on open base models of other developers. Top PhD outflow is high. Research-to-industry transfer is strong for in-house enterprise use but weak as international export — no OpenAI / Anthropic-tier spinout. International visibility depends on a small number of star professors.',
    metrics: [
      {
        name: 'AI 论文人均发表量',
        nameEn: 'AI papers per capita',
        value: '每百万人 765 篇（2024；2023 年 786 篇），除梵蒂冈外全球最高',
        valueEn: '765 per million people (2024; 786 in 2023), highest in the world after Vatican',
        source: 'CSET / Our World in Data, 2026.4',
        sourceEn: 'CSET / Our World in Data, 2026-04',
        sourceUrl:
          'https://ourworldindata.org/grapher/scholarly-publications-on-artificial-intelligence-per-million-people',
        asOfDate: '2024',
      },
      {
        name: 'AI 作者和发明人密度',
        nameEn: 'AI authors and inventors per capita',
        value: '每 10 万人 109.5 人，仅次于瑞士（110.5）',
        valueEn: '109.5 per 100,000 people, behind Switzerland only (110.5)',
        source: 'Stanford AI Index 2026',
        sourceEn: 'Stanford AI Index 2026',
        sourceUrl: 'https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf',
      },
      {
        name: 'NUS AI 学科排名',
        nameEn: 'NUS AI subject ranking',
        value: 'QS 2026 数据科学与 AI 全球第 3',
        valueEn: '#3 globally in QS 2026 Data Science and Artificial Intelligence',
        source: 'NUS / QS, 2026.3',
        sourceEn: 'NUS / QS, 2026-03',
        sourceUrl:
          'https://www.comp.nus.edu.sg/news/nus-soc-4th-globally-in-computer-science-and-information-systems-3rd-in-data-science-ai-2026',
        asOfDate: '2026-03',
      },
      {
        name: 'NTU AI 学科排名',
        nameEn: 'NTU AI subject ranking',
        value: 'QS 2026 数据科学与 AI 全球第 4',
        valueEn: '#4 globally in QS 2026 Data Science and Artificial Intelligence',
        source: 'NTU / QS, 2026.3',
        sourceEn: 'NTU / QS, 2026-03',
        sourceUrl: 'https://www.ntu.edu.sg/news/detail/ntu-subjects-rank-among-world-s-best-in-qs-subject-rankings',
        asOfDate: '2026-03',
      },
      {
        name: 'SEA-LION 大模型',
        nameEn: 'SEA-LION large language model',
        value: 'v5，11+ 种东南亚语言，最大 397B 参数（在开源基座上微调）',
        valueEn: 'v5, 11+ Southeast Asian languages, up to 397B parameters (fine-tuned on open base models)',
        source: 'AISG, 2026',
        sourceEn: 'AISG, 2026',
        sourceUrl: 'https://sea-lion.ai/',
        asOfDate: '2026-12',
      },
      {
        name: '100 Experiments',
        nameEn: '100 Experiments',
        value: '100+ AI 项目完成（2018-2025，已归档）',
        valueKo: '100개 이상의 AI 프로젝트 완료(2018-2025, 보관됨)',
        valueJa: '100+ AI プロジェクト完了（2018-2025、既アーカイブ）',
        valueEn: '100+ AI projects completed (2018-2025, archived)',
        source: 'AISG',
        sourceEn: 'AISG',
        sourceUrl: 'https://aisingapore.org/',
      },
      {
        name: '顶级 AI 会议',
        nameEn: 'Top AI conferences',
        value: 'ICLR 2025（2025 年 4 月）和 AAAI-26（2026 年 1 月）在新加坡举办',
        valueEn: 'ICLR 2025 (April 2025) and AAAI-26 (January 2026) were held in Singapore',
        source: 'ICLR / AAAI',
        sourceEn: 'ICLR / AAAI',
        sourceUrl: 'https://aaai.org/conference/aaai/aaai-26/',
        asOfDate: '2026-01',
      },
      {
        name: 'DBS AI 模型',
        nameEn: 'DBS AI models',
        value: '2,000+ 模型，430+ 用例，2025 年创造约 S$1B 经济价值',
        valueEn: '2,000+ models, 430+ use cases, about S$1B of economic value in 2025',
        source: 'DBS 年报 2025',
        sourceEn: 'DBS Annual Report 2025',
        sourceUrl: 'https://www.dbs.com/annualreports/2025/ceo-reflections.html',
        asOfDate: '2025',
      },
    ],
  },
  {
    id: 'governance',
    kind: 'qualitative',
    icon: '🌐',
    title: '治理影响力',
    titleKo: '거버넌스 영향력',
    titleJa: 'ガバナンス影響力',
    titleEn: 'Governance Influence',
    oneLiner: '规则上是不是话事人？',
    oneLinerKo: '규칙 제정에서 실제 발언권이 있나요?',
    oneLinerJa: 'ルール制定では発言権があるのか？',
    oneLinerEn: 'Is Singapore writing the rules?',
    trend: 'up',
    badge: '规则制定者',
    badgeKo: '규칙 제정자',
    badgeJa: 'ルール制定者',
    badgeEn: 'Rule-maker',
    // Newest dated evidence in the judgment: ISE 2026 continued updates
    // (SCAI/AISI 2025–2026 metrics). Year granularity — no month disclosed.
    asOfDate: '2026',
    judgment:
      '新加坡仍以软法为主：没有一部专门的 AI 法，靠框架、指南和测试工具。2026 年有三件事落地：金管局的金融机构 AI 风险管理指南（10 月发布，2027 年 10 月生效）、测试机构认证计划 AI TAP（首批 5 家）、智能体 AI 治理框架 1.5 版。国际上，《新加坡共识》2026 年版由 13 国的 100 多名参与者更新；新加坡在印度 AI 影响力峰会联合主持科学工作组；AI Singapore 的 Leslie Teo 是联合国独立国际 AI 科学小组的副主席之一。新加坡是规则制定者而不是接受者，话语权超出体量。但 Oxford Insights 政府 AI 就绪指数 2026 年版改了方法，新加坡不在前四（2024 年版排第 2）。',
    judgmentEn:
      'Singapore still uses soft law first: it has no single AI law, and it relies on frameworks, guidelines and testing tools. Three things landed in 2026: the MAS Guidelines on AI Risk Management (issued in October, in effect from October 2027), the AI Tester Accreditation Programme (five testers in the first cohort), and version 1.5 of the framework for agentic AI. Abroad, more than 100 participants from 13 countries updated the Singapore Consensus in 2026; Singapore co-chaired the Science Working Group for the India AI Impact Summit; and Leslie Teo of AI Singapore is a Vice-Chair of the UN Independent International Scientific Panel on AI. Singapore writes rules more than it takes them, and its voice is larger than its size. But the Oxford Insights Government AI Readiness Index changed its method in 2026, and Singapore is not in the top four (it was #2 in the 2024 edition).',
    rankingAnchors: [
      {
        source: 'MAS AI 风险管理指南',
        sourceEn: 'MAS Guidelines on AI Risk Management',
        rank: '2026-10-07 发布，2027-10-07 生效',
        rankEn: 'Issued 2026-10-07, in effect from 2027-10-07',
        url: 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions',
      },
      {
        source: 'Singapore Consensus（2026 年版）',
        sourceEn: 'Singapore Consensus (2026 edition)',
        rank: '100+ 参与者 / 13 国',
        rankEn: '100+ participants / 13 countries',
        url: 'https://www.imda.gov.sg/assets/22dddecc-661b-4fee-9634-ea5549fa8151.pdf',
      },
      {
        source: 'ASEAN Guide on AI Governance and Ethics',
        rank: '2024 年 2 月发布；2025 年扩展到生成式 AI',
        rankEn: 'Published February 2024; expanded to generative AI in 2025',
        url: 'https://asean.org/wp-content/uploads/2025/01/Expanded-ASEAN-Guide-on-AI-Governance-and-Ethics-Generative-AI.pdf',
      },
      {
        source: 'Oxford Insights 政府 AI 就绪指数 2026',
        sourceEn: 'Oxford Insights Government AI Readiness Index 2026',
        rank: '不在前四（美国、法国、英国、德国）；2024 年版排第 2，2026 年版改了方法',
        rankEn:
          'Not in the top four (US, France, UK, Germany); #2 in the 2024 edition; the 2026 edition changed its method',
        url: 'https://oxfordinsights.com/ai-readiness/government-ai-readiness-index-2026/',
      },
    ],
    shortcoming:
      '规则制定 ≠ 规则被遵守——框架和指南多数是自愿的，执法层面影响力弱；中美 AI 治理分裂时新加坡的"居间者"定位可持续性存疑——2026 年 11 月美国已把新加坡列入先进芯片许可证的范围；政府没有公布 AI 安全研究所的经费，治理研究的投入规模无法核对。',
    shortcomingEn:
      'Setting rules ≠ rules being enforced — most frameworks and guidelines are voluntary, and enforcement-side influence is weak. As US-China AI governance fragments, the "broker" position of Singapore is hard to sustain — in November 2026 the United States put Singapore inside its licence requirement for advanced chips. The Government does not publish the budget of the AI Safety Institute, so the size of governance-research funding cannot be checked.',
    metrics: [
      {
        name: 'MAS AI 风险管理指南',
        nameEn: 'MAS Guidelines on AI Risk Management',
        value: '2026-10-07 发布，适用于所有金融机构；2027-10-07 生效',
        valueEn: 'Issued 2026-10-07 for all financial institutions; in effect from 2027-10-07',
        source: 'MAS, 2026.10.7',
        sourceEn: 'MAS, 2026-10-07',
        sourceUrl:
          'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions',
        asOfDate: '2026-10-07',
      },
      {
        name: '智能体 AI 治理框架',
        nameEn: 'Model AI Governance Framework for Agentic AI',
        value: '1.5 版（2026-05-20），吸收 60 多家机构的反馈',
        valueEn: 'Version 1.5 (2026-05-20), with feedback from 60+ companies',
        source: 'IMDA, 2026.5',
        sourceEn: 'IMDA, 2026-05',
        sourceUrl: 'https://www.imda.gov.sg/assets/d1e45a56-d898-4b9f-972e-8ae94be1a5a5.pdf',
        asOfDate: '2026-05-20',
      },
      {
        name: 'AI 测试机构认证（AI TAP）',
        nameEn: 'AI Tester Accreditation Programme (AI TAP)',
        value: '2026 年 10 月推出，首批 5 家认证测试机构',
        valueEn: 'Started in October 2026 with a first cohort of five accredited testers',
        source: 'AI Verify Foundation（Allen & Gledhill 摘要）, 2026.10',
        sourceEn: 'AI Verify Foundation (per Allen & Gledhill), 2026-10',
        sourceUrl:
          'https://www.allenandgledhill.com/sg/publication/articles/34742/imda-introduces-new-ai-testing-and-cybersecurity-initiatives',
        asOfDate: '2026-10',
      },
      {
        name: 'Singapore Consensus on AI Safety',
        nameEn: 'Singapore Consensus on AI Safety',
        value: '2025 年首版；2026 年 5 月更新：100+ 参与者 / 13 国',
        valueEn: 'First edition in 2025; updated in May 2026: 100+ participants / 13 countries',
        source: 'SCAI / IMDA, 2025–2026',
        sourceEn: 'SCAI / IMDA, 2025–2026',
        sourceUrl: 'https://www.imda.gov.sg/assets/22dddecc-661b-4fee-9634-ea5549fa8151.pdf',
        asOfDate: '2026-05',
      },
      {
        name: 'International Scientific Exchange (ISE)',
        nameEn: 'International Scientific Exchange (ISE)',
        value: '已办两届（2025-04-26；2026-05-18 至 19）',
        valueEn: 'Two editions held (2025-04-26; 2026-05-18 to 19)',
        source: 'SCAI / IMDA',
        sourceEn: 'SCAI / IMDA',
        sourceUrl: 'https://www.scai.gov.sg/2025/about-scai-2025/',
        asOfDate: '2026-05',
      },
      {
        name: 'ASEAN Guide on AI Governance',
        nameEn: 'ASEAN Guide on AI Governance',
        value: '2024 年 2 月发布；2025 年发布生成式 AI 扩展版',
        valueEn: 'Published February 2024; expanded guide on generative AI published in 2025',
        source: 'ASEAN, 2024–2025',
        sourceEn: 'ASEAN, 2024–2025',
        sourceUrl:
          'https://asean.org/wp-content/uploads/2025/01/Expanded-ASEAN-Guide-on-AI-Governance-and-Ethics-Generative-AI.pdf',
        asOfDate: '2025-01',
      },
      {
        name: 'REAIM Seoul Summit 2024',
        nameEn: 'REAIM Seoul Summit 2024',
        value: '新加坡是联合主办方之一（与韩国、荷兰、肯尼亚、英国）',
        valueEn: 'Singapore was a co-host (with the ROK, the Netherlands, Kenya and the UK)',
        source: 'MINDEF, 2024.9',
        sourceEn: 'MINDEF, 2024-09',
        sourceUrl: 'https://www.mindef.gov.sg/news-and-events/latest-releases/08sept24_nr/',
        asOfDate: '2024-09',
      },
      {
        name: 'AI 峰会参与',
        nameEn: 'AI summits',
        value:
          'Bletchley 2023、Seoul 2024、Paris 2025；2026 年 2 月印度 AI 影响力峰会上，与印度、加拿大联合主持科学工作组',
        valueEn:
          'Bletchley 2023, Seoul 2024, Paris 2025; co-chaired the Science Working Group with India and Canada for the India AI Impact Summit, February 2026',
        source: 'MDDI, 2026.2',
        sourceEn: 'MDDI, 2026-02',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/minister-josephine-teo-s-visit-to-india-for-india-ai-impact-summit--19-feb---20-feb-2026---factsheet--/',
        asOfDate: '2026-02',
      },
      {
        name: '联合国独立国际 AI 科学小组',
        nameEn: 'UN Independent International Scientific Panel on AI',
        value: 'AI Singapore 的 Leslie Teo 是成员，并任副主席之一',
        valueEn: 'Leslie Teo of AI Singapore is a member and one of the Vice-Chairs',
        source: 'UN, 2026',
        sourceEn: 'UN, 2026',
        sourceUrl: 'https://www.un.org/independent-international-scientific-panel-ai/en/panel-members',
        asOfDate: '2026-11',
      },
      {
        name: 'MAS Project MindForge',
        nameEn: 'MAS Project MindForge',
        value: '24 家机构组成的联盟；2026 年 3 月发布 AI 风险管理工具包',
        valueEn: 'A consortium of 24 institutions; AI Risk Management Toolkit released in March 2026',
        source: 'MAS, 2026.3',
        sourceEn: 'MAS, 2026-03',
        sourceUrl:
          'https://www.mas.gov.sg/news/media-releases/2026/mas-partners-industry-to-develop-ai-risk-management-toolkit-for-the-financial-sector',
        asOfDate: '2026-03',
      },
    ],
    relatedLeverNumbers: [2, 6],
  },
];
