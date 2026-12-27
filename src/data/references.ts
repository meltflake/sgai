export interface ReferenceLink {
  text: string;
  textEn?: string;
  textJa?: string;
  textKo?: string;
  url: string;
  note?: string;
  noteEn?: string;
  noteJa?: string;
  noteKo?: string;
  translation?: string;
}

export interface ReferenceSection {
  icon: string;
  title: string;
  titleEn?: string;
  titleJa?: string;
  titleKo?: string;
  links: ReferenceLink[];
}

export const sections: ReferenceSection[] = [
  {
    icon: '🏛️',
    title: '官方文件与战略',
    titleKo: '공식 문서 및 전략',
    titleJa: '公式文書と戦略',
    titleEn: 'Official Documents and Strategy',
    links: [
      {
        text: 'National AI Strategy 2.0 (NAIS 2.0)',
        textEn: 'National AI Strategy 2.0 (NAIS 2.0)',
        url: 'https://www.smartnation.gov.sg/initiatives/national-ai-strategy/',
        note: 'SNDGO, 2023',
        noteEn: 'SNDGO, 2023',
      },
      {
        text: 'National AI Strategy 1.0',
        textEn: 'National AI Strategy 1.0',
        url: 'https://file.go.gov.sg/nais2019.pdf',
        note: 'SNDGO, 2019',
        noteEn: 'SNDGO, 2019',
      },
      {
        text: 'Model AI Governance Framework (2nd Ed.)',
        textEn: 'Model AI Governance Framework (2nd Ed.)',
        url: 'https://www.pdpc.gov.sg/help-and-resources/2020/01/model-ai-governance-framework',
        note: 'IMDA/PDPC, 2020',
        noteEn: 'IMDA/PDPC, 2020',
      },
      {
        text: 'AI Verify Foundation',
        textEn: 'AI Verify Foundation',
        url: 'https://aiverifyfoundation.sg/',
        note: 'IMDA, 2023',
        noteEn: 'IMDA, 2023',
      },
      {
        text: 'Proposed Gen AI Governance Framework',
        textEn: 'Proposed Gen AI Governance Framework',
        url: 'https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/gen-ai-and-digital-foss-ai-governance-playbook',
        note: 'IMDA, 2024',
        noteEn: 'IMDA, 2024',
      },
      {
        text: 'ISO/IEC 42119-8 国际标准提案（IMDA 新闻稿）',
        textKo: 'ISO/IEC 42119-8 국제 표준 제안(IMDA 보도 자료)',
        textJa: 'ISO/IEC 42119-8 国際標準提案（IMDA プレスリリース）',
        textEn: 'ISO/IEC 42119-8 International Standard Proposal (IMDA press release)',
        url: 'https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2026/singapore-champions-new-global-ai-testing-standardisation-efforts',
        note: 'IMDA, 2026-04',
        noteEn: 'IMDA, April 2026',
      },
      {
        text: '樟宜机场 ISO/IEC 42001 AI 管理体系认证（SGS 新闻稿）',
        textKo: 'Changi Airport ISO/IEC 42001 AI 관리 체계 인증(SGS 보도 자료)',
        textJa: 'チャンギ空港 ISO/IEC 42001 AI マネジメントシステム認証（SGS プレスリリース）',
        textEn: 'Changi Airport ISO/IEC 42001 AI Management System Certification (SGS press release)',
        url: 'https://www.sgs.com/en-sg/news/2025/02/sgs-confirms-changi-airports-dedication-to-safe-and-secure-ai-with-first-ever-accredited-iso-iec-42001-certification',
        note: 'SGS, 2025-02 — 全球首张机场 AI 管理体系认证',
        noteKo: 'SGS, 2025-02 — 세계 최초의 공항 AI 관리 체계 인증',
        noteJa: 'SGS, 2025-02 — 世界初の空港 AI マネジメントシステム認証',
        noteEn: "SGS, February 2025 — world's first airport AI management system certification",
      },
      {
        text: 'Personal Data Protection Act (PDPA)',
        textEn: 'Personal Data Protection Act (PDPA)',
        url: 'https://www.pdpc.gov.sg/overview-of-pdpa/the-legislation/personal-data-protection-act',
        note: 'PDPC',
        noteEn: 'PDPC',
      },
      {
        text: 'Smart Nation and Digital Government Office',
        textEn: 'Smart Nation and Digital Government Office',
        url: 'https://www.smartnation.gov.sg/',
      },
    ],
  },
  {
    icon: '🔬',
    title: '研究机构与项目',
    titleKo: '연구 기관 및 프로젝트',
    titleJa: '研究機関とプロジェクト',
    titleEn: 'Research Institutions and Programmes',
    links: [
      {
        text: 'AI Singapore (AISG)',
        textEn: 'AI Singapore (AISG)',
        url: 'https://aisingapore.org/',
        note: '国家 AI 项目',
        noteKo: '국가 AI 프로젝트',
        noteJa: '国家 AI プロジェクト',
        noteEn: 'National AI programme',
      },
      {
        text: 'AI Apprenticeship Programme (AIAP)',
        textEn: 'AI Apprenticeship Programme (AIAP)',
        url: 'https://aisingapore.org/aiap/',
      },
      {
        text: 'SEA Lion',
        textEn: 'SEA Lion',
        url: 'https://sea-lion.ai/',
        note: '东南亚多语言大模型',
        noteKo: '동남아 다언어 대형 모델',
        noteJa: '東南アジア多言語大規模言語モデル',
        noteEn: 'Southeast Asia multilingual large language model',
      },
      {
        text: 'A*STAR',
        textEn: 'A*STAR',
        url: 'https://www.a-star.edu.sg/',
        note: '科技研究局',
        noteKo: '과학기술 연구국',
        noteJa: '科学技術研究局',
        noteEn: 'Agency for Science, Technology and Research',
      },
      {
        text: 'National Research Foundation (NRF)',
        textEn: 'National Research Foundation (NRF)',
        url: 'https://www.nrf.gov.sg/',
      },
    ],
  },
  {
    icon: '📊',
    title: '指标与报告',
    titleKo: '지표 및 보고서',
    titleJa: '指標と報告',
    titleEn: 'Indicators and Reports',
    links: [
      {
        text: 'Temasek Review 2026（含 §3.3 Our AI Strategy）',
        textKo: 'Temasek Review 2026(§3.3 Our AI Strategy 포함)',
        textJa: 'Temasek Review 2026（§3.3 Our AI Strategy を含む）',
        textEn: 'Temasek Review 2026 (incl. §3.3 Our AI Strategy)',
        url: 'https://www.temasekreview.com.sg/',
        note: '淡马锡, 2026-07',
        noteKo: '테마섹, 2026-07',
        noteJa: 'テマセク, 2026-07',
        noteEn: 'Temasek, July 2026',
      },
      {
        text: 'Stanford AI Index Report',
        textEn: 'Stanford AI Index Report',
        url: 'https://aiindex.stanford.edu/',
        note: '年度全球 AI 发展报告',
        noteKo: '연간 글로벌 AI 발전 보고서',
        noteJa: '年度グローバル AI 発展レポート',
        noteEn: 'Annual global AI development report',
      },
      {
        text: 'Tortoise Global AI Index（存档）',
        textEn: 'Tortoise Global AI Index (archived)',
        url: 'https://web.archive.org/web/20250301020115/https://www.tortoisemedia.com/intelligence/global-ai',
        note: '全球 AI 就绪度排名（2025-03 存档快照）',
        noteKo: '글로벌 AI 준비도 순위 (2025-03 아카이브 스냅샷)',
        noteJa: 'グローバル AI レディネスランキング（2025-03 アーカイブ）',
        noteEn: 'Global AI readiness ranking (archived snapshot, March 2025)',
      },
      {
        text: 'Oxford Insights Government AI Readiness Index',
        textEn: 'Oxford Insights Government AI Readiness Index',
        url: 'https://oxfordinsights.com/ai-readiness/ai-readiness-index/',
      },
      {
        text: 'Microsoft AI Economy Institute — Global AI Adoption 2025',
        textEn: 'Microsoft AI Economy Institute — Global AI Adoption 2025',
        url: 'https://www.microsoft.com/en-us/corporate-responsibility/topics/ai-economy-institute/reports/global-ai-adoption-2025/',
        note: '新加坡 AI 采用率全球第 2（60.9%），2026.1 发布',
        noteKo: '싱가포르 AI 채택률 글로벌 2위(60.9%), 2026.1 발표',
        noteJa: 'シンガポール AI 採用率グローバル第2位（60.9%）、2026.1発表',
        noteEn: 'Singapore ranked 2nd globally on AI adoption (60.9%); released January 2026',
        translation: '/microsoft-global-ai-adoption-2025/',
      },
      {
        text: 'OpenAI Signals — 国家级 ChatGPT 使用数据',
        textKo: 'OpenAI Signals — 국가별 ChatGPT 이용 데이터',
        textJa: 'OpenAI Signals — 国別 ChatGPT 利用データ',
        textEn: 'OpenAI Signals — country-level ChatGPT usage data',
        url: 'https://openai.com/signals/data/',
        note: '新加坡人均消息量 147 国第一（2026 Q2），CC BY 4.0 开放数据',
        noteKo: '싱가포르 1인당 메시지 수 147개국 중 1위(2026 Q2), CC BY 4.0 공개 데이터',
        noteJa: 'シンガポールの一人当たりメッセージ数が147か国中1位（2026 Q2）、CC BY 4.0 オープンデータ',
        noteEn: 'Singapore ranked 1st of 147 countries on messages per capita (Q2 2026); open data under CC BY 4.0',
        translation: '/openai-signals-chatgpt-at-work-2026/',
      },
      {
        text: 'AI Diffusion 技术论文',
        textKo: 'AI Diffusion 기술 논문',
        textJa: 'AI Diffusion 技術論文',
        textEn: 'AI Diffusion technical paper',
        url: 'https://arxiv.org/abs/2511.02781',
        note: '报告方法论详解，arXiv 2025.11',
        noteKo: '보고서 방법론 상세 설명, arXiv 2025.11',
        noteJa: 'レポート方法論詳解、arXiv 2025.11',
        noteEn: 'Detailed methodology for the report; arXiv, November 2025',
      },
      {
        text: 'data.gov.sg',
        textEn: 'data.gov.sg',
        url: 'https://data.gov.sg/',
        note: '新加坡政府开放数据',
        noteKo: '싱가포르 정부 공개 데이터',
        noteJa: 'シンガポール政府オープンデータ',
        noteEn: 'Singapore government open data portal',
      },
    ],
  },
  {
    icon: '📰',
    title: '分析与报道',
    titleKo: '분석 및 보도',
    titleJa: '分析と報道',
    titleEn: 'Analysis and Reporting',
    links: [
      {
        text: 'CNA — AI in Singapore',
        textEn: 'CNA — AI in Singapore',
        url: 'https://www.channelnewsasia.com/topic/artificial-intelligence',
      },
      {
        text: 'Straits Times — AI Coverage',
        textEn: 'Straits Times — AI Coverage',
        url: 'https://www.straitstimes.com/tags/artificial-intelligence',
      },
      {
        text: 'GovInsider — Smart Government',
        textEn: 'GovInsider — Smart Government',
        url: 'https://govinsider.asia/intl-en/category/smart-gov',
      },
      {
        text: 'Tech in Asia — AI',
        textEn: 'Tech in Asia — AI',
        url: 'https://www.techinasia.com/tag/artificial-intelligence-singapore',
      },
      {
        text: 'Computer Weekly — Singapore pushes for global standard to test generative AI',
        textEn: 'Computer Weekly — Singapore pushes for global standard to test generative AI',
        url: 'https://www.computerweekly.com/news/366641943/Singapore-pushes-for-global-standard-to-test-generative-AI',
        note: '2026-04 ISO/IEC 42119-8 报道',
        noteKo: '2026-04 ISO/IEC 42119-8 보도',
        noteJa: '2026-04 ISO/IEC 42119-8 報道',
        noteEn: 'Coverage of the ISO/IEC 42119-8 proposal, April 2026',
      },
      {
        text: 'TNGlobal — Singapore pushes first international benchmark for generative AI testing',
        textEn: 'TNGlobal — Singapore pushes first international benchmark for generative AI testing',
        url: 'https://technode.global/2026/04/21/singapore-pushes-first-international-benchmark-for-generative-ai-testing/',
        note: '2026-04 SC 42 第 17 届全会现场报道',
        noteKo: '2026-04 SC 42 제 17회 전체 회의 현장 보도',
        noteJa: '2026-04 SC 42 第17回全体会議現場報道',
        noteEn: 'On-the-ground report from the 17th SC 42 plenary, April 2026',
      },
    ],
  },
  {
    icon: '🌏',
    title: '国际对标',
    titleKo: '국제 벤치마크',
    titleJa: '国際ベンチマーク',
    titleEn: 'International Benchmarks',
    links: [
      { text: 'OECD AI Policy Observatory', textEn: 'OECD AI Policy Observatory', url: 'https://oecd.ai/' },
      {
        text: 'US AI Bill of Rights',
        textEn: 'US AI Bill of Rights',
        url: 'https://bidenwhitehouse.archives.gov/ostp/ai-bill-of-rights/',
      },
      {
        text: 'EU AI Act',
        textEn: 'EU AI Act',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      },
      {
        text: 'ASEAN Guide on AI Governance and Ethics',
        textEn: 'ASEAN Guide on AI Governance and Ethics',
        url: 'https://asean.org/book/asean-guide-on-ai-governance-and-ethics/',
      },
    ],
  },
  {
    icon: '🎓',
    title: '学术与深度',
    titleKo: '학술 및 심도',
    titleJa: '学術と深度',
    titleEn: 'Academic and Long-Form',
    links: [
      {
        text: "Harmonizing AI governance: Singapore and France's AI policies",
        textEn: "Harmonizing AI governance: Singapore and France's AI policies",
        url: 'https://link.springer.com/article/10.1007/s43508-025-00116-w',
        note: 'AI & Society',
        noteEn: 'AI & Society',
      },
      {
        text: 'Asian Journal of Law and Society — AI Law',
        textEn: 'Asian Journal of Law and Society — AI Law',
        url: 'https://www.cambridge.org/core/journals/asian-journal-of-law-and-society',
      },
    ],
  },
];
