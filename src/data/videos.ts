// 新加坡 AI 视频观点数据

import { toTraditional } from '~/i18n/opencc';

export interface VideoItem {
  id: string;
  title: string;
  titleEn?: string;
  titleJa?: string;
  titleKo?: string;
  speaker: string;
  speakerTitle: string;
  speakerTitleEn?: string;
  speakerTitleJa?: string;
  speakerTitleKo?: string;
  speakerType: 'government' | 'academic' | 'industry';
  date: string;
  duration: string;
  summary: string;
  summaryEn?: string;
  summaryJa?: string;
  summaryKo?: string;
  /** 一句话：这条对新加坡 AI 战略为什么重要（含一个具体数字 / 日期 / 机构）。
   *  与 summary（发生了什么）分开。四语同 commit；drafted by
   *  scripts/lib/why-it-matters.ts, gated by check:i18n-completeness. */
  whyItMatters?: string;
  whyItMattersEn?: string;
  whyItMattersJa?: string;
  whyItMattersKo?: string;
  topic: string;
  topicEn?: string;
  topicJa?: string;
  topicKo?: string;
  youtubeUrl: string;
  channel: string;
  /** YYYY-MM-DD; the date this record was first added to the repo. Used by
   *  src/utils/derived-updates.ts to surface a homepage "Recent updates"
   *  entry. Set automatically by emit pipelines; manual additions must set
   *  it too. Old records may be undefined → not surfaced. */
  addedAt?: string;
  topicIds?: string[]; // controlled topic ids (src/data/topics.ts); explicit values override topic-mappings
}

export interface VideoCategory {
  name: string;
  nameEn?: string;
  nameJa?: string;
  nameKo?: string;
  icon: string;
  description: string;
  descriptionEn?: string;
  descriptionJa?: string;
  descriptionKo?: string;
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  {
    name: 'AI 战略与愿景',
    nameKo: 'AI 전략과 비전',
    nameJa: 'AI 戦略とビジョン',
    nameEn: 'AI Strategy & Vision',
    icon: 'tabler:target',
    description: '国家 AI 战略规划、Smart Nation 愿景',
    descriptionKo: '국가 AI 전략 수립, Smart Nation 비전',
    descriptionJa: '国家 AI 戦略計画、Smart Nation ビジョン',
    descriptionEn: 'National AI strategy, Smart Nation vision',
  },
  {
    name: 'AI 治理与监管',
    nameKo: 'AI 거버넌스와 규제',
    nameJa: 'AI ガバナンスと規制',
    nameEn: 'AI Governance & Regulation',
    icon: 'tabler:scale',
    description: 'AI 伦理、法规、安全框架',
    descriptionKo: 'AI 윤리, 법규, 안전 프레임워크',
    descriptionJa: 'AI 倫理、法規、セーフティフレームワーク',
    descriptionEn: 'AI ethics, regulation, safety frameworks',
  },
  {
    name: 'AI 人才与教育',
    nameKo: 'AI 인재와 교육',
    nameJa: 'AI 人材と教育',
    nameEn: 'AI Talent & Education',
    icon: 'tabler:school',
    description: 'AI 人才培养、教育计划',
    descriptionKo: 'AI 인재 양성, 교육 계획',
    descriptionJa: 'AI 人材育成、教育計画',
    descriptionEn: 'AI talent development, education programmes',
  },
  {
    name: 'AI 产业与应用',
    nameKo: 'AI 산업과 응용',
    nameJa: 'AI 産業と応用',
    nameEn: 'AI Industry & Applications',
    icon: 'tabler:building',
    description: '行业应用、企业实践、创业',
    descriptionKo: '산업 응용, 기업 실무, 스타트업',
    descriptionJa: '業界応用、企業実践、起業',
    descriptionEn: 'Industry applications, enterprise practice, entrepreneurship',
  },
  {
    name: '国际合作与对标',
    nameKo: '국제 협력과 벤치마크',
    nameJa: '国際協力とベンチマーク',
    nameEn: 'International Cooperation & Benchmarking',
    icon: 'tabler:world',
    description: '跨国合作、国际会议、区域比较',
    descriptionKo: '국제 협력, 국제 회의, 지역 비교',
    descriptionJa: 'クロスボーダー協力、国際会議、地域比較',
    descriptionEn: 'Cross-border cooperation, international forums, regional comparison',
  },
];

export const SPEAKER_TYPE_LABELS: Record<string, string> = {
  government: '政府官员',
  academic: '学者',
  industry: '行业领袖',
};

export const SPEAKER_TYPE_LABELS_EN: Record<string, string> = {
  government: 'Government Official',
  academic: 'Academic',
  industry: 'Industry Leader',
};

export const SPEAKER_TYPE_LABELS_JA: Record<string, string> = {
  government: '政府関係者',
  academic: '研究者',
  industry: '産業界リーダー',
};

/** Accept any Lang code from src/i18n. zh-tw runs the zh labels through
 *  OpenCC for Traditional Chinese rendering; ko reuses the en labels
 *  (Korean readers' English literacy is generally higher than their
 *  Chinese). When you author a dedicated `SPEAKER_TYPE_LABELS_KO`
 *  hand-translation, swap the en branch out. */
export function pickSpeakerTypeLabels(lang: string): Record<string, string> {
  if (lang === 'ja') return SPEAKER_TYPE_LABELS_JA;
  if (lang === 'en' || lang === 'ko') return SPEAKER_TYPE_LABELS_EN;
  if (lang === 'zh-tw') {
    return Object.fromEntries(Object.entries(SPEAKER_TYPE_LABELS).map(([k, v]) => [k, toTraditional(v)]));
  }
  return SPEAKER_TYPE_LABELS;
}

export const videos: VideoItem[] = [
  {
    id: 'v183',
    title: '明白 AI？数字政府与 Zaki Hussain 第 5 集',
    titleEn: 'Do AI Geddit? — Institute of Digital Government x Zaki Hussain Ep 5',
    titleJa: 'AI を理解する？デジタル政府と Zaki Hussain 第 5 話',
    titleKo: 'AI 알아보기? 디지털 정부와 자키 후사인 제5부',
    speaker: 'Zaki Hussain',
    speakerTitle: '数字政府学院官员',
    speakerTitleEn: 'Digital Government Institute Official',
    speakerTitleJa: 'デジタル政府学院の職員',
    speakerTitleKo: '디지털 정부 아카데미 관계자',
    speakerType: 'government',
    date: '2026-12-17',
    duration: '02:50',
    summary: '系列最后一集，总结对 AI 的理解。',
    summaryEn: 'The final episode of the series, summarizing understanding of AI.',
    summaryJa: 'シリーズの最終話で、AI についての理解をまとめています。',
    summaryKo: '이 시리즈의 마지막 편으로, AI에 대한 이해를 정리합니다.',
    whyItMatters: '数字政府学院联合 Smart Nation Singapore 以 5 集系列收官，显示新加坡把公务员 AI 素养列为战略前置功课',
    whyItMattersEn:
      'The Digital Government Academy partnered with Smart Nation Singapore to conclude a 5-part series, showing that Singapore treats AI literacy for civil servants as a strategic priority.',
    whyItMattersJa:
      'デジタル政府学院が Smart Nation Singapore と協力し、5 集シリーズで完結しました。これはシンガポール政府が公務員の AI 素養を戦略的前置課題として位置付けていることを示しています。',
    whyItMattersKo:
      '디지털 정부 아카데미가 Smart Nation Singapore와 협력하여 5부작 시리즈로 완결되었으며, 이는 싱가포르가 공무원의 AI 소양을 전략적 선행 과제로 여기고 있음을 나타냅니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=D0gdoFMS2IU',
    channel: 'Smart Nation Singapore',
    addedAt: '2026-12-18',
  },
  {
    id: 'v181',
    title: 'G20峰会：各国利用AI改善生活步伐不够快',
    titleEn: 'G20: Countries must speed up AI adoption to improve lives',
    titleJa: 'G20サミット：各国がAIを利用して生活を改善するペースが十分ではない',
    titleKo: 'G20 정상회담: 각국이 AI로 삶을 개선하는 속도가 미흡합니다',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-12-16',
    duration: '04:18',
    summary: '新加坡总理黄循财在G20峰会上呼吁各国加快采纳AI技术改善生活，同时加强风险防护。',
    summaryEn:
      "Singapore PM Lawrence Wong called on G20 leaders to adopt AI faster to improve people's lives while strengthening safeguards.",
    summaryJa:
      'シンガポール総理大臣ローレンス・ウォンはG20サミットで、各国がAI技術の採用を加速させて生活を改善し、同時にリスク防護を強化するよう呼びかけた。',
    summaryKo:
      '싱가포르 총리 Lawrence Wong은 G20 정상회담에서 각국이 AI 기술 채택을 가속화하여 삶을 개선하고, 동시에 위험 대응을 강화하도록 촉구했습니다.',
    whyItMatters: '黄循财在 G20 说，AI 采用太慢与超级智能失控同样值得担心，显示新加坡既重视安全护栏，也重视应用落地',
    whyItMattersEn:
      'At the G20, Lawrence Wong said slow AI adoption should worry countries as much as superintelligence getting out of control, showing that Singapore cares about putting AI to use as well as about guardrails',
    whyItMattersJa:
      'ローレンス・ウォン首相はG20で、AI活用の遅れは超知能の制御喪失と同じくらい懸念すべきだと述べた。シンガポールが安全対策だけでなく、AIの実用化も重視していることを示している',
    whyItMattersKo:
      'Lawrence Wong 총리는 G20에서 AI 도입이 느린 것도 초지능이 통제를 벗어나는 위험만큼 우려해야 한다고 말했다. 싱가포르가 안전장치뿐 아니라 AI 활용도 중시한다는 점을 보여준다',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=wj5i8GWg8_c',
    channel: 'CNA',
    addedAt: '2026-12-17',
  },
  {
    id: 'v182',
    title: '特朗普在G20 AI会议上赞新加坡',
    titleEn: "'You do not make mistakes', says Trump to PM Wong at G20 AI plenary",
    titleJa: 'トランプはG20 AI会議でシンガポールを称賛した',
    titleKo: '트럼프는 G20 AI 회의에서 싱가포르를 칭찬했습니다',
    speaker: 'Donald Trump',
    speakerTitle: '美国总统',
    speakerTitleEn: 'President of the United States',
    speakerTitleJa: 'アメリカ大統領',
    speakerTitleKo: '미국 대통령',
    speakerType: 'government',
    date: '2026-12-16',
    duration: '02:13',
    summary:
      '黄循财在 G20 能源与 AI 全体会议上说，推进 AI 的过程中难免犯错，这些教训也值得分享。特朗普回应说：「你不会犯错。」',
    summaryEn:
      'At the G20 plenary on energy and AI, PM Lawrence Wong said mistakes are likely along the way with AI and the lessons are worth sharing. US President Trump replied: "You do not make mistakes."',
    summaryJa:
      'G20のエネルギー・AI全体会議で、ローレンス・ウォン首相は、AIを進める過程で間違いは起こり得るもので、その教訓も共有する価値があると述べた。トランプ大統領は「あなたは間違いを犯さない」と応じた。',
    summaryKo:
      'G20 에너지·AI 전체 회의에서 Lawrence Wong 총리는 AI를 추진하는 과정에서 실수가 있을 수 있으며 그 교훈도 공유할 가치가 있다고 말했다. 트럼프 대통령은 “당신은 실수하지 않는다”고 답했다.',
    whyItMatters:
      '黄循财在 G20 会上说，新加坡不到一半的企业在用 AI，其中多数用得很浅，像聊天机器人，下一步是用 AI 改造运营',
    whyItMattersEn:
      'Lawrence Wong told the G20 that fewer than half of Singapore businesses use AI, and most of those use it superficially, like a chatbot; the next step is to transform operations with it',
    whyItMattersJa:
      'ローレンス・ウォン首相はG20で、AIを使うシンガポール企業は半数未満で、その多くはチャットボットのような表面的な利用にとどまると述べた。次の課題はAIによる業務の変革だ',
    whyItMattersKo:
      'Lawrence Wong 총리는 G20에서 AI를 쓰는 싱가포르 기업이 절반에 못 미치며, 그중 대다수는 챗봇처럼 피상적으로 쓴다고 말했다. 다음 과제는 AI로 운영 방식을 바꾸는 것이다',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=Vu6Vh_fSlMs',
    channel: 'The Straits Times',
    addedAt: '2026-12-17',
  },
  {
    id: 'v179',
    title: 'Josephine Teo 谈 AI 与网络防护',
    titleEn: 'Josephine Teo on AI and Cybersecurity',
    titleJa: 'ジョセフィン・テオがAIとネットワーク防護について語ります',
    titleKo: 'Josephine Teo가 AI와 사이버 보안을 논하다',
    speaker: 'Josephine Teo',
    speakerTitle: '通讯及新闻部长',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerTitleJa: '通信情報省（MCI）大臣',
    speakerTitleKo: '통신정보부(MCI) 장관',
    speakerType: 'government',
    date: '2026-12-14',
    duration: '17:47',
    summary: '数字发展及信息部长建议网络卫士利用 AI 应对日益复杂的网络攻击。',
    summaryEn:
      'The Minister for Digital Development and Information urges cyberdefenders to harness AI against increasingly sophisticated cyberattacks.',
    summaryJa:
      'デジタル発展・情報部長は、サイバー防衛者にAIを活用して日益複雑化するサイバー攻撃に対応することを勧告しています。',
    summaryKo:
      '디지털발전정보부 장관은 사이버 보안 전문가들이 점점 복잡해지는 사이버 공격에 대응하기 위해 AI를 활용할 것을 권장합니다.',
    whyItMatters: 'Josephine Teo 12 月 11 日呼吁网络卫士用 AI 反制，显示新加坡网络防御正跟攻击方的 AI 节奏追赶',
    whyItMattersEn:
      "On December 11, Josephine Teo called on cyber defenders to use AI for counter-measures, showing Singapore's cyber defence is catching up with attackers' AI pace",
    whyItMattersJa:
      'ジョセフィーン・テオ氏は12月11日、サイバーセキュリティ専門家にAIを用いて対抗するよう呼びかけました。これはシンガポールのサイバー防御が攻撃者のAIペースに追いつこうとしている状況を示しています。',
    whyItMattersKo:
      'Josephine Teo가 12월 11일 사이버 방위 전문가들에게 AI를 활용해 대응할 것을 촉구했으며, 싱가포르의 사이버 방위가 공격자의 AI 속도를 따라잡고 있음을 보여준다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=KEMy4Z5bzKk',
    channel: 'The Straits Times',
    addedAt: '2026-12-15',
  },
  {
    id: 'v180',
    title: 'PSA新加坡两天AI编码助手实战',
    titleEn: 'How PSA Singapore Put AI Coding Assistants to Work in Just 2 Days',
    titleJa: 'PSAシンガポールの二日間AIコーディングアシスタント実践',
    titleKo: 'PSA 싱가포르 2일 AI 코딩 도우미 실습',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-12-14',
    duration: '02:23',
    summary: 'PSA新加坡举办两天工作坊助力工程师掌握AI编码助手,课程涵盖提示工程、智能体开发及多智能体协调。',
    summaryEn:
      'PSA Singapore held a two-day intensive workshop for engineers on AI coding assistants. Training covered prompt engineering, agent development and multi-agent orchestration.',
    summaryJa:
      'PSAシンガポールは、エンジニアがAIコーディングアシスタントをマスターするのを支援する二日間のワークショップを開催しています。コース内容はプロンプトエンジニアリング、エージェント開発、マルチエージェント協調をカバーしています。',
    summaryKo:
      'PSA 싱가포르는 엔지니어들이 AI 코딩 도우미를 습득하도록 2일 워크숍을 개최합니다. 과정은 프롬프트 엔지니어링, 에이전트 개발 및 다중 에이전트 조율을 포함합니다.',
    whyItMatters:
      '两天工作坊成为 AIxTech 完成 Power-Up 阶段的替代通道，显示 AI Singapore 正把技能战略重心从个人试验转向企业整队赋能',
    whyItMattersEn:
      'A two-day workshop became an alternative pathway for AIxTech to complete the Power-Up phase, showing AI Singapore is shifting its skills strategy focus from individual experimentation to enterprise team empowerment',
    whyItMattersJa:
      '2日間のワークショップがAIxTechのPower-Upステージ完了の代替経路となり、AI Singaporeが技能戦略の焦点を個別試験から企業チームのエンパワーメントへシフトしている状況を示しています。',
    whyItMattersKo:
      '2일 워크숍이 AIxTech의 Power-Up 단계 완료를 위한 대체 경로가 되었으며, AI Singapore가 기술 전략의 초점을 개인 실험에서 기업 조직의 역량 강화로 옮기고 있음을 보여준다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=diHXC1q0Qc8',
    channel: 'AI Singapore',
    addedAt: '2026-12-15',
  },
  {
    id: 'v178',
    title: 'AI应成为新加坡应对网络攻击的利器',
    titleEn: "AI Should Be Part of Singapore's Cyberattack Defense",
    titleJa: 'AIはシンガポールのサイバー攻撃対策の有力な手段となるべきです。',
    titleKo: 'AI는 싱가포르가 사이버 공격에 대응하는 주요 도구가 되어야 합니다.',
    speaker: 'Josephine Teo',
    speakerTitle: '数码发展及新闻部长',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerTitleJa: 'デジタル開発情報大臣（MDDI）',
    speakerTitleKo: '디지털개발정보부(MDDI) 장관',
    speakerType: 'government',
    date: '2026-12-13',
    duration: '02:43',
    summary: '数码发展及新闻部长指出,AI可帮助网络防御人员更快速、有效地发现漏洞和应对威胁。',
    summaryEn:
      'The Minister for Digital Development and Information emphasized that AI can help cyberdefenders work faster and more effectively to discover vulnerabilities and respond to threats.',
    summaryJa:
      'MDDI大臣は、AIがサイバー防御担当者の脆弱性検出と脅威対応をより迅速かつ効果的に支援することができると指摘しました。',
    summaryKo:
      'MDDI 장관은 AI가 사이버 방어 인력의 취약점 발견과 위협 대응을 더욱 신속하고 효과적으로 지원할 수 있다고 지적했습니다.',
    whyItMatters:
      'Josephine Teo 12 月 11 日在第九届 Cybersecurity Awards 公开喊话，把 AI 防御从技术选项提升为政策基准线',
    whyItMattersEn:
      'At the Ninth Cybersecurity Awards on December 11, Josephine Teo publicly called for raising AI defense from a technical option to a policy baseline.',
    whyItMattersJa:
      'ジョセフィン・テオは12月11日の第9回 Cybersecurity Awards で、AI防御を技術的選択肢から政策的基準線へと引き上げることを公開で提唱しました。',
    whyItMattersKo:
      'Josephine Teo는 12월 11일 제9회 Cybersecurity Awards에서 AI 방어를 기술 옵션에서 정책 기준선으로 격상해야 한다고 공개 주장했습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=FPuDWpsPwJA',
    channel: 'The Straits Times',
    addedAt: '2026-12-14',
  },
  {
    id: 'v177',
    title: '新加坡大学调整课程应对AI就业市场',
    titleEn: 'Universities revamping courses for AI job market',
    titleJa: 'シンガポール大学、AI就業市場に対応するため課程を調整',
    titleKo: '싱가포르 대학들이 AI 취업 시장에 대응하기 위해 교과 과정을 조정합니다',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-12-12',
    duration: '02:46',
    summary: '新加坡大学调整课程和职业支持，帮助学生适应AI驱动的就业市场。教育工作者警告就业机会仍然有限。',
    summaryEn:
      "Singapore's universities are revamping courses and career support to help students prepare for an AI-driven job market. Educators warn that job opportunities remain limited.",
    summaryJa:
      'シンガポール大学が課程と職業支援を調整し、学生がAI駆動型の就業市場に適応するのを支援しています。教育者は就業機会がまだ限定的であると警告しています。',
    summaryKo:
      '싱가포르 대학들이 교과 과정과 직업 지원을 조정하여 학생들이 AI가 주도하는 취업 시장에 적응하도록 도움을 줍니다. 교육자들은 취업 기회가 여전히 제한적이라고 경고합니다.',
    whyItMatters: 'MOM 数据显示六月有五分之一毕业生仍未就业，暴露新加坡 AI 技能培训与岗位供给的落差',
    whyItMattersEn:
      "MOM data shows that one-fifth of June graduates remain unemployed, exposing the gap between Singapore's AI skills training and job supply.",
    whyItMattersJa:
      'MOMのデータが示すように、六月には卒業生の五分の一が引き続き未就職の状態にあり、シンガポールのAI技能訓練と職務供給のギャップが露呈しています。',
    whyItMattersKo:
      'MOM 데이터는 6월 졸업생의 5분의 1이 여전히 취업하지 못했음을 보여주며, 싱가포르 AI 기술 교육과 일자리 공급 간의 격차를 드러냅니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=UNiZoGcseLY',
    channel: 'CNA',
    addedAt: '2026-12-13',
  },
  {
    id: 'v174',
    title: '榜鹅数字区启动：万名员工与机器人投入运营',
    titleEn: 'Punggol Digital District launches with 10,000 employees and 50 robots',
    titleJa: 'バンガデジタルゾーン始動：万人の従業員とロボットが運用に投入されます',
    titleKo: '뱅어 디지털 구역 시작: 만 명 직원 및 로봇 운영 개시',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-12-11',
    duration: '05:44',
    summary: '新加坡榜鹅数字区正式启动，万名员工和五十台机器人将投入运营，预期支持逾二万八千个工作岗位。',
    summaryEn:
      "Singapore's Punggol Digital District officially launches with 10,000 employees and 50 robots starting operations. The precinct will support approximately 28,000 jobs when fully operational.",
    summaryJa:
      'シンガポールのバンガデジタルゾーンが正式に稼働を開始し、万人の従業員と50台のロボットが運用に投入され、2万8千を超える職位の創出が期待されます。',
    summaryKo:
      '싱가포르 뱅어 디지털 구역이 정식 시작됩니다. 만 명의 직원과 50대 로봇이 운영에 투입될 예정이며, 2만 8천여 개의 일자리 창출이 예상됩니다.',
    whyItMatters:
      '十余年筹建后榜鹅数字区把机器人测试从实验室搬进真实职场用 28000 个岗位检验新加坡能否规模化复制这一模式',
    whyItMattersEn:
      'After more than a decade of planning, Punggol Digital District moved robot testing from the laboratory to real workplaces, using 28,000 positions to test whether Singapore can replicate this model at scale.',
    whyItMattersJa:
      '10年以上の建設期間を経て、パンゴル・デジタル区はロボットテストを実験室から実際の職場へ移し、28,000のポジションでシンガポールがこのモデルを規模化し複製できるかを検証しています。',
    whyItMattersKo:
      '십여 년의 준비 끝에 펑골 디지털 구역은 로봇 테스트를 실험실에서 실제 업무 현장으로 옮겨, 28,000개 직무를 통해 싱가포르가 이 모델을 규모화하여 복제할 수 있는지를 검증합니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=zoaCBvUny2A',
    channel: 'CNA',
    addedAt: '2026-12-12',
  },
  {
    id: 'v175',
    title: '新加坡试用 AI 防御网络威胁',
    titleEn: 'Singapore trials AI for cyber defense',
    titleJa: 'シンガポール、AIによるサイバー脅威防御を試行しています',
    titleKo: '싱가포르, AI로 사이버 위협 방어 시범',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-12-11',
    duration: '02:26',
    summary: '面对网络事件激增,新加坡试用 AI 防御技术,建立跨部门沙箱共享网络防御经验。',
    summaryEn:
      'Singapore is testing AI for cyber defense as reported incidents surge. A sandbox has been set up across critical sectors to share lessons on using AI effectively for cybersecurity operations.',
    summaryJa:
      'サイバーインシデントの急増に対応して、シンガポールはAIを用いた防御技術を試行し、部門横断的なサンドボックスを構築してネットワーク防御経験を共有しています。',
    summaryKo:
      '사이버 사건의 급증에 대응하여 싱가포르는 AI 기반 방어 기술을 시범 도입하고, 부처 간 샌드박스를 구축하여 사이버 방어 경험을 공유하고 있습니다.',
    whyItMatters: '网络事件月均数自 9 月起增至前 8 个月的三倍,暴露单点防御跟不上威胁速度,促使 CSA 建跨部门 AI 共享沙箱',
    whyItMattersEn:
      'Starting in September, the average monthly number of network incidents increased to three times that of the previous eight months, exposing that point defense cannot keep pace with the speed of threats, prompting the CSA to establish a cross-department shared AI sandbox.',
    whyItMattersJa:
      'ネットワークインシデントの月平均件数が9月から前8ヶ月の3倍に増加し、ポイント防御が脅威速度に追いつけないことを暴露し、CSAが部門横断的なAI共有サンドボックスの構築を促しました。',
    whyItMattersKo:
      '사이버 사건의 월평균 발생 건수가 9월부터 직전 8개월 평균의 3배로 증가했으며, 이는 단일 지점 방어가 위협의 속도를 따라잡을 수 없음을 드러냈고, CSA가 부처 간 AI 공유 샌드박스를 구축하도록 촉발했습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=kluKZPuG_dU',
    channel: 'CNA',
    addedAt: '2026-12-12',
  },
  {
    id: 'v176',
    title: '2027年榜鹅数字区部署50多台机器人',
    titleEn: 'Over 50 Robots for Punggol Digital District in 2027',
    titleJa: '2027年、バンガデジタルゾーンに50台以上のロボットが配置されます',
    titleKo: '2027년 뱅어 디지털 구역에 50대 이상의 로봇 배치',
    speaker: 'The Straits Times',
    speakerTitle: '海峡时报报道',
    speakerTitleEn: 'The Straits Times report',
    speakerTitleJa: 'ストレーツ・タイムズの報道',
    speakerTitleKo: '스트레이츠 타임즈 보도',
    speakerType: 'industry',
    date: '2026-12-11',
    duration: '01:50',
    summary: '50多台机器人将于2027年在榜鹅数字区进行巡逻、清洁、导航和礼宾服务。该项目由JTC、IMDA等机构主导。',
    summaryEn:
      'Over 50 robots will patrol, clean, assist navigation and provide concierge services at Punggol Digital District from 2027. Led by JTC, IMDA and Singapore Institute of Technology.',
    summaryJa:
      '50台以上のロボットが2027年にバンガデジタルゾーンで巡回、清掃、ナビゲーション、コンシェルジュサービスを実施する予定です。本プロジェクトはJTC、IMDAなどの機関が主導しています。',
    summaryKo:
      '50대 이상의 로봇이 2027년 뱅어 디지털 구역에서 순찰, 청소, 길 안내 및 안내 서비스를 수행할 예정입니다. 이 프로젝트는 JTC, IMDA 등의 기관이 주도하고 있습니다.',
    whyItMatters: 'JTC、IMDA 与 SIT 联合主导的榜鹅机器人试点，检验新加坡能否在 2027 年前把服务机器人变成城市治理标配',
    whyItMattersEn:
      'The Punggol robot trial jointly led by JTC, IMDA, and SIT tests whether Singapore can make service robots a standard feature of city management by 2027.',
    whyItMattersJa:
      'JTC、IMDA、SITが共同で主導するパンゴル・ロボット試験は、シンガポールが2027年までにサービスロボットを都市ガバナンスの標準設備にできるかを検証しています。',
    whyItMattersKo:
      'JTC, IMDA, SIT이 공동으로 주도하는 펑골 로봇 시범 사업은 싱가포르가 2027년 전에 서비스 로봇을 도시 거버넌스의 표준으로 정착할 수 있는지를 검증합니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=lycqA-j34v0',
    channel: 'The Straits Times',
    addedAt: '2026-12-12',
  },
  {
    id: 'v169',
    title: '新加坡AI企业对增长前景保持乐观',
    titleEn: 'AI firms in Singapore remain optimistic about growth opportunities',
    titleJa: 'シンガポール AI 企業は成長見通しに楽観的姿勢を保っています。',
    titleKo: '싱가포르 인공지능 기업들이 성장 전망에 대해 낙관적 태도를 유지하고 있습니다.',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-12-10',
    duration: '02:59',
    summary: '新加坡AI企业对增长前景保持乐观,但需通过技能提升和妥善应用技术来维持增长势头。',
    summaryEn:
      'AI firms in Singapore remain optimistic despite demand moderation forecasts for late 2027. Sustaining growth depends on how companies deploy technology and equip workers with necessary skills.',
    summaryJa:
      'シンガポール AI 企業は成長見通しに楽観的姿勢を保っていますが、スキル向上と適切な技術応用を通じて成長勢いを維持する必要があります。',
    summaryKo:
      '싱가포르 인공지능 기업들이 성장 전망에 대해 낙관적 태도를 유지하고 있으나, 역량 강화와 적절한 기술 활용을 통해 성장 추진력을 유지해야 합니다.',
    whyItMatters: '新加坡 AI 企业乐观情绪与 2027 年下半年需求转弱预测相悖，技能提升速度将决定繁荣能否延续',
    whyItMattersEn:
      "Singapore AI companies' optimism contradicts predictions of weakened demand in the second half of 2027; the pace of skills development will determine whether prosperity can continue.",
    whyItMattersJa:
      'シンガポール AI 企業の楽観的な見通しは 2027 年下半期の需要減弱予測と矛盾しており、スキル向上速度が繁栄の継続を左右することになります。',
    whyItMattersKo:
      '싱가포르 AI 기업들의 낙관적 심리가 2027년 하반기 수요 약화 예측과 충돌하고 있으며, 기술 역량 강화 속도가 번영의 지속 여부를 결정할 것입니다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=aPzyXM-Bgto',
    channel: 'CNA',
    addedAt: '2026-12-11',
  },
  {
    id: 'v170',
    title: 'AI 有所得? 第四集 - Zaki Hussain',
    titleEn: 'Do AI Geddit? Ep 4 — Zaki Hussain',
    titleJa: 'AI で得られるものは? 第4集 - Zaki Hussain',
    titleKo: '「AI 있겠나요?」 제4편 - 자키 후싸인',
    speaker: 'Zaki Hussain',
    speakerTitle: '数字政府学院',
    speakerTitleEn: 'Institute of Digital Government',
    speakerTitleJa: 'デジタル政府アカデミー',
    speakerTitleKo: '디지털 정부 아카데미',
    speakerType: 'government',
    date: '2026-12-10',
    duration: '02:53',
    summary: '系列第四集，探讨领导者如何有目的地利用 AI。',
    summaryEn: 'The fourth episode of the series discussing how leaders can use AI purposefully.',
    summaryJa: 'このシリーズの第4集では、リーダーがいかに目的を持って AI を活用するかを探ります。',
    summaryKo: '시리즈 제4편에서 리더들이 어떻게 의도적으로 AI를 활용하는지 다룹니다.',
    whyItMatters: '数字政府学院把系列倒数第二集留给领导者议题，释放新加坡 AI 推广正从技能转向高层心智的信号',
    whyItMattersEn:
      "The Digital Government Academy reserves the penultimate episode of the series for the leadership topic, signaling that Singapore's AI promotion is shifting from skills development to executive mindsets.",
    whyItMattersJa:
      '数字政府学院がシリーズの倒数第二集をリーダーシップのテーマに充てることで、シンガポール AI の推進が技能から上層指導者の思考へシフトしているという信号を発信しています。',
    whyItMattersKo:
      '디지털 정부 아카데미가 시리즈 마지막 이전 편을 리더십 주제로 남기며, 싱가포르 AI 추진이 기술에서 고급 리더십 의식으로 전환하고 있다는 신호를 보냅니다',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=kzM7vHLydRY',
    channel: 'Smart Nation Singapore',
    addedAt: '2026-12-11',
  },
  {
    id: 'v171',
    title: '用 AI 改进工作流程、拯救生命',
    titleEn: 'Using AI to Improve Workflows and Save Lives',
    titleJa: 'AI を用いて業務フローを改善し、命を救う',
    titleKo: 'AI를 활용하여 업무 흐름을 개선하고 생명을 구하기',
    speaker: "Na'im",
    speakerTitle: '数字政府研究院嘉宾',
    speakerTitleEn: 'Institute of Digital Government Guest Speaker',
    speakerTitleJa: 'デジタル政府研究所のゲスト',
    speakerTitleKo: '디지털 정부 연구원 게스트',
    speakerType: 'government',
    date: '2026-12-10',
    duration: '02:42',
    summary: "Na'im 展示如何运用 AI 改进工作流程、帮助拯救生命。",
    summaryEn: "Na'im demonstrates how to use AI to improve workflows and save lives.",
    summaryJa: "Na'im は、AI を用いてワークフローを改善し、生命救済を支援する方法を示しています。",
    summaryKo: '나임이 AI를 활용하여 업무 흐름을 개선하고 생명을 구하는 방법을 보여줍니다.',
    whyItMatters:
      '数字政府研究院用个人故事而非数据佐证 AI 价值，说明新加坡 Smart Nation 的公务员 AI 应用仍停留在案例宣传阶段',
    whyItMattersEn:
      "The Digital Government Institute uses personal stories rather than data to substantiate AI value, indicating that Singapore's Smart Nation civil-service AI applications remain at the case-study promotion stage.",
    whyItMattersJa:
      '数字政府研究院は、データではなく個人の事例で AI の価値を立証しており、これはシンガポール Smart Nation の公務員向け AI 応用が依然として事例宣伝の段階にあることを示しています。',
    whyItMattersKo:
      '디지털 정부 연구원이 데이터가 아닌 개인의 이야기로 AI의 가치를 입증하는 것은 싱가포르 스마트 네이션의 공무원 AI 적용이 여전히 사례 홍보 단계에 머물고 있음을 시사합니다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=eaN4-KDKnTY',
    channel: 'Smart Nation Singapore',
    addedAt: '2026-12-11',
  },
  {
    id: 'v172',
    title: 'AI Geddit? 扎基谈数字政府',
    titleEn: 'Do AI Geddit? Zaki Hussain on AI and Digital Government',
    titleJa: 'AI Geddit? ザキがデジタル政府について語る',
    titleKo: '「AI 있겠나요?」 자키가 말하는 디지털 정부',
    speaker: 'Zaki Hussain',
    speakerTitle: '数字政府研究所',
    speakerTitleEn: 'Institute of Digital Government',
    speakerTitleJa: 'デジタル政府研究所',
    speakerTitleKo: '디지털 정부 연구소',
    speakerType: 'government',
    date: '2026-12-10',
    duration: '02:21',
    summary: '扎基与新启动的新加坡数字政府研究所讨论人工智能的相关话题。',
    summaryEn: 'Zaki Hussain discusses AI with the newly launched Institute of Digital Government Singapore.',
    summaryJa: 'ザキは新たに立ち上げたシンガポールのデジタル政府研究所とAIに関連する話題について討論しています。',
    summaryKo: '자키가 새로 출범한 싱가포르 디지털 정부 연구소와 함께 인공지능 관련 주제를 논의합니다.',
    whyItMatters: '新加坡数字政府研究所 12 月 10 日揭牌，标志 Smart Nation 的 AI 治理探索有了专责机构载体',
    whyItMattersEn:
      "Singapore's Digital Government Institute was unveiled on 10 December, marking that Smart Nation's AI governance exploration now has a dedicated institutional vehicle.",
    whyItMattersJa:
      'シンガポール数字政府研究所は 12 月 10 日に開設され、Smart Nation の AI ガバナンス探索が専任機構という具体的な担い手を獲得したことを示しています。',
    whyItMattersKo:
      '싱가포르 디지털 정부 연구소가 12월 10일 개소되며 스마트 네이션의 AI 거버넌스 탐색이 전담 기관의 조직적 토대를 갖추게 됩니다',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=VgjT0Tc6uF8',
    channel: 'Smart Nation Singapore',
    addedAt: '2026-12-11',
  },
  {
    id: 'v173',
    title: 'AI懂了吗？第一期',
    titleEn: 'Do AI Geddit? Episode 1',
    titleJa: 'AIわかりましたか?第一期',
    titleKo: '「AI 이해하셨나요?」 제1편',
    speaker: 'Zaki Hussain',
    speakerTitle: '嘉宾',
    speakerTitleEn: 'Featured Speaker',
    speakerTitleJa: 'ゲスト',
    speakerTitleKo: '게스트',
    speakerType: 'government',
    date: '2026-12-10',
    duration: '02:02',
    summary: '数字政府研究所推出的AI系列首集,讨论自动字幕等AI应用。',
    summaryEn:
      "Episode 1 of the Institute of Digital Government's AI series, discussing AI applications including auto-subtitling tools.",
    summaryJa: 'デジタル政府研究所が発表したAIシリーズの第一集では、自動字幕などのAI応用について討論しています。',
    summaryKo: '디지털 정부 연구소가 선보인 AI 시리즈의 첫 번째 편으로, 자동 자막 등 인공지능 활용 방법을 소개합니다.',
    whyItMatters: '数字政府研究所推出 AI 科普系列首集，选自动字幕开场，折射新加坡公众 AI 素养教育仍处起步阶段',
    whyItMattersEn:
      "The Digital Government Institute launches the first episode of its AI public-education series, opening with auto-generated captions, reflecting that Singapore's public AI literacy education remains at the initial stage.",
    whyItMattersJa:
      '数字政府研究所が AI 科学普及シリーズの第 1 集を立ち上げ、自動生成字幕をオープニングに選択したことは、シンガポール国民の AI 素養教育がまだ初期段階にあることを反映しています。',
    whyItMattersKo:
      '디지털 정부 연구소가 AI 대중 교육 시리즈 첫 편을 출시하고 자동 자막으로 오프닝을 선택한 것은 싱가포르 대중의 AI 소양 교육이 여전히 초기 단계에 있음을 반영합니다',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=uNP4SDqtLXE',
    channel: 'Smart Nation Singapore',
    addedAt: '2026-12-11',
  },
  {
    id: 'v167',
    title: '新毕业生在AI时代的职业挑战',
    titleEn: 'Is AI taking away entry-level jobs?',
    titleJa: '新卒業生のAI時代におけるキャリア課題',
    titleKo: '에이아이 시대의 신규 졸업생 직업 도전',
    speaker: 'govsg',
    speakerTitle: '新加坡政府',
    speakerTitleEn: 'Singapore Government',
    speakerTitleJa: 'シンガポール政府',
    speakerTitleKo: '싱가포르 정부',
    speakerType: 'government',
    date: '2026-12-08',
    duration: '00:30',
    summary: '新毕业生在AI能处理初级任务的时代入职。视频讨论如何获得实践经验、发展技能并在AI驱动的职场中保持竞争力。',
    summaryEn:
      'Fresh graduates enter workforce as AI handles tasks traditionally performed by juniors. The video explores strategies to gain hands-on experience, develop skills, and stay relevant in AI-driven workplaces.',
    summaryJa:
      '新卒業生はAIが初級レベルのタスクを処理できる時代に入職しています。本ビデオでは、実践経験をいかに獲得し、スキルを向上させ、AI駆動型の職場で競争力を維持するかについて論じています。',
    summaryKo:
      '신규 졸업생들이 에이아이가 초급 업무를 처리할 수 있는 시대에 입직합니다. 본 영상은 실무 경험을 얻고, 기술을 개발하며, 에이아이 기반 직장에서 경쟁력을 유지하는 방법을 논의합니다.',
    whyItMatters: 'govsg 借播客谈新人焦虑却未提具体政策，暴露新加坡应对 AI 冲击初级岗位的政策空白',
    whyItMattersEn:
      "GovSG discusses newcomer anxiety through a podcast but presents no concrete policies, exposing Singapore's policy gap on addressing AI's impact on entry-level positions",
    whyItMattersJa:
      'GovSGはポッドキャストを通じて新人の不安について論じているが、具体的な政策を提示していない。シンガポールのAIによる初級職への衝撃に対応する政策の空白が露呈している。',
    whyItMattersKo:
      '고브에스지(GOVSG)가 팟캐스트로 신입 불안감을 다루면서도 구체적 정책을 제시하지 않아, AI가 초급 직급에 미치는 영향에 대한 싱가포르의 정책 공백을 드러냈습니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=JFNvu9LONP8',
    channel: 'govsg',
    addedAt: '2026-12-09',
  },
  {
    id: 'v168',
    title: 'AI 正在改变工作，你准备好了吗？',
    titleEn: 'AI is changing your job. Are you ready?',
    titleJa: 'AIが仕事を変えています。皆さんは準備ができていますか。',
    titleKo: '에이아이가 업무를 변화시키고 있습니다. 준비가 되셨습니까?',
    speaker: 'Yeo Wee Siong',
    speakerTitle: '首席技能官',
    speakerTitleEn: 'Chief Skills Officer',
    speakerTitleJa: 'チーフスキルオフィサー',
    speakerTitleKo: '최고 기술 담당자',
    speakerType: 'government',
    date: '2026-12-08',
    duration: '33:58',
    summary: 'AI 改变工作，冲击初级岗位。员工和雇主需通过提升技能来应对。',
    summaryEn:
      'AI is transforming work and displacing entry-level tasks. Workers and employers must upskill to navigate this change.',
    summaryJa:
      'AIが仕事を変え、初級職に衝撃を与えています。従業員と雇用主はスキルの向上を通じて対応する必要があります。',
    summaryKo:
      '에이아이가 업무를 변화시키고 초급 직위에 영향을 미칩니다. 직원과 고용주는 기술 향상을 통해 대응해야 합니다.',
    whyItMatters: 'SWDA 首席技能官与 NTUC 代表这场对谈，把焦点从岗位流失转向升级技能的时间从哪里来',
    whyItMattersEn:
      "In a dialogue between SWDA's chief skills officer and an NTUC representative, the focus shifts from job losses to skills upgrading—but where will the time come from?",
    whyItMattersJa:
      'SWDA首席技能官とNTUC代表のこの対談は、焦点を職位喪失からスキルアップへシフトさせているが、そのための時間はどこから来るのか。',
    whyItMattersKo:
      'SWDA 최고 기술 담당관과 NTUC 대표의 이번 대화에서 초점이 직무 손실에서 기술 향상으로 옮겨갔으나, 그 시간을 어디에서 얻을지가 문제입니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=j-jtTDczKPw',
    channel: 'govsg',
    addedAt: '2026-12-09',
  },
  {
    id: 'v166',
    title: '新加坡漫展：人类艺术品获高溢价',
    titleEn: 'Human artwork draws premium amid AI rise',
    titleJa: 'シンガポール・マンガ展：人類芸術作品が高いプレミアムを獲得',
    titleKo: '싱가포르 만화 전시회: 인간 예술 작품 고가 거래',
    speaker: 'Beatrice Yap',
    speakerTitle: '记者',
    speakerTitleEn: 'Journalist',
    speakerTitleJa: '記者',
    speakerTitleKo: '기자',
    speakerType: 'industry',
    date: '2026-12-05',
    duration: '01:46',
    summary:
      '随着人工智能发展，原创人类艺术品需求增长30%，部分作品售价超S$30,000。收藏者越来越看重作品的人类创意价值。',
    summaryEn:
      "Demand for human-created artwork has risen 30% amid AI's growth, with pieces selling for over S$30,000. Collectors increasingly value the human touch in creative works.",
    summaryJa:
      'AIの発展に伴い、人間による創作芸術作品への需要が30%増加し、一部の作品の販売価格はS$30,000を超えています。コレクターはますます作品の人間的創意の価値を重視しています。',
    summaryKo:
      '인공지능이 발전함에 따라 창작 인간 예술 작품의 수요가 30% 증가하고 있으며, 일부 작품은 싱가포르 달러 30,000을 초과하는 가격에 거래되고 있습니다. 수집가들은 작품의 인간 창작 가치를 점점 더 중시하고 있습니다.',
    whyItMatters: '需求增长 30% 显示，AI 越普及，人类原创稀缺性溢价越高，是新加坡推广 AI 时需正视的反向市场信号',
    whyItMattersEn:
      'A 30% demand increase indicates that as AI becomes more prevalent, the premium for human-created scarcity rises—a counter-market signal Singapore must directly confront when promoting AI.',
    whyItMattersJa:
      '需要の 30% 増加は、AI が普及するほど人間による創作の希少性プレミアムが高まることを示しており、シンガポールが AI を推進する際に直視する必要がある逆向き市場信号です。',
    whyItMattersKo:
      '수요 증가 30%는 AI가 보편화될수록 인간 창작의 희소성 프리미엄이 높아진다는 것을 보여줍니다. 이는 싱가포르가 AI를 추진할 때 정면으로 직시해야 할 역방향 시장 신호입니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=kA9zxbYeWWM',
    channel: 'CNA',
    addedAt: '2026-12-06',
  },
  {
    id: 'v165',
    title: '工会副秘书长Patrick Tay谈新加坡就业与2027年前景',
    titleEn: 'Labour MP Patrick Tay on layoffs, job hugging and the 2027 job market outlook',
    titleJa: '工会副秘書長パトリック・テイがシンガポール雇用と2027年の展望について語る',
    titleKo: 'NTUC 부비서장 Patrick Tay, 싱가포르 고용 및 2027년 전망 논의',
    speaker: 'Patrick Tay',
    speakerTitle: '全国工会联合会副秘书长、先驱集选区议员',
    speakerTitleEn: 'NTUC Assistant Secretary-General and Member of Parliament for Pioneer SMC',
    speakerTitleJa: '全国工会連合会副秘書長、パイオニアGRC議員',
    speakerTitleKo: 'NTUC 부비서장, Pioneer GRC 의원',
    speakerType: 'government',
    date: '2026-12-02',
    duration: '44:31',
    summary:
      '新加坡经济增长预期下,却面临裁员、招聘谨慎和AI冲击导致的就业焦虑。讨论为何这些压力正压挤应届毕业生和中职专业人士的机会。',
    summaryEn:
      'Singapore experiences job market anxiety from layoffs, cautious hiring, and AI disruption. Patrick Tay discusses why these pressures disadvantage fresh graduates and mid-career professionals.',
    summaryJa:
      'シンガポール経済の成長見通しの中で、人員削減、採用の慎重さ、及びAIの衝撃に起因する雇用不安に直面しています。これらの圧力が応届卒業生と中職専門職の機会をいかに圧迫しているのかについて論じています。',
    summaryKo:
      '싱가포르는 경제 성장이 예상되는 가운데서도 감원, 신중한 채용, AI 충격으로 인한 고용 불안감에 직면하고 있습니다. 이러한 압력이 신입 졸업생과 직업 전문가들의 기회를 압박하는 이유를 논의합니다.',
    whyItMatters: '经济增长预测达 6%，却掩不住裁员焦虑，暴露 NTUC 要在推广 AI 与稳住劳动力信心之间两线作战',
    whyItMattersEn:
      'Economic growth forecast reaches 6%, yet cannot hide retrenchment anxiety, revealing that NTUC must wage a two-front battle—promoting AI while maintaining workforce confidence',
    whyItMattersJa:
      '経済成長予測が 6% に達する一方で、人員削減への不安は隠しようがなく、NTUC が AI 推進と労働力の信心維持の間で二正面作戦を展開する必要が浮き彫りになった。',
    whyItMattersKo:
      '경제성장 예측이 6%에 달했으나 감원 불안감을 감출 수 없으며, 이는 NTUC가 AI 추진과 노동력 신뢰 유지 사이에서 양면 전투를 벌여야 함을 드러냅니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=yoQ0fMwErK8',
    channel: 'The Straits Times',
    addedAt: '2026-12-03',
  },
  {
    id: 'v164',
    title: 'AI何时应该让位给医生?',
    titleEn: 'When should AI step aside for doctors?',
    titleJa: 'AIはいつ医者に判断を委ねるべきか？',
    titleKo: 'AI는 언제 의사에게 자리를 내주어야 합니까?',
    speaker: 'Ong Ye Kung',
    speakerTitle: '新加坡卫生部长',
    speakerTitleEn: 'Minister for Health, Singapore',
    speakerTitleJa: 'シンガポール衛生大臣',
    speakerTitleKo: '싱가포르 보건부 장관',
    speakerType: 'government',
    date: '2026-11-29',
    duration: '00:27',
    summary: '卫生部长翁永武解释AI在医疗中需要明确目的,以及如何定义医生和AI的角色以支持而非替代人类判断。',
    summaryEn:
      'Health Minister Ong Ye Kung explains why AI must serve a clear purpose in healthcare and how the roles of doctors and AI must be carefully defined to support, not replace, human judgment.',
    summaryJa:
      '保健省長（MOH）オンヨンウ氏は、医療分野でのAIは明確な目的が必要であること、ならびに医者とAIの役割を、人間の判断を支援する（代替ではなく）ものとして定義する方法について説明しています。',
    summaryKo:
      '보건부（MOH） 장관 웅영우는 의료 분야에서 AI가 명확한 목적을 가져야 하며, 인간의 판단을 대체하지 않고 지원하기 위해 의사와 AI의 역할을 어떻게 정의해야 하는지 설명했습니다.',
    whyItMatters: '翁永武以卫生部长身份公开定调,新加坡医疗 AI 的采用门槛将是角色是否清晰界定,而非技术能力上限',
    whyItMattersEn:
      "As Minister of Health(MOH), Ong Ye Kung has publicly stated that the adoption threshold for Singapore's healthcare AI will be whether roles are clearly defined, rather than technical capability limits.",
    whyItMattersJa:
      'オン・ヨン・ウーが保健省（MOH）大臣の立場で公開的に定調を述べた。シンガポール医療 AI の採用のしきい値は、技術能力の上限ではなく、役割が明確に定義されているかどうかになるという。',
    whyItMattersKo:
      '웅영우 보건부（MOH）장관은 싱가포르 의료 AI의 도입 기준이 역할의 명확한 규정 여부일 것이며, 기술 역량의 한계가 아님을 공개 입장으로 밝혔습니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=C1GhrJpd1S8',
    channel: 'govsg',
    addedAt: '2026-11-30',
  },
  {
    id: 'v160',
    title: '从AIAP毕业生到AI领导者',
    titleEn: 'The AIAP Graduate Who Turned Into an AI Leader',
    titleJa: 'AIAP卒業生からAIリーダーへ',
    titleKo: 'AIAP 졸업생에서 AI 리더로',
    speaker: 'Nick Yeo',
    speakerTitle: '海尼根全球GenAI实验室负责人',
    speakerTitleEn: "Head of Heineken's Global GenAI Lab",
    speakerTitleJa: 'ハイネケングローバルGenAI実験室長',
    speakerTitleKo: '하이네켄 글로벌 GenAI 실험실 책임자',
    speakerType: 'industry',
    date: '2026-11-28',
    duration: '01:21',
    summary: 'AIAP第二批毕业生尼克·耶奥从环境研究起步，经历金融审计工作，现领导海尼根全球GenAI实验室。',
    summaryEn:
      "AIAP Batch 2 graduate Nick Yeo began in environmental research, worked in finance and audit, and now leads Heineken's global GenAI lab.",
    summaryJa:
      'AIAP第二期卒業生ニック・ヨーは、環境研究から出発し、金融監査業務を経て、現在ハイネケングローバルGenAI実験室を率いています。',
    summaryKo:
      'AIAP 2기 졸업생 Nick Yeo는 환경 연구로부터 시작하여 금융 감사 업무를 거쳐, 현재 하이네켄 글로벌 GenAI 실험실을 이끌고 있습니다.',
    whyItMatters: 'AIAP 第二批毕业生执掌海尼根全球 GenAI 实验室，为新加坡人才管道能否产出全球级 AI 领导者给出正面例证',
    whyItMattersEn:
      "An AIAP second-batch graduate leads Heineken's global GenAI laboratory, providing positive evidence that Singapore's talent pipeline can produce global-level AI leaders",
    whyItMattersJa:
      'AIAP第2期卒業生がハイネケンのグローバルGenAI実験室を率いることで、シンガポール人材パイプラインがグローバル級のAIリーダーを輩出できるかという問題に対して肯定的な例証を示しています。',
    whyItMattersKo:
      'AIAP 2기 졸업생이 Heineken 글로벌 GenAI 랩을 이끌며, 싱가포르 인재 파이프라인이 세계급 AI 리더를 배출할 수 있다는 긍정적 사례를 보여줍니다',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=hqgUM33bXu8',
    channel: 'AI Singapore',
    addedAt: '2026-11-29',
  },
  {
    id: 'v161',
    title: 'Vivian Balakrishnan论AI学习与日常应用',
    titleEn: 'Vivian Balakrishnan on treating AI as a learning exercise for daily use',
    titleJa: 'Vivian BalakrishnanによるAI学習と日常応用',
    titleKo: 'Vivian Balakrishnan의 AI 학습과 일상 활용',
    speaker: 'Vivian Balakrishnan',
    speakerTitle: '新加坡外交部长',
    speakerTitleEn: 'Minister for Foreign Affairs, Singapore',
    speakerTitleJa: 'シンガポール外交部長',
    speakerTitleKo: '싱가포르 외교부 장관',
    speakerType: 'government',
    date: '2026-11-27',
    duration: '02:28',
    summary: '外交部长鼓励新加坡人实验和训练AI，使其在日常生活中有用。',
    summaryEn:
      'Foreign Minister Vivian Balakrishnan encourages Singaporeans to experiment with AI and train it for daily use.',
    summaryJa: '外務省（MFA）大臣がシンガポール人にAIの実験と訓練を奨励し、日常生活での活用を推進しています。',
    summaryKo:
      '외교부（MFA） 장관이 싱가포르 국민에게 AI를 실험하고 훈련하도록 권장하여 일상생활에서 활용할 수 있도록 합니다.',
    whyItMatters:
      '外交部长在 SPH Media 的 Asia Future Summit 2026 闭幕对话上亲自喊话全民实验 AI，推动新加坡的 AI 战略从顶层政策转向全民日常实践',
    whyItMattersEn:
      "At the Asia Future Summit 2026 closing dialogue hosted by SPH Media, the Ministry of Foreign Affairs(MFA) Minister personally calls on the entire population to experiment with AI, advancing Singapore's AI strategy from top-level policy to nationwide daily practice",
    whyItMattersJa:
      '外務大臣がSPH MediaのAsia Future Summit 2026の閉幕対話で、全国民によるAI実験の実施を直接呼びかけ、シンガポールのAI戦略をトップダウン政策から全民による日常実践へと転換することを推進しています。',
    whyItMattersKo:
      '외교부（MFA） 장관이 SPH Media의 Asia Future Summit 2026 폐막 대화에서 직접 국민 모두에게 AI 실험을 촉구하며, 싱가포르의 AI 전략을 최상층 정책에서 국민 일상 실천으로 전환하도록 추진합니다',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=H8Ht6Sy3cTw',
    channel: 'The Straits Times',
    addedAt: '2026-11-29',
  },
  {
    id: 'v162',
    title: '马来西亚经济部长谈新柔特区规划',
    titleEn: 'Malaysian Economic Minister on Johor-Singapore Economic Zone',
    titleJa: 'マレーシア経済大臣が新ジョーホール特別地区の計画について語る',
    titleKo: '말레이시아 경제부 장관, 조호르-싱가포르 특구 계획 논의',
    speaker: 'Akmal Nasir',
    speakerTitle: '马来西亚经济部长',
    speakerTitleEn: 'Malaysian Economy Minister',
    speakerTitleJa: 'マレーシア経済部長',
    speakerTitleKo: '말레이시아 경제부 장관',
    speakerType: 'government',
    date: '2026-11-27',
    duration: '12:21',
    summary: '马来西亚经济部长讨论新柔特区蓝图推迟至2027年初，并探讨跨边界连接及美国芯片限制的经济影响。',
    summaryEn:
      'The Malaysian Economy Minister discussed the Johor-Singapore Special Economic Zone blueprint deferral to early 2027, and addressed cross-border connectivity and the economic impact of US chip import restrictions.',
    summaryJa:
      'マレーシア経済部長が、ジョホール・シンガポール特別経済区の青写真の2027年初への延期について論議し、国境を越えた接続とアメリカのチップ制限の経済的影響について探討しました。',
    summaryKo:
      '말레이시아 경제부 장관이 조호르-싱가포르 특구 청사진 연기(2027년 초로)와 국경 간 연결성, 미국 반도체 제한의 경제적 영향을 논의합니다.',
    whyItMatters: '蓝图为纳入新加坡反馈推迟至 2027 年初，可见新柔特区走向仍由新加坡拍板，美国芯片限制也已绕不开',
    whyItMattersEn:
      "The blueprint incorporating Singapore feedback has been postponed to early 2027, indicating that the Singapore-Johor Special Economic Zone's direction is still decided by Singapore, and US chip restrictions cannot be avoided",
    whyItMattersJa:
      '青写真がシンガポールのフィードバック組み込みのため2027年初まで延期されたことから見て、シンガポール・ジョホール特別経済区の方向性がいまだシンガポール主導で決定され、米国のチップ制限も避けられないことが分かります。',
    whyItMattersKo:
      '청사진이 싱가포르 피드백을 반영하여 2027년 초로 연기되었으며, 싱가포르-조호르 특구의 방향이 여전히 싱가포르가 결정함을 보여줍니다. 미국 칩 제한도 이미 피할 수 없습니다',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=3ABjThGy2Pw',
    channel: 'The Straits Times',
    addedAt: '2026-11-29',
  },
  {
    id: 'v163',
    title: '从 AIAP 学员到海尼根 GenAI 负责人',
    titleEn: 'From AIAP Graduate to Leading GenAI at Heineken',
    titleJa: 'AIAP学員からハイネケン GenAI責任者へ',
    titleKo: 'AIAP 교육생에서 하이네켄 GenAI 책임자로',
    speaker: 'Nick Yeo',
    speakerTitle: '海尼根生成 AI 负责人',
    speakerTitleEn: 'Head of Generative AI, Heineken',
    speakerTitleJa: 'ハイネケン生成 AI責任者',
    speakerTitleKo: '하이네켄 생성 AI 책임자',
    speakerType: 'industry',
    date: '2026-11-27',
    duration: '01:21',
    summary: 'AIAP 第二期学员 Nick Yeo 分享其从环境研究到领导海尼根生成 AI 项目的职业历程。',
    summaryEn:
      'AIAP Batch 2 graduate Nick Yeo discusses his journey from environmental research to leading generative AI initiatives at Heineken.',
    summaryJa:
      'AIAP第2期学員のNick Yeoが、環境研究からハイネケン生成 AIプロジェクトの主導までの職業経歴をシェアしました。',
    summaryKo:
      'AIAP 2기 교육생 Nick Yeo는 환경 연구 분야에서 하이네켄 생성 AI 프로젝트를 이끌기까지의 경력을 공유합니다.',
    whyItMatters: 'AIAP 二期学员出任海尼根 GenAI 负责人，印证学徒制而非学历背景是新加坡 AI 人才供给的核心路径',
    whyItMattersEn:
      "An AIAP second-cohort trainee takes the role of Heineken GenAI lead, confirming that apprenticeship training, not academic credentials, is Singapore's core pathway for AI talent supply",
    whyItMattersJa:
      'AIAP第2期研修生がハイネケンのGenAI責任者に就任したことで、シンガポールのAI人材供給では、学位背景ではなく見習い制度こそが中核的な道筋であることが実証されています。',
    whyItMattersKo:
      'AIAP 2기 졸업생이 Heineken GenAI 담당자로 임명되며, 학력 배경이 아닌 도제 제도가 싱가포르 AI 인재 공급의 핵심 경로임을 입증합니다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=ARRxFCsDJdI',
    channel: 'AI Singapore',
    addedAt: '2026-11-29',
  },
  {
    id: 'v158',
    title: 'AI会让医生变懒吗?',
    titleEn: 'Will AI make doctors lazy?',
    titleJa: 'AIは医師を怠けさせるのでしょうか？',
    titleKo: 'AI가 의사를 게으르게 만들까요?',
    speaker: 'Tan Cher Heng',
    speakerTitle: '兼职副教授',
    speakerTitleEn: 'Adjunct Associate Professor',
    speakerTitleJa: '非常勤准教授',
    speakerTitleKo: '겸임 부교수',
    speakerType: 'academic',
    date: '2026-11-26',
    duration: '00:30',
    summary: '探讨医生过度依赖AI建议的风险，强调临床判断和对患者需求的理解对安全有效医疗的重要性。',
    summaryEn:
      'Explores risks of doctors relying too much on AI recommendations and why clinical judgment and understanding of patient needs remain crucial for safe and effective care.',
    summaryJa:
      '医師によるAI提案への過度な依存のリスクを検討し、臨床判断と患者ニーズの理解が安全で有効な医療に不可欠であることを強調します',
    summaryKo:
      '의사가 AI 권고에 과도하게 의존할 위험을 논의하고, 임상 판단 및 환자 필요에 대한 이해가 안전하고 효과적인 의료에 중요함을 강조합니다.',
    whyItMatters:
      'govsg 在 2026 年 11 月 26 日借 Tan Cher Heng 之口公开示警，显示官方开始为医疗 AI 应用划定人工判断的底线',
    whyItMattersEn:
      'GovSG issued a public warning via Tan Cher Heng on 26 November 2026, showing that the authorities are beginning to establish boundaries for human judgment in medical AI applications.',
    whyItMattersJa:
      'govsgは2026年11月26日、Tan Cher Hengを通して公開で警告し、当局が医療AI応用のための人工判断の底線を画定し始めたことを示しています',
    whyItMattersKo:
      'govsg는 2026년 11월 26일 Tan Cher Heng을 통해 공개적으로 경고했으며, 이는 관계자들이 의료 AI 응용에서 인간 판단의 기준선을 정하기 시작했음을 보여줍니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=omT1CnLAAiY',
    channel: 'govsg',
    addedAt: '2026-11-27',
  },
  {
    id: 'v159',
    title: 'AI贸易复苏带动亚洲股市上扬',
    titleEn: 'US Proposes New Tariffs, Asian Stocks Rise As AI Trade Rebounds',
    titleJa: 'AI貿易の復興がアジア株式市場上昇を牽引しています',
    titleKo: 'AI 무역 회복이 아시아 주식 시장을 끌어올립니다',
    speaker: 'Bloomberg Television',
    speakerTitle: '财经新闻主播',
    speakerTitleEn: 'Financial News Anchor',
    speakerTitleJa: '金融ニュースアンカー',
    speakerTitleKo: '금융 뉴스 앵커',
    speakerType: 'industry',
    date: '2026-11-26',
    duration: '1:36:49',
    summary: '美国提议新关税，亚洲股市因AI贸易复苏而上涨。彭博节目探讨纳斯达克期货与关税影响。',
    summaryEn:
      'US proposes new tariffs while Asian stocks rise as the AI trade sector rebounds. Bloomberg covers Nasdaq futures gains and upcoming tariff policy.',
    summaryJa:
      '米国は新しい関税を提案し、アジア株式市場はAI貿易の復興により上昇しています。ブルームバーグ番組はナスダック先物と関税の影響について検討しています。',
    summaryKo:
      '미국이 새로운 관세를 제안하고, 아시아 주식 시장은 AI 무역 회복으로 인해 상승합니다. Bloomberg 프로그램은 Nasdaq 선물과 관세 영향에 관해 논의합니다.',
    whyItMatters: '亚洲股市靠 AI 乐观情绪冲高，但美国关税终裁要到 2027 年 1 月才落地，政策风险未解',
    whyItMattersEn:
      'Asian stock markets surged on AI optimism, but US tariff final determinations will not take effect until January 2027, with policy risks remaining unresolved.',
    whyItMattersJa:
      'アジア株式市場はAI楽観的感情に乗って上昇しているが、米国関税の最終裁定は2027年1月まで実施されず、政策的リスクは未だ解決されていない',
    whyItMattersKo:
      '아시아 증시가 AI 낙관 심리로 급등했으나, 미국 관세 최종 판정이 2027년 1월로 미루어지면서 정책 위험이 남아 있습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=BUqb4zskT7c',
    channel: 'Bloomberg Television',
    addedAt: '2026-11-27',
  },
  {
    id: 'v153',
    title: '美国AI芯片出口管制 马来西亚促数据中心断绝往来',
    titleEn: 'US AI chip blacklist: Malaysia urges data centres to cut ties with 7 firms',
    titleJa: 'アメリカのAIチップ輸出管制、マレーシアがデータセンター企業との関係断絶を促す',
    titleKo: '미국 AI 칩 수출 규제, 말레이시아가 데이터 센터에 관계 단절 촉구',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-24',
    duration: '11:15',
    summary:
      '美国收紧AI芯片出口管制，促使马来西亚敦促数据中心与被美国列入实体清单的7家公司断绝关系，其中包括总部在新加坡的Megaspeed及其区域关联公司。',
    summaryEn:
      "America's AI chip export controls prompted Malaysia to urge data centre operators to cut ties with seven firms on a US Entity List, including Singapore-based Megaspeed and regional affiliates.",
    summaryJa:
      'アメリカがAIチップの輸出管制を厳しくしており、マレーシアはデータセンター事業者にアメリカのエンティティ・リストに登録された7社との関係を断つよう強く促しています。これにはシンガポール本社のMegaspeed及びその地域系列企業が含まれています。',
    summaryKo:
      '미국이 AI 칩 수출 규제를 강화하면서 말레이시아가 데이터 센터에 미국 실체 명단에 오른 7개 기업과의 관계 단절을 촉구하고 있으며, 여기에는 싱가포르에 본사를 둔 Megaspeed 및 그 지역 계열사가 포함됩니다.',
    whyItMatters:
      '新加坡背景的 Megaspeed 被列入美国实体清单后，断供执行权落在马来西亚手里而非新加坡自身，暴露新加坡中立枢纽定位的局限',
    whyItMattersEn:
      "After Singapore-backed Megaspeed was added to the US entity list, enforcement authority to impose supply cuts fell to Malaysia rather than Singapore itself, exposing the limitations of Singapore's positioning as a neutral hub.",
    whyItMattersJa:
      'シンガポール系のMegaspeedが米国エンティティ・リストに追加された後、供給遮断執行権はシンガポール自身ではなくマレーシアの手に落ち、シンガポールの中立ハブとしての位置付けの限界が露呈しました。',
    whyItMattersKo:
      '싱가포르 기반 Megaspeed가 미국 실체목록에 올라간 후, 공급 단절 집행 권한이 싱가포르 자신이 아닌 말레이시아에 귀속되어, 싱가포르의 중립적 허브 위상의 한계를 드러냈습니다',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=6L5yx14HDJg',
    channel: 'CNA',
    addedAt: '2026-11-25',
  },
  {
    id: 'v154',
    title: '新加坡将2026年GDP增长预测上调至6%，归功于AI需求强劲',
    titleEn: 'Singapore upgrades 2026 GDP growth forecast to 6%, citing strong AI demand',
    titleJa: 'シンガポールが2026年GDP成長予測を6%に上方修正、AI需要の強さが背景',
    titleKo: '싱가포르가 2026년 GDP 성장 예측을 6%로 상향 조정하였으며, 이는 강한 AI 수요에 기인합니다.',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-24',
    duration: '08:09',
    summary: '新加坡上调经济增长预测至6%，反映AI需求成为经济增长主要驱动力。',
    summaryEn:
      'Singapore raises its 2026 economic growth forecast to 6%, driven by strong artificial intelligence demand.',
    summaryJa:
      'シンガポールが経済成長予測を6%に上方修正しており、AI需要が経済成長の主要な推進力となっていることが反映されています。',
    summaryKo:
      '싱가포르가 경제 성장 예측을 6%로 상향 조정하였으며, 이는 AI 수요가 경제 성장의 주요 동력이 되고 있음을 반영합니다.',
    whyItMatters:
      '6% 的新增长预测主要归功于 AI 需求而非内需，说明新加坡经济正与全球 AI 资本周期深度绑定，顺周期红利伴随逆周期风险',
    whyItMattersEn:
      "The 6% growth forecast is primarily driven by AI demand rather than domestic demand, indicating that Singapore's economy is deeply tied to the global AI capital cycle, with pro-cyclical gains accompanied by counter-cyclical risks.",
    whyItMattersJa:
      '6%の新規成長予測は主にAI需要に起因しており、国内需要ではなく、シンガポール経済がグローバルなAI資本周期と深く連動していることを示しています。順周期による利益が逆周期のリスクを伴います。',
    whyItMattersKo:
      '6% 신규 성장 전망은 국내 수요가 아닌 AI 수요에 주로 기인하며, 싱가포르 경제가 글로벌 AI 자본 순환과 깊이 연결되어 있음을 보여줍니다. 경기 호황 편익에 경기 침체 위험이 따릅니다',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=mAQG1GXDeXc',
    channel: 'CNA',
    addedAt: '2026-11-25',
  },
  {
    id: 'v155',
    title: '新加坡应该建造更多数据中心吗?',
    titleEn: 'Should Singapore build more data centres?',
    titleJa: 'シンガポールはより多くのデータセンターを建設すべきでしょうか。',
    titleKo: '싱가포르는 더 많은 데이터 센터를 건설해야 합니까?',
    speaker: 'Rajesh Sreenivasan',
    speakerTitle: 'Rajah & Tann Asia 律师合伙人',
    speakerTitleEn: 'Partner, Rajah & Tann Asia',
    speakerTitleJa: 'ラジャー・アンド・タン・アジア法律事務所 弁護士パートナー',
    speakerTitleKo: 'Rajah & Tann Asia 변호사 파트너',
    speakerType: 'industry',
    date: '2026-11-24',
    duration: '01:02',
    summary: '探讨新加坡数据中心扩张对环境和资源的影响,以及运营商的可持续管理举措。',
    summaryEn:
      "Discusses how Singapore's data centre expansion balances environmental concerns and resource usage with operator sustainability initiatives.",
    summaryJa:
      'シンガポールのデータセンター拡張が環境と資源に及ぼす影響、及び事業者による持続可能な管理施策について検討します。',
    summaryKo: '싱가포르 데이터 센터 확장이 환경과 자원에 미치는 영향, 및 운영자의 지속 가능한 관리 조치를 논의합니다.',
    whyItMatters:
      '由律师而非监管机构出面安抚公众,说明数据中心扩张引发的电力、水资源与电费焦虑,正成为新加坡 AI 算力扩张的社会接受度瓶颈',
    whyItMattersEn:
      "Lawyers rather than regulators stepped forward to reassure the public, indicating that concerns over power, water and electricity costs triggered by data centre expansion are becoming a bottleneck for social acceptance of Singapore's AI computing expansion.",
    whyItMattersJa:
      '弁護士が（規制当局ではなく）国民をなだめるため前に出たという事実は、データセンター拡張によってもたらされた電力、水資源、および電気代に対する不安が、シンガポールのAI計算能力拡張における社会的受容性のボトルネックになりつつあることを示しています。',
    whyItMattersKo:
      '변호사가 규제 기관 대신 나서 대중을 진정시킨 것은, 데이터 센터 확장으로 인한 전력, 수자원, 전기요금 우려가 싱가포르 AI 연산력 확장의 사회적 수용도 병목이 되고 있음을 보여줍니다',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=TmuraWACneE',
    channel: 'The Straits Times',
    addedAt: '2026-11-25',
  },
  {
    id: 'v156',
    title: '黄循财谈新加坡在美中AI竞争中的地位',
    titleEn: "PM Wong on Singapore's role in US-China AI race",
    titleJa: 'ローレンス・ウォンがシンガポールの米中AI競争における立場について語る',
    titleKo: 'Lawrence Wong이 미중 AI 경쟁에서 싱가포르의 위상을 논의',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-11-24',
    duration: '02:16',
    summary: '总理黄循财表示新加坡不会成为企业规避美国出口管制的途径,并阐述新加坡在美中AI竞争中的立场。',
    summaryEn:
      "PM Lawrence Wong addresses Singapore's position in the US-China AI competition and states Singapore will not be used to circumvent US export controls.",
    summaryJa:
      '首相ローレンス・ウォンは、シンガポールが企業によるアメリカの輸出管制の回避手段にはならないと述べており、米中AI競争におけるシンガポールの立場を説明しています。',
    summaryKo:
      '총리 Lawrence Wong은 싱가포르가 기업의 미국 수출 규제 회피 경로가 되지 않을 것이라고 밝혔으며, 미중 AI 경쟁에서 싱가포르의 입장을 설명하였습니다.',
    whyItMatters: '黄循财 11 月 24 日亲自回应 Megaspeed 调查，划定新加坡等距外交的底线：配合美国出口管制没有商量余地',
    whyItMattersEn:
      "Lawrence Wong personally responded to the Megaspeed investigation on 24 November, drawing a line on Singapore's equidistant diplomacy: compliance with US export controls is non-negotiable.",
    whyItMattersJa:
      'ローレンス・ウォンが11月24日にMegaspeedの調査に自ら対応し、シンガポール等距離外交の底線を明確にした：米国の輸出規制への協力に交渉の余地はないということです。',
    whyItMattersKo:
      'Lawrence Wong은 11월 24일 Megaspeed 조사에 직접 대응하며 싱가포르 등거리 외교의 하한선을 그었습니다: 미국 수출 관제에 대한 협력은 협상의 여지가 없습니다',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=YsJ3McPT-rc',
    channel: 'The Straits Times',
    addedAt: '2026-11-25',
  },
  {
    id: 'v157',
    title: '新加坡为何对数据中心扩张持谨慎态度?',
    titleEn: 'Why was Singapore cautious about data centre expansion?',
    titleJa: 'シンガポールがデータセンター拡張に対して慎重な態度を持つのはなぜか。',
    titleKo: '싱가포르는 왜 데이터 센터 확장에 신중한 태도를 취하고 있습니까?',
    speaker: 'The Straits Times',
    speakerTitle: '海峡时报报道',
    speakerTitleEn: 'The Straits Times report',
    speakerTitleJa: 'ストレーツ・タイムズの報道',
    speakerTitleKo: '스트레이츠 타임즈 보도',
    speakerType: 'industry',
    date: '2026-11-24',
    duration: '38:43',
    summary: '分析新加坡对数据中心扩张的谨慎态度，及东南亚在AI基础设施与环保间的平衡。',
    summaryEn:
      "Examines Singapore's cautious approach to data centre expansion and the balance between AI infrastructure growth and environmental concerns in Southeast Asia.",
    summaryJa:
      'シンガポールのデータセンター拡張に対する慎重な態度を分析し、東南アジアにおけるAI基盤施設と環境保全のバランスについて検討します。',
    summaryKo:
      '싱가포르의 데이터 센터 확장에 대한 신중한 태도를 분석하고, 동남아가 AI 기반시설과 환경 보호 사이에서 추구하는 균형을 분석합니다.',
    whyItMatters: '海峡时报将新加坡的谨慎置于东南亚 AI 基建竞速背景中,释放出宁可牺牲数据中心规模也要守住环保底线的信号',
    whyItMattersEn:
      "The Straits Times places Singapore's caution in the context of Southeast Asia's AI infrastructure race, signalling a readiness to sacrifice data centre scale to maintain environmental standards.",
    whyItMattersJa:
      '『海峡時報』はシンガポールの謹慎さを東南アジアのAI基盤インフラ競争の背景に置き、データセンター規模を犠牲にしてでも環境保全底線を守るという信号を発信しています。',
    whyItMattersKo:
      '해협타임스는 싱가포르의 신중함을 동남아 AI 기반시설 경쟁이라는 배경 속에 놓으면서, 데이터 센터 규모를 희생하더라도 환경 보호 하한선을 지키겠다는 신호를 내보냈습니다',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=xd_P7j2ZEzs',
    channel: 'The Straits Times',
    addedAt: '2026-11-25',
  },
  {
    id: 'v152',
    title: '印度城市在数据中心扩建时向新加坡学习水安全',
    titleEn: 'Indian city seeks Singapore water security ideas amid data centre expansion',
    titleJa: 'インド都市はデータセンター拡張の際、シンガポールから水セキュリティを学んでいます。',
    titleKo: '인도 도시들이 데이터센터 확장 시 싱가포르로부터 물 안보를 배우고 있습니다',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-23',
    duration: '04:03',
    summary: '印度城市在扩建数据中心之际，向新加坡寻求水安全解决方案。',
    summaryEn: 'An Indian city seeks water security solutions from Singapore as it expands data centre infrastructure.',
    summaryJa: 'インド都市はデータセンター拡張の際、シンガポールから水セキュリティの解決策を求めています。',
    summaryKo: '인도 도시들이 데이터센터 확장 과정에서 싱가포르로부터 물 안보 해결방안을 모색하고 있습니다',
    whyItMatters: '水安全经验正成为新加坡对外输出的数据中心软实力，CNA 的报道印证了这一点',
    whyItMattersEn:
      "Water security expertise is becoming Singapore's internationally-exported data centre soft power, and CNA's reporting confirms this.",
    whyItMattersJa:
      '水安全経験がシンガポールの対外に輸出されるデータセンター・ソフトパワーとなりつつあり、CNA の報道がこの点を裏付けています。',
    whyItMattersKo:
      '물 안보 경험이 싱가포르의 대외 수출 데이터 중심 소프트 파워로 성장하고 있으며, CNA의 보도가 이를 입증합니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=6IEHQB8q7Ug',
    channel: 'CNA',
    addedAt: '2026-11-24',
  },
  {
    id: 'v150',
    title: '黄循财谈新中升级贸易协议',
    titleEn: 'PM Wong on Singapore-China upgraded free trade agreement',
    titleJa: 'ローレンス・ウォンがシンガポール・中国昇級貿易協定について語ります',
    titleKo: 'Lawrence Wong이 싱가포르-중국 업그레이드 무역협정을 논합니다',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-11-21',
    duration: '02:38',
    summary: '新加坡总理黄循财介绍新中升级贸易协议，涵盖数字经济和人工智能领域。',
    summaryEn:
      "Prime Minister Lawrence Wong discussed Singapore and China's upgraded free trade agreement covering digital economy and AI.",
    summaryJa:
      'シンガポール総理ローレンス・ウォンが、デジタル経済とAI分野を包括するシンガポール・中国昇級貿易協定を紹介します。',
    summaryKo:
      '싱가포르 총리 Lawrence Wong이 싱가포르-중국 업그레이드 무역협정을 소개합니다. 본 협정은 디지털 경제와 인공지능 분야를 포함합니다.',
    whyItMatters:
      '黄循财借 APEC 之行将 AI 与数字经济写入新中自贸协定升级条款，为新加坡在中美科技竞争中寻求对冲提供新先例',
    whyItMattersEn:
      'Lawrence Wong leveraged the APEC visit to write AI and the digital economy into Singapore-China FTA upgrade clauses, setting a new precedent for Singapore to seek hedging amid US-China technological competition',
    whyItMattersJa:
      'ローレンス・ウォンはAPEC訪問を機にAIとデジタル経済をシンガポール・中国自由貿易協定の格上げ条項に明記することで、米中科学技術競争のなかでシンガポールが模索するヘッジングに新たな先例を提供した。',
    whyItMattersKo:
      '로렌스 웡이 APEC 순방을 활용하여 AI와 디지털 경제를 싱가포르-중국 자유무역협정 업그레이드 조항에 포함시켜, 미국-중국 간 과학기술 경쟁에서 싱가포르의 헤징 추구에 새로운 선례를 제시했습니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=QOQc4Pw7qh0',
    channel: 'CNA',
    addedAt: '2026-11-22',
  },
  {
    id: 'v151',
    title: '新加坡助力中国数字经济',
    titleEn: "Singapore helps China's digital economy",
    titleJa: 'シンガポールが中国のデジタル経済を支援します',
    titleKo: '싱가포르, 중국 디지털 경제 지원',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-11-21',
    duration: '01:09',
    summary: '新加坡将升级与中国的自由贸易协议，涵盖数字经济和人工智能领域的快速发展。',
    summaryEn:
      'Singapore will upgrade its Free-Trade Agreement with China to address rapid changes in digital economy and artificial intelligence.',
    summaryJa: 'シンガポールが中国との自由貿易協定を昇級し、デジタル経済とAI分野の急速な発展を包括します。',
    summaryKo:
      '싱가포르는 중국과의 자유무역협정을 업그레이드할 예정입니다. 본 협정은 디지털 경제와 인공지능 분야의 빠른 발전을 포함합니다.',
    whyItMatters:
      'Lawrence Wong 在结束 APEC 峰会行程之际宣布升级对华自由贸易协议并纳入 AI 条款，标志着新加坡把 AI 治理写入正式条约而非仅停留在政策宣示',
    whyItMattersEn:
      "Upon concluding the APEC summit, Lawrence Wong announced an upgrade to the Singapore-China FTA to include AI provisions, marking Singapore's shift to write AI governance into formal treaties rather than merely policy pronouncements",
    whyItMattersJa:
      'ローレンス・ウォンはAPECサミット日程を終える際、シンガポール・中国自由貿易協定の格上げとAI条項の組み込みを発表し、これはシンガポールがAIガバナンスを政策表明に留めるのではなく正式な条約に明記することを示している。',
    whyItMattersKo:
      '로렌스 웡이 APEC 정상회의 순방을 마치며 중국과의 자유무역협정 업그레이드 및 AI 조항 포함을 발표했으며, 이는 싱가포르가 AI 거버넌스를 정책 선언에 그칠 것이 아니라 정식 조약에 포함시키는 것을 의미합니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=mGblPRlUDKE',
    channel: 'The Straits Times',
    addedAt: '2026-11-22',
  },
  {
    id: 'v147',
    title: 'MAS警告勿向AI代理提供账户登录信息',
    titleEn: 'MAS warns against giving AI agents login details of financial accounts',
    titleJa: 'MASはAIエージェントへのアカウントログイン情報の提供を警告している',
    titleKo: 'MAS가 AI 에이전트에 계정 로그인 정보 제공하지 말 것을 경고',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-19',
    duration: '02:01',
    summary: '新加坡金管局开发协议验证AI代理，警告用户勿共享账户登录凭证。',
    summaryEn:
      "Singapore's MAS develops a protocol to verify AI agents for financial transactions and warns against sharing account login credentials.",
    summaryJa:
      'シンガポールのMASはAIエージェント向けのプロトコル検証を開発し、ユーザーがアカウントログイン認証情報を共有しないよう警告している。',
    summaryKo:
      '싱가포르 금융관리청이 AI 에이전트 검증 프로토콜을 개발하여 사용자에게 계정 로그인 자격증명을 공유하지 말 것을 경고합니다.',
    whyItMatters: '协议未推出前用户已可能把登录凭证直接交给 AI 代理，MAS 此时定调意在抢先堵住这一授权漏洞',
    whyItMattersEn:
      "Before the protocol is released, users may already hand over login credentials directly to AI agents. MAS's current determination aims to preemptively block this authorization gap.",
    whyItMattersJa:
      '協議が推出される以前に、ユーザーがすでにログイン認証情報をAIエージェントに直接提供している可能性があり、MASは現在、この認可ギャップを先制的に塞ぐことを意図した方針を定めています。',
    whyItMattersKo:
      '협약 도입 전에 사용자가 이미 로그인 인증정보를 AI 대리인에게 직접 넘겨줄 수 있으므로, MAS는 이 권한 부여 허점을 미리 막으려는 의도로 현재 입장을 정하고 있습니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=JmM5lmbD5a0',
    channel: 'CNA',
    addedAt: '2026-11-20',
  },
  {
    id: 'v148',
    title: '新加坡基础设施防卫演习中的AI',
    titleEn: 'Singapore Tests AI in Critical Infrastructure Defence',
    titleJa: 'シンガポールのインフラ防衛演習におけるAI',
    titleKo: '싱가포르 기반시설 방어 훈련에서의 AI',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-19',
    duration: '03:43',
    summary:
      '新加坡网络防卫人员在关键基础设施防卫演习中测试AI代理，自主AI系统试用检测对电力、水和运输等关键服务的模拟攻击。',
    summaryEn:
      "Singapore's cyber defenders tested AI agents in a Critical Infrastructure Defence Exercise, with autonomous AI systems trialling detection of simulated attacks on essential services.",
    summaryJa:
      'シンガポールのサイバー防衛人員は、重要インフラ防衛演習でAIエージェントを試験し、自律型AIシステムが電力、水道、運輸などの重要サービスへのシミュレーション攻撃の検出を試行している。',
    summaryKo:
      '싱가포르 사이버 방어 담당자들이 주요 기반시설 방어 훈련에서 AI 에이전트를 시험하고 있으며, 자율 AI 시스템을 사용하여 전력, 수도, 운송 등 핵심 서비스에 대한 모의 공격을 탐지하는 시범을 실시합니다.',
    whyItMatters: '数百个 AI 代理数小时内即可接管网络，倒逼新加坡测试电力水务交通可否交由全自主 AI 无人防守',
    whyItMattersEn:
      'Hundreds of AI agents can take over networks within hours, forcing Singapore to test whether power, water and transportation can be handed over to fully autonomous AI with no human oversight.',
    whyItMattersJa:
      '数百のAIエージェントは数時間内にネットワークを引き継ぐことができ、シンガポール政府に対して、電力、水道、交通インフラを人間の監視なしで完全に自律したAIに委譲できるかをテストするよう強制しています。',
    whyItMattersKo:
      '수백 개의 AI 대리인이 수 시간 내에 네트워크를 장악할 수 있다는 점이 싱가포르를 전력, 상수도, 교통을 인간 방어 없이 완전 자율 AI가 운영할 수 있는지 테스트하도록 강요하고 있습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=fY8w8V9FIKg',
    channel: 'CNA',
    addedAt: '2026-11-20',
  },
  {
    id: 'v149',
    title: '主权AI：AI工程新前沿',
    titleEn: 'Sovereign AI: The New Frontier In AI Engineering',
    titleJa: '主権AI：AI工程の新フロンティア',
    titleKo: '주권 AI: AI 공학의 새로운 경계',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-11-19',
    duration: '01:11',
    summary: '新加坡需要建立主权AI能力，掌控基础设施，需要技术和具备适应、托管、部署AI的人才。',
    summaryEn:
      'Singapore must build sovereign AI capabilities to control and manage its own AI infrastructure. This requires both technological foundation and skilled talent to adapt, host and deploy AI models.',
    summaryJa:
      'シンガポールは主権AI能力を確立し、インフラを掌握する必要があり、AIの適応、ホスティング、展開能力を持つ技術と人材が必要である。',
    summaryKo:
      '싱가포르는 기반시설을 통제하기 위해 주권 AI 능력을 구축해야 하며, 이를 위해서는 기술과 AI를 적응, 호스팅, 배포할 수 있는 인재가 필요합니다.',
    whyItMatters:
      'AI Singapore 把人才列为主权 AI 的决定因素而非基础设施本身，释放出新加坡 AI 战略正从囤算力转向造人才的信号',
    whyItMattersEn:
      "AI Singapore lists talent as the determining factor of sovereign AI rather than infrastructure itself, signaling that Singapore's AI strategy is shifting from hoarding computing power to developing talent.",
    whyItMattersJa:
      'AI Singaporeは主権AIの決定的要因として人材をインフラストラクチャー自体ではなく列挙することで、シンガポール国家のAI戦略がコンピューティングパワーの蓄積から人材育成へのシフトを示すシグナルを放出しています。',
    whyItMattersKo:
      'AI Singapore가 주권 AI의 결정적 요소로 기반시설이 아닌 인재를 지정함으로써, 싱가포르 AI 전략이 연산 능력 축적에서 인재 양성으로 전환하고 있다는 신호를 풀어내고 있습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=124wqBa188o',
    channel: 'AI Singapore',
    addedAt: '2026-11-20',
  },
  {
    id: 'v145',
    title: '新加坡开发跨银行AI反诈系统',
    titleEn: 'Singapore develops industry-wide AI system to detect bank scams',
    titleJa: 'シンガポールが銀行間AI詐欺防止システムを開発しています',
    titleKo: '싱가포르, 은행간 AI 사기 방지 시스템 개발',
    speaker: 'Nadirah Zaidi',
    speakerTitle: '新闻记者',
    speakerTitleEn: 'Reporter',
    speakerTitleJa: 'ニュース記者',
    speakerTitleKo: '언론 기자',
    speakerType: 'industry',
    date: '2026-11-18',
    duration: '02:25',
    summary: '新加坡计划建立跨银行AI系统检测诈骗。金管局明年初将启动研究，制定系统蓝图。',
    summaryEn:
      'Singapore is developing an industry-wide AI system to detect scams across different banks. The Monetary Authority of Singapore will begin a study early next year to develop the blueprint.',
    summaryJa:
      'シンガポールは銀行間AI詐欺検出システムの構築を計画しています。MASは来年初に研究を開始し、システムの青写真を策定します。',
    summaryKo:
      '싱가포르는 은행간 AI 시스템을 구축하여 사기를 탐지할 계획입니다. MAS는 내년 초에 연구를 시작하여 시스템 청사진을 수립할 것입니다.',
    whyItMatters: '反诈系统仍处金管局明年初启动的研究阶段跨行数据共享能否真正落地才是关键悬念',
    whyItMattersEn:
      'The anti-fraud system remains in the research phase that the Monetary Authority of Singapore will launch in early next year; whether cross-bank data sharing can truly be implemented is the key uncertainty.',
    whyItMattersJa:
      '反詐システムは来年初にMASが開始する研究段階にとどまっており、銀行間データ共有が真に実現できるかどうかが重要な課題です。',
    whyItMattersKo:
      '사기 방지 시스템은 여전히 MAS가 내년 초에 시작할 연구 단계에 있으며, 업계 간 데이터 공유가 실제로 구현될 수 있을지 여부가 핵심 의문점입니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=eqNYAmz1Og0',
    channel: 'CNA',
    addedAt: '2026-11-19',
  },
  {
    id: 'v146',
    title: '新加坡协助检查高端芯片数据中心部署',
    titleEn: 'Singapore to facilitate US chip deployment checks in data centres',
    titleJa: 'シンガポールがデータセンターのハイエンドチップ配備の検査を支援しています',
    titleKo: '싱가포르, 고급 칩 데이터센터 배포 검사 협력',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-11-18',
    duration: '04:37',
    summary: '新加坡准备协助美国检查数据中心高端芯片部署。新加坡将平衡中美关系，推进联合人工智能项目。',
    summaryEn:
      'Singapore will facilitate US checks on chip deployment in data centres. As ASEAN chair, Singapore seeks to balance US-China ties while advancing joint AI initiatives.',
    summaryJa:
      'シンガポールはアメリカのデータセンターハイエンドチップ配備の検査を支援する準備をしています。シンガポールは中米関係のバランスを取り、共同AI事業を推し進めます。',
    summaryKo:
      '싱가포르는 미국의 데이터센터 고급 칩 배포 검사에 협력할 준비를 하고 있습니다. 싱가포르는 중미 관계의 균형을 유지하고 공동 인공지능 프로젝트를 추진할 것입니다.',
    whyItMatters:
      '新加坡首次同意配合美国核查芯片流向，恰逢以东盟轮值主席身份筹备东盟与美国关系 50 周年，令其中美平衡策略首次带上履约成本',
    whyItMattersEn:
      "Singapore agrees for the first time to cooperate with the United States in verifying semiconductor flows, coinciding with its preparation for the 50th anniversary of ASEAN-US relations in its capacity as ASEAN's rotating chair—bringing compliance costs to its China-US balancing strategy for the first time.",
    whyItMattersJa:
      'シンガポールが初めて米国と協力して半導体チップの流向を検証することに同意しました。これはASEAN輪番議長の立場でASEAN・米国関係50周年の準備に当たる時期と重なり、同国の中米バランス戦略が初めて履約成本を負担することになりました。',
    whyItMattersKo:
      '싱가포르가 처음으로 미국의 반도체 흐름 검증에 협력하기로 동의했는데, 이는 ASEAN 순회 의장으로서 ASEAN-미국 관계 50주년을 준비하고 있던 시기와 정확히 맞아떨어졌으며, 싱가포르의 미중 균형 전략이 처음으로 약정 이행의 대가를 치르게 했다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=MMNezcRGelI',
    channel: 'CNA',
    addedAt: '2026-11-19',
  },
  {
    id: 'v143',
    title: '新加坡保护AI基础设施访问权',
    titleEn: 'Singapore Safeguards Critical AI Infrastructure Access',
    titleJa: 'シンガポール、AI基盤インフラへのアクセス権を保護',
    titleKo: '싱가포르, AI 기반 시설 접근권 보호',
    speaker: 'Josephine Teo',
    speakerTitle: '通讯及新闻部长',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerTitleJa: '通信情報省（MCI）大臣',
    speakerTitleKo: '통신정보부(MCI) 장관',
    speakerType: 'government',
    date: '2026-11-17',
    duration: '03:52',
    summary:
      '新加坡将确保合法企业继续获得关键AI基础设施的可信访问权。数字发展和信息部长Josephine Teo在硅谷表示，新加坡正与美国同行接触。',
    summaryEn:
      'Singapore will ensure legitimate businesses continue to have trusted access to critical AI infrastructure. Digital Development and Information Minister Josephine Teo made this commitment during a panel discussion in Silicon Valley.',
    summaryJa:
      'シンガポールは、合法的な企業が重要なAI基盤インフラへの信頼できるアクセス権を継続して取得できることを確保します。デジタル開発・情報大臣ジョセファイン・テオ氏がシリコンバレーで、シンガポールがアメリカの同僚と接触していると述べました。',
    summaryKo:
      '싱가포르는 합법 기업이 핵심 AI 기반 시설에 신뢰할 수 있는 접근권을 계속 확보할 수 있도록 보장할 것입니다. 디지털 발전 및 정보 장관 Josephine Teo는 실리콘밸리에서 싱가포르가 미국 동료들과 접촉하고 있다고 말했습니다.',
    whyItMatters:
      '美国新规将新加坡列入芯片出口管制范围，促使数字发展和信息部长 Josephine Teo 赴硅谷斡旋，暴露新加坡 AI 枢纽地位系于美方信任而非自主供应链',
    whyItMattersEn:
      "New US regulations list Singapore in semiconductor export controls, prompting Digital Development and Information Minister Josephine Teo to mediate in Silicon Valley, revealing that Singapore's AI hub status depends on US confidence rather than an independent supply chain.",
    whyItMattersJa:
      '米国の新規則がシンガポールをチップ輸出管制の範囲に含め、デジタル開発・情報部長ジョセフィン・テオのシリコンバレーでの調整活動を促し、シンガポールのAIハブとしての地位が米国の信頼に左右されており、自主的な供給チェーンに基づくものではないことを暴露している。',
    whyItMattersKo:
      '미국의 새로운 규정이 싱가포르를 반도체 수출 통제 범위에 포함시켰으며, 이로 인해 디지털 개발 및 정보부 장관 Josephine Teo가 실리콘밸리로 중재를 위해 나아가게 되었습니다. 이는 싱가포르의 AI 허브 지위가 자체적인 공급망이 아닌 미국의 신뢰에 의존하고 있다는 점을 드러냈습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=2zMGateRk0Q',
    channel: 'CNA',
    addedAt: '2026-11-18',
  },
  {
    id: 'v144',
    title: '美国AI芯片管制提高新加坡、马来西亚企业合规成本',
    titleEn: 'US AI chip restrictions raise compliance costs for Singapore and Malaysia',
    titleJa: '米国のAIチップ規制により、シンガポール・マレーシア企業のコンプライアンスコストが増加',
    titleKo: '미국 AI 칩 규제, 싱가포르·말레이시아 기업 규정 준수 비용 상승',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-17',
    duration: '09:19',
    summary: '美国AI芯片出口管制导致新加坡和马来西亚企业合规成本上升。',
    summaryEn: 'US AI chip export restrictions increase compliance costs for companies in Singapore and Malaysia.',
    summaryJa: '米国のAIチップ輸出規制により、シンガポールとマレーシアの企業のコンプライアンスコストが上昇しています。',
    summaryKo: '미국의 AI 칩 수출 규제로 싱가포르와 말레이시아 기업의 규정 준수 비용이 상승했습니다.',
    whyItMatters: '据 CNA 报道，新马企业为美国芯片管制买单，反映两国在全球 AI 供应链规则制定中仍处被动，缺乏议价空间',
    whyItMattersEn:
      'According to CNA reporting, Singapore-Malaysia enterprises bear the cost of US semiconductor controls, revealing that the two countries remain passive in global AI supply chain rule-making and lack bargaining power.',
    whyItMattersJa:
      'CNAの報道によれば、シンガポール・マレーシア企業が米国のチップ管制の代償を負担させられており、これは両国が世界規模のAI供給チェーン規則の制定においていまだに受動的立場にあり、交渉の余地が限定的であることを反映している。',
    whyItMattersKo:
      'CNA 보도에 따르면, 싱가포르와 말레이시아 기업들이 미국의 반도체 통제의 대가를 치르고 있으며, 이는 두 나라가 글로벌 AI 공급망 규칙 제정에서 여전히 수동적인 위치에 있고 협상력이 부족하다는 점을 반영합니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=Vy4nzEcMN1s',
    channel: 'CNA',
    addedAt: '2026-11-18',
  },
  {
    id: 'v142',
    title: 'AI可为东盟与中国创造机遇',
    titleEn: 'AI can unlock opportunities for ASEAN and China: Singapore PM Lawrence Wong',
    titleJa: 'AIはアセアンと中国に機会をもたらす',
    titleKo: 'AI는 ASEAN과 중국을 위한 기회를 창출할 수 있습니다',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-11-16',
    duration: '01:47',
    summary: '新加坡总理呼吁东盟与中国加强AI合作，争取联合国支持负责任地采用技术。中国提议2027年为东盟-中国AI合作年。',
    summaryEn:
      'Singapore PM Lawrence Wong calls for closer AI cooperation between ASEAN and China with UN support for responsible technology adoption. China proposes 2027 as the Year of ASEAN-China AI Cooperation.',
    summaryJa:
      'シンガポール首相は、アセアンと中国がAI協力を強化し、責任ある形での技術導入に向けて国連の支援を求めるよう呼びかけています。中国は2027年をアセアン・中国AI協力年にすることを提案しています。',
    summaryKo:
      '싱가포르 총리는 ASEAN과 중국이 AI 협력을 강화하고 기술의 책임감 있는 채택을 위해 유엔의 지지를 획득할 것을 촉구했습니다. 중국은 2027년을 ASEAN-중국 AI 협력년으로 제안했습니다.',
    whyItMatters:
      '黄循财为中国 2027 东盟 AI 合作年提案加上联合国背书，把双边合作框架拉向多边规则，为新加坡保留平衡筹码',
    whyItMattersEn:
      "Lawrence Wong adds UN backing to China's 2027 ASEAN AI cooperation year proposal, shifting bilateral cooperation frameworks toward multilateral rules while preserving Singapore's balanced leverage",
    whyItMattersJa:
      'ローレンス・ウォンが2027年の中国ASEAN AI協力年提案に国連の背書を加えることで、二国間協力枠組みを多国間ルールへと牽引しながら、シンガポールのための均衡がとれたカードを確保する',
    whyItMattersKo:
      'Lawrence Wong은 중국의 2027년 ASEAN AI 협력 연도 제안에 UN의 지지를 더하고, 양자 협력 체계를 다자 규칙으로 끌어당기고, 싱가포르를 위해 균형 있는 협상 카드를 보존합니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=UbGwfpT1slQ',
    channel: 'CNA',
    addedAt: '2026-11-17',
  },
  {
    id: 'v140',
    title: '专家警告人形机器人的新风险',
    titleEn: 'Experts warn of new risks as humanoid robots enter personal spaces',
    titleJa: '専門家がヒューマノイドロボットの新たなリスクを警告',
    titleKo: '전문가들이 인형 로봇의 새로운 위험을 경고합니다',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-13',
    duration: '02:28',
    summary: '人形机器人在教育和护理领域构成虚假信息和隐私风险,尤其对儿童和老年人。新加坡正开发培训项目应对治理挑战。',
    summaryEn:
      'Humanoid robots in education and eldercare pose misinformation and privacy risks, particularly for children and seniors. Training programmes are being developed to address governance concerns.',
    summaryJa:
      'ヒューマノイドロボットは教育・介護分野で虚偽情報とプライバシーリスクをもたらすもので、特に児童と高齢者に対するリスクが懸念されています。シンガポールはこのガバナンスの課題に対応するための訓練プログラムを開発しています。',
    summaryKo:
      '휴머노이드 로봇은 교육 및 돌봄 분야에서 거짓정보 및 개인정보 보호 위험을 초래하며, 특히 어린이와 고령자에게 그렇습니다. 싱가포르는 거버넌스 도전에 대처하기 위한 훈련 프로그램을 개발하고 있습니다.',
    whyItMatters:
      'SIT 与 Straits Interactive 联合推出培训,显示新加坡应对人形机器人治理仍靠行业教育先行,硬性监管尚未跟上',
    whyItMattersEn:
      "SIT and Straits Interactive jointly launch training, showing that Singapore's response to humanoid robot governance still relies on industry education to take the lead, with regulatory enforcement not yet catching up.",
    whyItMattersJa:
      'SIT とストレイツ・インタラクティブが共同で立ち上げた研修は、シンガポール政府が人型ロボットのガバナンスへの対応において、依然として業界教育を優先させており、厳格な規制がまだ追いついていないことを示しています。',
    whyItMattersKo:
      'SIT와 Straits Interactive가 공동으로 훈련 프로그램을 출시한 것은 싱가포르가 휴머노이드 로봇 규제에 대응할 때 여전히 산업 교육이 선행하고 강제적 규제는 아직 이를 따라잡지 못하고 있음을 보여줍니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=qsdIu_TijLc',
    channel: 'CNA',
    addedAt: '2026-11-14',
  },
  {
    id: 'v141',
    title: 'Jasmin Lau 谈 AI 与新加坡就业',
    titleEn: "Jasmin Lau on how AI is affecting Singapore's workforce",
    titleJa: 'ジャスミン・ラオがAIとシンガポール雇用について語る',
    titleKo: '자스민 라우가 인공지능과 싱가포르 고용에 관해 논의합니다',
    speaker: 'Jasmin Lau',
    speakerTitle: '数码发展及新闻部、教育部国务部长',
    speakerTitleEn: 'Minister of State for Digital Development and Information & Education, Singapore',
    speakerTitleJa: 'デジタル発展・情報省（MDDI）、教育省（MOE）国務大臣',
    speakerTitleKo: '디지털개발정보부（MDDI） 및 교육부（MOE） 국무 부장관',
    speakerType: 'government',
    date: '2026-11-13',
    duration: '01:44',
    summary: '新加坡人力部代理部长讨论 AI 对劳动力的影响。',
    summaryEn:
      "Singapore's Acting Minister for Manpower discusses AI's impact on the country's workforce and worker implications.",
    summaryJa: 'シンガポール人材省（MOM）の代行部長がAIの労働力への影響について議論する。',
    summaryKo: '싱가포르 인력부（MOM） 대행 부장관이 인공지능의 노동력에 미치는 영향을 논의합니다.',
    whyItMatters:
      'Jasmin Lau 身兼人力部代理部长与数码发展及新闻部要职，她的每日纠结暴露新加坡 AI 推广与保工人之间尚无解的政策张力',
    whyItMattersEn:
      'Jasmin Lau serves concurrently as acting Minister of Manpower (MOM) and in a senior role at Ministry of Digital Development and Information (MDDI); her daily struggles expose the unresolved policy tension in Singapore between AI promotion and worker protection.',
    whyItMattersJa:
      'ジャスミン・ラウは人材省（MOM）の代理大臣を務める傍ら、デジタル発展・情報省（MDDI）の要職を兼務しています。彼女の日々の葛藤は、シンガポール政府によるAI推進と労働者保護の間に依然として解決されていない政策上の緊張関係を露呈しています。',
    whyItMattersKo:
      'Jasmin Lau가 인력부（MOM） 대리 장관과 디지털개발정보부（MDDI）의 중요 직책을 겸하고 있는데, 그녀의 일상의 고뇌는 싱가포르의 AI 추진과 근로자 보호 사이의 여전히 풀리지 않은 정책 긴장을 드러냅니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=0fVKFDszKfQ',
    channel: 'The Straits Times',
    addedAt: '2026-11-14',
  },
  {
    id: 'v139',
    title: 'AIAP 如何为 FDE 工作做准备',
    titleEn: 'How AIAP Prepared Us for FDE Work',
    titleJa: 'AIアプレンティスシップ・プログラム（AIAP）がFDE職務にいかに備えるのか',
    titleKo: 'AIAP가 FDE 업무를 위해 어떻게 준비하는가',
    speaker: 'Haoming and Xiao Jun',
    speakerTitle: 'AMD 前沿部署工程师',
    speakerTitleEn: 'Forward Deployed Engineer, AMD',
    speakerTitleJa: 'AMDのフロントラインデプロイメントエンジニア',
    speakerTitleKo: 'AMD 첨단 배포 엔지니어',
    speakerType: 'industry',
    date: '2026-11-12',
    duration: '01:03',
    summary: '两位 AMD 工程师分享 AI 学徒计划如何为其前沿部署工程师角色做准备。',
    summaryEn:
      'AMD engineers discuss how the AI Apprenticeship Programme prepared them for Forward Deployed Engineer roles.',
    summaryJa:
      '2人のAMDエンジニアが、AIアプレンティスシップ・プログラム（AIAP）がいかにして彼らのフロントラインデプロイメントエンジニア職への準備を支援するかについて述べます。',
    summaryKo:
      '두 명의 AMD 엔지니어가 AI 견습 프로그램이 자신들의 첨단 배포 엔지니어 역할을 위해 어떻게 준비시켰는지를 나눕니다.',
    whyItMatters: 'AIAP 校友进入 AMD 担任 FDE，证明新加坡的 AI 技能培训已能对接尚未定型的新兴岗位需求',
    whyItMattersEn:
      "AIAP alumni joining AMD as FDE proves Singapore's AI skills training can now align with emerging job demands that are still being defined.",
    whyItMattersJa:
      'AIAP 校友が AMD で FDE として従事することは、シンガポール の AI 技能訓練が、未だ定型化していない新興職種の需要に対応できることを証明しています。',
    whyItMattersKo:
      'AIAP 동문이 AMD에 FDE로 입사한 것은 싱가포르의 AI 기술 훈련이 아직 정형화되지 않은 신흥 직책 수요에 대응할 수 있음을 입증합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=Vp82SVbgV6A',
    channel: 'AI Singapore',
    addedAt: '2026-11-13',
  },
  {
    id: 'v138',
    title: '三次尝试进入AIAP',
    titleEn: 'It Took Three Tries to Get Into AIAP',
    titleJa: 'AIAPへの3度のチャレンジ',
    titleKo: 'AIAP에 진입하기 위한 세 번의 시도',
    speaker: 'Guan Ling',
    speakerTitle: 'AIAP第17期学员及导师',
    speakerTitleEn: 'AIAP Batch 17 participant and mentor',
    speakerTitleJa: 'AIAP第17期の学員及びメンター',
    speakerTitleKo: 'AIAP 제17기 참여자 및 멘토',
    speakerType: 'academic',
    date: '2026-11-10',
    duration: '00:52',
    summary: 'Guan Ling 三次尝试后进入 AIAP 第 17 期，现在担任导师。',
    summaryEn: 'Guan Ling entered AIAP Batch 17 after three attempts and now works as a mentor.',
    summaryJa: 'Guan Lingは3回の挑戦を経てAIAP第17期に参加し、現在はメンターを務めています。',
    summaryKo: 'Guan Ling은 세 차례 도전 끝에 AIAP 17기에 참여했으며 현재 멘토로 일합니다.',
    whyItMatters: '学员介绍三次申请 AIAP 的经历，以及后来担任导师的工作。',
    whyItMattersEn: 'A participant describes three AIAP applications and later work as a mentor.',
    whyItMattersJa: '参加者がAIAPに3回応募した経験と、その後のメンターとしての仕事を紹介します。',
    whyItMattersKo: '참여자가 세 차례 AIAP 지원 경험과 이후 멘토로 일한 과정을 소개합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=wdYwDLoqpzA',
    channel: 'AI Singapore',
    addedAt: '2026-11-11',
  },
  {
    id: 'v137',
    title: '新加坡股市因AI估值和美国监管收紧而下跌',
    titleEn: 'Singapore stocks fall on AI valuation and US regulation concerns',
    titleJa: 'シンガポール株式市場がAI評価と米国の規制強化により下落しました。',
    titleKo: '싱가포르 주식 시장이 AI 밸류에이션과 미국 규제 강화로 인해 하락했습니다.',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-06',
    duration: '02:45',
    summary: '新加坡股市因AI估值过高和美国科技监管收紧而下跌。',
    summaryEn:
      'Singapore stock market declines amid concerns about AI company valuations and tightening US technology regulation.',
    summaryJa: 'シンガポール株式市場がAI銘柄の過度な評価と米国の科学技術規制強化により下落しました。',
    summaryKo: '싱가포르 주식 시장이 과도한 AI 밸류에이션과 미국의 기술 규제 강화로 인해 하락했습니다.',
    whyItMatters: '报道将新加坡股市下跌与 AI 估值和美国监管担忧联系起来。',
    whyItMattersEn: 'The report links the Singapore market decline to concerns about AI valuations and US regulation.',
    whyItMattersJa: 'シンガポール株の下落とAI評価額や米国規制への懸念を関連付けた報道です。',
    whyItMattersKo: '싱가포르 증시 하락을 AI 가치 평가 및 미국 규제 우려와 연결한 보도입니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=ILuEe2AlucA',
    channel: 'CNA',
    addedAt: '2026-11-07',
  },
  {
    id: 'v134',
    title: 'AI时代：年轻新加坡人为何应学习人文学科',
    titleEn: 'Age of AI: why young Singaporeans should study humanities',
    titleJa: 'AI時代：若いシンガポール人はなぜ人文学科を学ぶべきなのか',
    titleKo: 'AI 시대: 젊은 싱가포르인이 인문학을 배워야 하는 이유',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-05',
    duration: '19:47',
    summary: 'AI时代中人文科学教育对年轻新加坡人的重要性分析。',
    summaryEn: 'Analysis of why humanities education matters for young Singaporeans in the age of AI.',
    summaryJa: 'AI時代における若いシンガポール人にとって人文科学教育の重要性の分析。',
    summaryKo: 'AI 시대의 인문학 교육이 젊은 싱가포르인에게 가지는 중요성 분석',
    whyItMatters: '嘉宾建议学生学习人文学科，以理解 AI 应用中的价值判断。',
    whyItMattersEn: 'Guests recommend humanities education to help students assess values in AI applications.',
    whyItMattersJa: '出演者はAI活用における価値判断を学ぶため、人文科学の学習を勧めています。',
    whyItMattersKo: '출연자들은 AI 활용의 가치 판단을 배우기 위해 인문학 교육을 권합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=mbFpeLSat6U',
    channel: 'CNA',
    addedAt: '2026-11-06',
  },
  {
    id: 'v135',
    title: '新加坡数据中心对居民的影响',
    titleEn: 'Do data centres affect Singaporeans?',
    titleJa: 'シンガポールのデータセンターが居住者に与える影響',
    titleKo: '싱가포르 데이터 센터가 주민에 미치는 영향',
    speaker: 'The Straits Times',
    speakerTitle: '海峡时报报道',
    speakerTitleEn: 'The Straits Times report',
    speakerTitleJa: 'ストレーツ・タイムズの報道',
    speakerTitleKo: '스트레이츠 타임즈 보도',
    speakerType: 'industry',
    date: '2026-11-05',
    duration: '02:55',
    summary: '新加坡数据中心约占全国用电量的 10%。报道说明本地的环境管理，并区分海外污染案例。',
    summaryEn:
      'Data centres use about 10% of Singapore electricity. The report explains local environmental controls and distinguishes overseas pollution cases.',
    summaryJa:
      'データセンターはシンガポールの電力の約10%を使用します。報道は国内の環境管理と海外の汚染事例を区別します。',
    summaryKo: '데이터센터는 싱가포르 전력의 약 10%를 사용합니다. 보도는 현지 환경 관리와 해외 오염 사례를 구분합니다.',
    whyItMatters: '报道比较海外环境问题与新加坡的选址、噪音和用水管理。',
    whyItMattersEn:
      'The report compares overseas environmental problems with Singapore rules for location, noise, and water use.',
    whyItMattersJa: '海外の環境問題とシンガポールの立地、騒音、水利用の管理を比較します。',
    whyItMattersKo: '해외 환경 문제와 싱가포르의 입지, 소음, 물 사용 관리를 비교합니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=3jePyh6Vcjg',
    channel: 'The Straits Times',
    addedAt: '2026-11-06',
  },
  {
    id: 'v136',
    title: 'AIAP Foundation 如何帮助学员准备 AIAP',
    titleEn: 'How AIAP Foundation Prepared Me For AIAP',
    titleJa: 'AIAP FoundationでAIAPに備える',
    titleKo: 'AIAP Foundation으로 AIAP 준비하기',
    speaker: 'David',
    speakerTitle: 'AIAP Foundation 学员',
    speakerTitleEn: 'AIAP Foundation learner',
    speakerTitleJa: 'AIAP Foundation受講者',
    speakerTitleKo: 'AIAP Foundation 수강생',
    speakerType: 'academic',
    date: '2026-11-04',
    duration: '00:54',
    summary: 'David 通过 AIAP Foundation 学习 AI 和机器学习基础，为技术评估做准备。',
    summaryEn:
      'David shares how AIAP Foundation helped him build strong technical foundations in AI and Machine Learning to prepare for the AI Apprenticeship Programme.',
    summaryJa:
      'ダビッドはAIAPを通じて学習し、AIと機械学習の基礎を構築し、アプレンティスシップ・プログラムに参加するための準備をしています。',
    summaryKo:
      'David는 AIAP Foundation을 통해 인공지능과 기계 학습의 기초를 다졌으며, 견습 프로그램에 참가하기 위한 준비를 완료했습니다.',
    whyItMatters: '学员介绍基础课程如何帮助他准备 AIAP 技术评估。',
    whyItMattersEn:
      'A learner describes how the foundation course helped him prepare for the AIAP technical assessment.',
    whyItMattersJa: '受講者が基礎コースでAIAPの技術評価に備えた経験を紹介します。',
    whyItMattersKo: '수강생이 기초 과정으로 AIAP 기술 평가를 준비한 경험을 소개합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=ajOhuVDZ0g8',
    channel: 'AI Singapore',
    addedAt: '2026-11-06',
  },
  {
    id: 'v129',
    title: 'AIAP 学徒评价：导师来猜测',
    titleEn: 'Mentors Guess: AIAP Apprentice Ratings',
    titleJa: 'AIAP見習い評価：メンターの推測',
    titleKo: 'AIAP 견습생 평가: 멘토의 추측',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-10-29',
    duration: '01:31',
    summary: 'AIAP 导师猜测学徒对项目各模块的评价。视频展示导师的预测是否与学徒实际反馈相符。',
    summaryEn:
      "AIAP mentors attempt to guess how their apprentices rated the programme across different modules and challenges. The video reveals whether their predictions match the apprentices' actual feedback.",
    summaryJa:
      'AIAPのメンターは、見習いがプロジェクトの各モジュールについての評価を推測します。ビデオはメンターの予測が見習いの実際のフィードバックと一致しているかを示します。',
    summaryKo:
      'AIAP 멘토들은 견습생들의 프로젝트 각 모듈에 대한 평가를 추측합니다. 비디오는 멘토의 예측이 견습생의 실제 피드백과 일치하는지를 보여줍니다.',
    whyItMatters: '导师讨论 AIAP 的项目难度、文献研究和行业要求。',
    whyItMattersEn: 'Mentors discuss AIAP project difficulty, research, and industry requirements.',
    whyItMattersJa: 'メンターがAIAPの課題の難しさ、文献調査、産業界の要件を説明します。',
    whyItMattersKo: '멘토들이 AIAP 과제의 난이도, 문헌 조사, 산업계 요구 사항을 설명합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=BJyJvOYUkHc',
    channel: 'AI Singapore',
    addedAt: '2026-11-02',
  },
  {
    id: 'v128',
    title: '恶意 AI 智能体能否绕过新加坡的安全防护',
    titleEn: "Could rogue AI agents evade Singapore's safety guardrails?",
    titleJa: '悪意のあるAIエージェントはシンガポールのセキュリティ防護を回避できるのか',
    titleKo: '악의적 AI 에이전트가 싱가포르의 보안 방어를 우회할 수 있는가',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-10-29',
    duration: '32:47',
    summary: '探讨恶意 AI 智能体是否能够绕过新加坡的安全防护。',
    summaryEn: "Explores whether rogue AI agents could evade Singapore's AI safety guardrails.",
    summaryJa: '悪意のあるAIエージェントがシンガポールのセキュリティ防護を回避できるかどうかについて検討します。',
    summaryKo: '악의적 AI 에이전트가 싱가포르의 보안 방어를 우회할 수 있는지를 논의합니다.',
    whyItMatters: '讨论 AI 智能体的隐私、自主操作和群体风险。',
    whyItMattersEn: 'The discussion covers privacy, autonomous actions, and risks from groups of AI agents.',
    whyItMattersJa: 'AIエージェントのプライバシー、自律的な行動、集団によるリスクを議論します。',
    whyItMattersKo: 'AI 에이전트의 개인정보, 자율 행동, 집단적 위험을 논의합니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=5SpoSbY-1Cs',
    channel: 'CNA',
    addedAt: '2026-10-30',
  },
  {
    id: 'v132',
    title: '新加坡推出660辆电动巴士,试验AI交通灯',
    titleEn: 'Singapore deploys 660 electric buses, trials AI traffic lights',
    titleJa: 'シンガポール、660台の電動バスを導入、AI交通信号を試験',
    titleKo: '싱가포르, 660대 전기 버스 선보이고 AI 신호등 시험',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-04',
    duration: '04:10',
    summary: '新加坡计划2026年底前部署660辆新电动巴士,并试验AI交通灯管理。',
    summaryEn:
      'Singapore plans to deploy 660 new electric buses by end-2026 and trial AI-controlled traffic light management.',
    summaryJa: 'シンガポールは2026年末までに660台の新型電動バスを配備し、AI交通信号管理を試験する計画です。',
    summaryKo: '싱가포르는 2026년 연말 이전에 660대의 신형 전기 버스를 배치할 계획이며, AI 신호등 관리를 시험합니다.',
    whyItMatters: '660 辆电动巴士锁定 2026 年底交付期,AI 交通灯试验让新加坡的交通治理首次接受路面实测',
    whyItMattersEn:
      "660 electric buses confirmed for end-2026 delivery; AI traffic light trial enables Singapore's traffic governance to undergo on-road testing for the first time",
    whyItMattersJa:
      '660台の電動バスが2026年末納期で確定し、AI交通信号試験がシンガポールの交通管理を初めて路面実測の対象にします',
    whyItMattersKo:
      '660대의 전기 버스가 2026년 말 배송으로 확정되었으며, AI 신호등 시험으로 싱가포르의 교통 관리가 처음으로 노상 실측을 받게 됩니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=7k9X-lJKzho',
    channel: 'CNA',
    addedAt: '2026-11-05',
  },
  {
    id: 'v133',
    title: '建立人工智能代理登记制，林佩玲提议',
    titleEn: 'Create national registry for AI agents, says Tin Pei Ling',
    titleJa: 'AI代理登録制度の構築を提案、リム・ペイ・リン',
    titleKo: '인공지능 에이전트 등록 제도 수립, 림 페이링이 제안',
    speaker: 'Tin Pei Ling',
    speakerTitle: '议员',
    speakerTitleEn: 'Member of Parliament',
    speakerTitleJa: '議員',
    speakerTitleKo: '의원',
    speakerType: 'government',
    date: '2026-11-04',
    duration: '02:58',
    summary: '林佩玲在国会建议建立人工智能代理登记制度，确保 AI 代理可被识别和问责。政府已表示同意。',
    summaryEn:
      'Tin Pei Ling proposes in Parliament a national registry for AI agents to ensure they are identifiable and accountable. The government expressed agreement.',
    summaryJa:
      'リム・ペイ・リンは国会でAI代理登録制度の構築を提案しました。この制度によってAI代理が識別可能で、説明責任が果たせることが確保されます。政府はすでに同意を表明しています。',
    summaryKo:
      '림 페이링은 국회에서 인공지능 에이전트 등록 제도 수립을 제안했으며, 이는 AI 에이전트를 식별할 수 있고 책임을 물을 수 있도록 보장합니다. 정부는 이미 동의를 표시했습니다.',
    whyItMatters: '林佩玲 11 月 4 日在国会提案，政府当场认同，显示新加坡正加速补上 AI 代理身份与问责的监管空白',
    whyItMattersEn:
      'Lim Pei Ling tabled a proposal in Parliament on November 4; the government agreed immediately, indicating that Singapore is accelerating efforts to close regulatory gaps in AI agent identity and accountability',
    whyItMattersJa:
      'Lim Pei Lingが11月4日に国会で提案し、政府がその場で認同しました。これはシンガポールがAI代理の身分と問責に関する規制上の空白を補うことを加速していることを示しています',
    whyItMattersKo:
      '림페이링이 11월 4일 국회에서 제안했으며, 정부가 즉시 동의했습니다. 이는 싱가포르가 AI 에이전트 신원과 책임의 규제 공백을 메우는 속도를 높이고 있음을 보여줍니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=Jq3yGKZI-7c',
    channel: 'The Straits Times',
    addedAt: '2026-11-05',
  },
  {
    id: 'v130',
    title: '研究呼吁加强女性AI培训与指导',
    titleEn: 'Study calls for more AI training, mentorship to help young women lead in tech',
    titleJa: '女性へのAI訓練と指導の強化を呼びかける研究',
    titleKo: '연구는 여성 AI 교육 및 지도 강화를 촉구합니다',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-02',
    duration: '03:07',
    summary: '研究显示女性在AI领域缺乏信心。妇女倡导组织呼吁加强AI培训与指导机会。',
    summaryEn:
      "A study found young women lack confidence in AI compared to men. A women's advocacy group calls for more AI training, mentorship and opportunities to develop talent in Singapore's AI economy.",
    summaryJa:
      '研究は女性がAI分野で自信を欠いていることを示しています。女性団体がAI訓練と指導の機会強化を呼びかけています。',
    summaryKo:
      '연구에 따르면 여성은 AI 분야에서 자신감이 부족합니다. 여성권익 단체는 AI 교육 및 지도 기회 강화를 촉구합니다.',
    whyItMatters:
      'CNA 在 11 月 2 日披露的这项研究提示，新加坡 AI 人才战略若不正视女性信心缺口，可能白白流失一批潜在人才',
    whyItMattersEn:
      "CNA research disclosed on November 2 indicates that Singapore's AI talent strategy may wastefully lose a pool of potential talent if it fails to address the female confidence gap.",
    whyItMattersJa:
      'CNA が 11 月 2 日に披露した本研究は、シンガポール AI 人材戦略が女性の信頼感ギャップに正面から対処しなければ、潜在的な人材を無駄に失う可能性があることを示唆しています。',
    whyItMattersKo:
      'CNA가 11월 2일 공개한 이 연구는 싱가포르 AI 인재 전략이 여성 신뢰 격차를 정면으로 인식하지 못할 경우 잠재 인재를 낭비할 수 있음을 시사합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=GbnLBh5C9m4',
    channel: 'CNA',
    addedAt: '2026-11-03',
  },
  {
    id: 'v131',
    title: '制造业因 AI 需求乐观',
    titleEn: 'Manufacturers upbeat as AI drives demand',
    titleJa: 'AI需要で製造業が楽観的',
    titleKo: '제조업이 AI 수요에 낙관적입니다',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-11-02',
    duration: '02:37',
    summary: '新加坡制造业因全球 AI 产品需求乐观。政府调查显示三成企业预期业务改善。',
    summaryEn:
      "Singapore manufacturers' optimism strengthened by sustained global demand for AI-related products. A survey shows 30% expect improved conditions in six months, with only 5% foreseeing decline.",
    summaryJa:
      'シンガポール製造業は世界的なAI製品需要により楽観的です。政府調査は3割の企業が事業改善を期待していることを示しています。',
    summaryKo:
      '싱가포르 제조업이 글로벌 AI 제품 수요에 낙관적입니다. 정부 조사에 따르면 30%의 기업이 사업 개선을 예상하고 있습니다.',
    whyItMatters: '近三成企业预期改善，仅 5% 看跌，印证 AI 需求已成新加坡制造业信心的主要支柱而非全面复苏信号',
    whyItMattersEn:
      "Nearly 30% of enterprises expect improvement, with only 5% expecting decline, confirming that AI demand has become the main pillar of Singapore's manufacturing sector confidence rather than a signal of comprehensive recovery.",
    whyItMattersJa:
      '約 30% の企業が改善を期待し、わずか 5% だけが下落を見ており、これは AI 需要がシンガポール製造業の信頼感の主要な支柱となったこと、全面的な復蘇信号ではないことを示唆しています。',
    whyItMattersKo:
      '거의 30%의 기업이 개선을 기대하고 단 5%만 하락을 예상하는 점은, AI 수요가 싱가포르 제조업 신뢰의 주요 지주가 되었으며 전면적 회복 신호가 아님을 입증합니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=b_CitwXi_Bo',
    channel: 'CNA',
    addedAt: '2026-11-03',
  },
  {
    id: 'v127',
    title: '新加坡-德国关系：数字化和人工智能成战略伙伴关系的重点',
    titleEn: 'Singapore-Germany ties: Digitalisation, AI to form bigger part of renewed Strategic Partnership',
    titleJa: 'シンガポール・ドイツ関係：デジタル化と AI が戦略的パートナーシップの重点に',
    titleKo: '싱가포르-독일 관계: 디지털화 및 인공지능이 전략적 파트너십의 중점',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-10-27',
    duration: '04:43',
    summary: '报道新加坡与德国更新战略伙伴关系中数字化和人工智能的重要角色。',
    summaryEn:
      "Coverage of digitalisation and AI as key components in Singapore and Germany's renewed strategic partnership.",
    summaryJa:
      'シンガポールとドイツの戦略的パートナーシップ更新におけるデジタル化と AI の重要な役割についての報道です。',
    summaryKo: '싱가포르와 독일의 전략적 파트너십 갱신에 있어 디지털화 및 인공지능의 중요한 역할을 보도합니다.',
    whyItMatters: '新加坡借 2026 年 10 月 27 日与德国的战略伙伴关系更新，将 AI 合作定为对欧外交的支点',
    whyItMattersEn:
      'Singapore leverages the 27 October 2026 update to its strategic partnership with Germany to position AI cooperation as a pivot for Europe-facing diplomacy.',
    whyItMattersJa:
      'シンガポールは、2026年10月27日のドイツとの戦略パートナーシップ更新を通じて、AI協力を対欧外交の支点として位置づけています。',
    whyItMattersKo:
      '싱가포르는 2026년 10월 27일 독일과의 전략적 동반자 관계 갱신을 통해 AI 협력을 유럽 외교의 지렛대로 정의합니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=hR5aalQ9qw0',
    channel: 'CNA',
    addedAt: '2026-10-28',
  },
  {
    id: 'v125',
    title: '从 AIAP Foundation 开始 AI 工程之路',
    titleEn: 'Finding my starting point with AIAP Foundation',
    titleJa: 'AIAP Foundationから始めるAIエンジニアへの道',
    titleKo: 'AIAP Foundation으로 시작한 AI 엔지니어의 길',
    speaker: 'Kuang Hao',
    speakerTitle: 'AI学徒',
    speakerTitleEn: 'AI Apprentice',
    speakerTitleJa: 'AI学徒',
    speakerTitleKo: 'AI 견습',
    speakerType: 'industry',
    date: '2026-10-23',
    duration: '01:03',
    summary: 'Kuang Hao 通过 AIAP Foundation 从非技术背景转向 AI 工程。课程帮助他掌握基础知识，并完成 AI 学徒计划。',
    summaryEn:
      'Kuang Hao moved from a non-technical background into AI engineering through AIAP Foundation. The course prepared him to complete the AI Apprenticeship Programme.',
    summaryJa:
      'クアン・ハオは非技術系の背景からAIAP Foundationで基礎を学び、AIエンジニアになりました。その後、AI Apprenticeship Programmeを修了しました。',
    summaryKo:
      'Kuang Hao는 비기술 분야 출신으로 AIAP Foundation에서 기초를 배우고 AI 엔지니어가 되었습니다. 이후 AI Apprenticeship Programme을 수료했습니다.',
    whyItMatters: 'AIAP Foundation 通过在线课程和 AI 个性化反馈，帮助非技术背景学员学习 AI 工程。',
    whyItMattersEn:
      'AIAP Foundation uses online lessons and personalised AI feedback to help learners from non-technical backgrounds develop AI engineering skills.',
    whyItMattersJa:
      'AIAP Foundationは、オンライン授業とAIによる個別フィードバックで、非技術系出身の学習者のAIエンジニアリング学習を支援します。',
    whyItMattersKo:
      'AIAP Foundation은 온라인 수업과 AI 맞춤형 피드백으로 비기술 분야 출신 학습자의 AI 엔지니어링 학습을 지원합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=bQ5WUqUb9dM',
    channel: 'AI Singapore',
    addedAt: '2026-10-24',
  },
  {
    id: 'v126',
    title: 'AIAP 第26期新动向',
    titleEn: "What's Next for AIAP?",
    titleJa: 'AIAP第26期の新動向',
    titleKo: 'AIAP 제26기 신동향',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-10-23',
    duration: '00:37',
    summary: '新加坡AI项目预告AIAP第26期新发展,下周将开放申请。',
    summaryEn:
      'AI Singapore previews new developments for AIAP Batch 26, with applications opening next week for the evolving apprenticeship programme.',
    summaryJa: 'シンガポールのAIプロジェクトはAIAP第26期の新展開を予告し、来週から申請が開放されます。',
    summaryKo:
      '싱가포르 AI 프로젝트가 AIAP 제26기의 새로운 전개를 공지하고 있으며, 다음 주부터 신청을 받을 예정입니다.',
    whyItMatters: '连续办到第 26 期证明 AIAP 已从项目试点变成新加坡 AI 人才的常态化供给线,不只是一次性项目',
    whyItMattersEn:
      "Running through the 26th cohort demonstrates that AIAP has evolved from a project pilot into a normalized supply pipeline for Singapore's AI talent—not merely a one-off initiative.",
    whyItMattersJa:
      '26期までの連続開催により、AIAPは企画試点からシンガポールのAI人材の常態化供給ラインへと変わったことが証明され、単なる一度限りの企画ではないことを示しています。',
    whyItMattersKo:
      '26기까지 연속으로 운영된 것은 AIAP이 프로젝트 시범 단계에서 싱가포르 AI 인재의 상시적 공급선으로 변모했음을 증명하며, 단순한 일회성 프로젝트가 아님을 나타냅니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=gCtUH84c_BQ',
    channel: 'AI Singapore',
    addedAt: '2026-10-24',
  },
  {
    id: 'v124',
    title: '新加坡 AI 使用和采纳领先东南亚',
    titleEn: 'Singapore leading Southeast Asia in AI use and adoption: Report',
    titleJa: 'シンガポールのAI利用と採用が東南アジアをリードしています。',
    titleKo: '싱가포르의 AI 사용 및 도입이 동남아시아를 주도합니다',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-10-21',
    duration: '01:31',
    summary:
      '谷歌、淡马锡和贝恩的联合报告指出，新加坡 AI 采纳率领先东南亚。约七成工作人口使用 AI，使用强度接近区域平均水平的 6 倍。',
    summaryEn:
      'A Google, Temasek, and Bain report places Singapore first in Southeast Asia for AI adoption. About 70% of its working population uses AI. Usage intensity is nearly six times the regional average.',
    summaryJa:
      'Google、Temasek、Bain & Companyの共同報告書によれば、シンガポールのAI採用率は東南アジアをリードしており、労働人口の約70%がAIを使用しています。',
    summaryKo:
      'Google, Temasek, Bain의 공동 보고서에 따르면, 싱가포르의 AI 도입률이 동남아시아를 주도하고 있으며, 약 70%의 근로 인구가 AI를 사용하고 있습니다.',
    whyItMatters: '约七成工作人口使用 AI，使用强度接近区域均值的 6 倍。新加坡仍需检验 AI 普及能否提高生产率。',
    whyItMattersEn:
      'About 70% of the working population uses AI, with usage intensity nearly six times the regional average. Singapore must assess whether adoption increases productivity.',
    whyItMattersJa:
      '労働人口の約70%がAIを利用しており、その使用強度は地域平均の約6倍です。シンガポールのAI戦略の次の課題は、この普及を生産性利益に転換できるかどうかにあります。',
    whyItMattersKo:
      '근로 인구의 약 70%가 AI를 사용하며, 사용 강도는 지역 평균의 거의 6배입니다. 싱가포르 AI 전략이 직면한 다음 과제는 광범위한 보급을 생산성 이익으로 전환할 수 있는지 여부입니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=-RkBXOAO0_M',
    channel: 'CNA',
    addedAt: '2026-10-22',
  },
  {
    id: 'v123',
    title: '新加坡与瑞典签署新兴技术合作宣言',
    titleEn: 'Singapore and Sweden sign declaration on emerging technologies',
    titleJa: 'シンガポールとスウェーデン、新興技術協力宣言に署名',
    titleKo: '싱가포르와 스웨덴 신흥 기술 협력 선언 체결',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-10-20',
    duration: '03:12',
    summary: '新加坡与瑞典签署联合宣言,深化新兴技术(包括人工智能和量子计算)合作。',
    summaryEn:
      'Singapore and Sweden signed a joint declaration to deepen cooperation in emerging technologies including AI and quantum computing.',
    summaryJa:
      'シンガポールとスウェーデンが共同宣言に署名し、新興技術(AI および量子コンピューティングを含む)に関する協力を深めています。',
    summaryKo:
      '싱가포르와 스웨덴이 공동 선언에 서명하여, 인공지능 및 양자 컴퓨팅을 포함한 신흥 기술 협력을 심화합니다.',
    whyItMatters:
      '宣言在尚达曼总统国事访问瑞典期间签署，列出四个合作方向：半导体与数字基建供应链、含抗量子加密的网络安全、负责任 AI 及其监管、国际规则与标准制定',
    whyItMattersEn:
      "Signed during President Tharman's state visit to Sweden, the declaration names four areas: semiconductor and digital-infrastructure supply chains, cybersecurity including quantum-safe encryption, responsible AI and its regulation, and international rules and standards.",
    whyItMattersJa:
      'ターマン大統領のスウェーデン国賓訪問中に署名され、半導体・デジタルインフラのサプライチェーン、耐量子暗号を含むサイバーセキュリティ、責任ある AI とその規制、国際ルールと標準づくりの 4 分野を掲げています。',
    whyItMattersKo:
      '타르만 대통령의 스웨덴 국빈 방문 중 서명된 선언은 반도체·디지털 인프라 공급망, 양자 내성 암호를 포함한 사이버 보안, 책임 있는 AI와 규제, 국제 규범과 표준 마련 등 4개 분야를 담았습니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=Du4kI39vnrA',
    channel: 'CNA',
    addedAt: '2026-10-20',
  },
  {
    id: 'v121',
    title: '新加坡 OpenAI FDE 训练营',
    titleEn: 'OpenAI for Singapore FDE Bootcamp',
    titleJa: 'OpenAI for Singapore FDE ブートキャンプ',
    titleKo: 'OpenAI for Singapore FDE 부트캠프',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-10-16',
    duration: '03:59',
    summary: '为期三天的 AI 从业者训练营。参与者学习如何理解商业需求并设计 FDE 解决方案。',
    summaryEn:
      'A three-day bootcamp where AI practitioners learned Forward Deployed Engineering. Participants learned to translate business needs into practical AI solutions for real-world challenges.',
    summaryJa:
      '3日間の AI 実務者向けブートキャンプです。参加者は、ビジネス要件を理解し FDE ソリューションを設計する方法を学びます。',
    summaryKo:
      '3일간의 AI 실무자 부트캠프입니다. 참가자들은 비즈니스 요구사항을 이해하고 FDE 솔루션을 설계하는 방법을 학습합니다.',
    whyItMatters: 'AI Singapore 借 OpenAI 的 FDE 框架培养人才，折射新加坡企业级 AI 部署能力仍依赖海外模型厂商定义标准',
    whyItMattersEn:
      "AI Singapore leverages OpenAI's FDE framework to cultivate talent, revealing that Singapore's enterprise-grade AI deployment capability still depends on standards defined by overseas model vendors",
    whyItMattersJa:
      'AI Singapore は OpenAI の FDE フレームワークを活用して人材育成を行っており、シンガポール企業向け AI 展開能力がいまだに海外モデルベンダーの標準定義に依存していることを反映しています。',
    whyItMattersKo:
      'AI Singapore가 OpenAI의 FDE 프레임워크를 활용하여 인재를 양성하고 있으며, 이는 싱가포르의 엔터프라이즈급 AI 배포 능력이 여전히 해외 모델 공급업체가 정의하는 표준에 의존하고 있음을 반영합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=yHQGmc1Gcc0',
    channel: 'AI Singapore',
    addedAt: '2026-10-16',
  },
  {
    id: 'v122',
    title: 'AI 能给答案，孩子如何学',
    titleEn: 'If AI has the answers, how can our kids learn?',
    titleJa: 'AI は答えを与えることができるが、子どもはどのように学ぶのか。',
    titleKo: 'AI가 답을 줄 수 있다면, 아이들은 어떻게 배울까요?',
    speaker: 'Liew Wei Li',
    speakerTitle: '教育总司长',
    speakerTitleEn: 'Director-General of Education',
    speakerTitleJa: '教育総局長',
    speakerTitleKo: '교육총국장',
    speakerType: 'government',
    date: '2026-10-15',
    duration: '00:30',
    summary: 'AI 可支持学习，但无法替代人类指导。关键是教孩子何时使用 AI、何时质疑，何时独立思考。',
    summaryEn:
      'AI can support learning but cannot replace human guidance. The key is teaching children when to use AI, when to question it, and when to think independently.',
    summaryJa:
      'AI は学習をサポートできますが、人間の指導に代わることはできません。重要なのは、子どもにいつ AI を使うか、いつ疑問を持つか、いつ独立して考えるかを教えることです。',
    summaryKo:
      'AI는 학습을 지원할 수 있지만 사람의 지도를 대체할 수 없습니다. 핵심은 아이들에게 언제 AI를 사용할지, 언제 의문을 제기할지, 언제 독립적으로 생각할지를 가르치는 것입니다.',
    whyItMatters:
      '教育总司长 Liew Wei Li 借 govsg 定调 AI 教育政策导向：技术辅助而非替代教师，为新加坡课堂划出人机分工先例',
    whyItMattersEn:
      'Director-General of Education Liew Wei Li sets the direction of AI education policy through govsg: technology to assist rather than replace teachers, establishing a precedent for human-machine role division in Singapore classrooms',
    whyItMattersJa:
      '教育総局長 Liew Wei Li は govsg を通じて AI 教育政策の方向性を定め、技術は教師を代替するのではなく補助するものとし、シンガポール教室に人間とマシンの役割分担の先例を確立しました。',
    whyItMattersKo:
      '교육총국장 Liew Wei Li는 govsg를 통해 AI 교육 정책의 방향을 제시합니다: 기술은 교사를 대체하는 것이 아니라 보조하는 것이며, 싱가포르 교실에서 인간-기계 역할 분담의 선례를 수립합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=AgwbTnndjy4',
    channel: 'govsg',
    addedAt: '2026-10-16',
  },
  {
    id: 'v115',
    title: '黄循财谈 AI 机遇与新加坡就业',
    titleEn: 'PM Wong on AI opportunities and Singapore jobs',
    titleJa: 'ローレンス・ウォンが語るAI機会とシンガポール雇用',
    titleKo: 'Lawrence Wong이 말하는 AI 기회와 싱가포르 고용',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-10-08',
    duration: '02:13',
    summary: '总理黄循财在论坛表示，AI 热潮不会永久，新加坡应抓住机遇培养新能力、保护劳动者就业。',
    summaryEn:
      'PM Lawrence Wong discusses how the temporary AI boom presents an opportunity for Singapore to build new capabilities while protecting workers rather than individual jobs.',
    summaryJa:
      '総理ローレンス・ウォンは論壇で、AI熱潮は永続せず、シンガポールは機会を活かして新たな能力を育成し、労働者の雇用を守るべきだと述べました。',
    summaryKo:
      '총리 Lawrence Wong은 포럼에서 AI 열풍은 영구적이지 않으며, 싱가포르는 기회를 잡아 새로운 능력을 기르고 노동자의 고용을 보호해야 한다고 말했습니다.',
    whyItMatters:
      '黄循财在 Forbes Global CEO Conference 上把政策重心从保岗位转向保工人，等于承认部分岗位终将被 AI 取代，新加坡赌的是窗口期内快速转型',
    whyItMattersEn:
      'At the Forbes Global CEO Conference, Lawrence Wong shifted policy focus from protecting jobs to protecting workers, effectively acknowledging that AI will eventually displace certain positions. Singapore is betting on rapid transformation within this window of opportunity.',
    whyItMattersJa:
      '「ローレンス・ウォンはForbes Global CEO Conference で政策の焦点を職の維持から労働者の保護へシフトさせました。これは一部の職がやがてAIに置き換わることを認めたも同然です。シンガポールが賭けているのは、この移行期間内での迅速な構造転換です。」',
    whyItMattersKo:
      'Lawrence Wong이 Forbes Global CEO Conference에서 정책 중심을 일자리 보호에서 노동자 보호로 전환했으며, 이는 일부 일자리가 결국 AI로 대체될 것임을 인정한 것입니다. 싱가포르는 이러한 창 기간 내 빠른 전환을 추구하고 있습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략과 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=Kc7ufZX2d5w',
    channel: 'CNA',
    addedAt: '2026-10-09',
  },
  {
    id: 'v116',
    title: 'AI安全与负责任使用',
    titleEn: 'AI safety and responsible use',
    titleJa: 'AI安全と責任ある利用',
    titleKo: 'AI 안전과 책임 있는 사용',
    speaker: 'Rani Samtani',
    speakerTitle: '记者',
    speakerTitleEn: 'Journalist',
    speakerTitleJa: '記者',
    speakerTitleKo: '기자',
    speakerType: 'industry',
    date: '2026-10-08',
    duration: '03:21',
    summary: '报道讨论了AI安全风险及如何负责任地理解、创建和使用AI。',
    summaryEn: 'Report on AI safety risks and how to understand, create, and use AI responsibly.',
    summaryJa: '報道はAI安全リスク、およびAIを責任を持って理解し、構築し、利用する方法について論じました。',
    summaryKo: '보도는 AI 안전 위험 및 AI를 책임 있게 이해하고, 만들고, 사용하는 방법을 논의했습니다.',
    whyItMatters: 'CNA 借 AICON 把 AI 安全话题推向大众视野，折射新加坡希望以公众信任支撑 AI 普及',
    whyItMattersEn:
      "CNA used AICON to bring AI safety into the public eye, reflecting Singapore's hope that public trust will support AI adoption.",
    whyItMattersJa:
      'CNAがAICONを通じてAI安全の話題を大衆の視野に押し出したことは、シンガポールが公衆の信頼を背景にAI普及を進めたいという希望を示唆しています。',
    whyItMattersKo:
      'CNA가 AICON을 활용해 AI 안전 주제를 대중 시야로 끌어올렸으며, 이는 싱가포르가 공중 신뢰로 AI 보급을 뒷받침하길 희망함을 보여줍니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=WfaZdYjkY7g',
    channel: 'CNA',
    addedAt: '2026-10-09',
  },
  {
    id: 'v117',
    title: '新加坡加强数据中心安全和可持续发展规则',
    titleEn: 'Singapore tightens security and sustainability rules for major data centres',
    titleJa: 'シンガポール―データセンター安全と持続可能発展ルール強化',
    titleKo: '싱가포르가 데이터센터 안전 및 지속 가능 발전 규칙을 강화',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-10-08',
    duration: '03:39',
    summary: '新加坡制定法律加强数据中心的安全和可持续发展规则。',
    summaryEn:
      'Singapore enacted legislation to enhance security and sustainability requirements for major data centres.',
    summaryJa: 'シンガポールはデータセンターの安全と持続可能な発展ルール強化のための法律を制定しました。',
    summaryKo: '싱가포르는 데이터센터의 안전과 지속 가능 발전 규칙을 강화하는 법률을 제정했습니다.',
    whyItMatters: '新加坡在 2022 年重启数据中心审批后，把安全和能效要求从准入条件上升为法律，约束力今非昔比',
    whyItMattersEn:
      'After Singapore resumed data centre approvals in 2022, it elevated safety and energy-efficiency requirements from entry conditions to legal mandates, substantially increasing their binding force.',
    whyItMattersJa:
      '「シンガポールは2022年にデータセンターの承認を再開した後、安全性とエネルギー効率の要件を参入条件から法律に格上げしました。拘束力は昔と比べて著しく強化されています。」',
    whyItMattersKo:
      '싱가포르는 2022년 데이터센터 심사를 재개한 후 안전과 에너지효율 요구 사항을 진입 조건에서 법률로 격상시켰으며, 구속력이 예전과는 비교할 수 없을 정도로 높아졌습니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=77RY4krqtcM',
    channel: 'CNA',
    addedAt: '2026-10-09',
  },
  {
    id: 'v118',
    title: '黄循财谈成本、AI 与全球贸易',
    titleEn: "PM Wong on Singapore's challenges: cost of living, AI, and global trade",
    titleJa: 'ローレンス・ウォンが語るコスト、AIと世界貿易',
    titleKo: 'Lawrence Wong이 말하는 비용, AI, 그리고 세계 무역',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-10-08',
    duration: '44:58',
    summary: '总理黄循财在福布斯全球CEO大会讨论新加坡生活成本压力、人工智能机遇与全球贸易碎片化。',
    summaryEn:
      "Prime Minister Lawrence Wong discusses Singapore's cost-of-living pressures, AI opportunities, and global trade fragmentation at the Forbes Global CEO Conference.",
    summaryJa:
      '総理ローレンス・ウォンはフォーブス世界CEO会議で、シンガポール生活コスト圧力、AI機会、および世界貿易の分裂化について論じました。',
    summaryKo:
      '총리 Lawrence Wong은 포브스 글로벌 CEO 컨퍼런스에서 싱가포르 생활비 압박, 인공지능 기회, 그리고 세계 무역 단편화를 논의했습니다.',
    whyItMatters: '黄循财把 AI 塑造成对冲贸易碎片化与生活成本压力的解法，借福布斯全球 CEO 大会向外资和人才喊话稳预期',
    whyItMattersEn:
      'Lawrence Wong positioned AI as a hedge against trade fragmentation and living cost pressures, using the Forbes Global CEO Conference to assure foreign investors and talent of stable expectations.',
    whyItMattersJa:
      '「ローレンス・ウォンはAIを貿易の断片化と生活費の圧力に対抗する解決策として描き、Forbes Global CEO Conference を利用して外国投資家と人材に向けて予期の安定を呼びかけました。」',
    whyItMattersKo:
      'Lawrence Wong이 AI를 무역 단편화와 생활비 압박을 상쇄하는 해결책으로 제시했으며, Forbes Global CEO Conference를 통해 외자와 인재에게 예측 가능성을 보장하는 신호를 보냈습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략과 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=njscaelvLnU',
    channel: 'The Straits Times',
    addedAt: '2026-10-09',
  },
  {
    id: 'v119',
    title: '非技术背景的AI工程之路',
    titleEn: 'Non-tech paths to AI engineering',
    titleJa: '非技術背景からのAI工学の道',
    titleKo: '비기술 배경의 AI 엔지니어링 경로',
    speaker: 'Kevin',
    speakerTitle: 'AIAP主任',
    speakerTitleEn: 'Head of AIAP',
    speakerTitleJa: 'AIAP主任',
    speakerTitleKo: 'AIAP 디렉터',
    speakerType: 'industry',
    date: '2026-10-08',
    duration: '01:26',
    summary: 'AIAP主任Kevin讨论非技术背景如何通过学习意愿和领域知识在AI工程中成功。',
    summaryEn:
      'Kevin, Head of AIAP, discusses how non-tech backgrounds can succeed in AI engineering through learning commitment and domain knowledge.',
    summaryJa: 'AIAP主任ケビンは、非技術背景者がいかに学習意欲と領域知識を通じてAI工学で成功するかについて論じました。',
    summaryKo:
      'AIAP 디렉터 Kevin은 비기술 배경을 가진 사람들이 학습 의지와 도메인 지식을 통해 AI 엔지니어링에서 성공하는 방법을 논의했습니다.',
    whyItMatters: 'AIAP 办到第 22 期仍坚持招非技术背景，说明新加坡 AI 人才战略靠在职转型而非扩招计算机科班',
    whyItMattersEn:
      "The AIAP programme, now in its 22nd cohort, continues to prioritize recruiting people without technical backgrounds, showing that Singapore's AI talent strategy relies on in-service transformation rather than expanding computer science graduate recruitment.",
    whyItMattersJa:
      '「AIAPが第22期まで非技術系背景の人材を採用し続けていることは、シンガポールのAI人材戦略が在職転換に依拠しており、コンピュータサイエンス新卒の採用拡大に依拠していないことを示唆しています。」',
    whyItMattersKo:
      'AIAP가 제22기까지 진행되면서도 비기술 배경자 채용을 계속 고수하고 있으며, 이는 싱가포르 AI 인재 전략이 컴퓨터과학 신입 모집 확대가 아닌 현직자 전환에 의존하고 있음을 드러냅니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=LuhETpR34Wg',
    channel: 'AI Singapore',
    addedAt: '2026-10-09',
  },
  {
    id: 'v120',
    title: 'AI生成代码的可信性探讨',
    titleEn: 'AI-Generated Code == Code You Can Trust?',
    titleJa: 'AI生成コードの信頼性探討',
    titleKo: 'AI 생성 코드의 신뢰성 논의',
    speaker: 'Terence Kong',
    speakerTitle: 'AIxTech课程主管',
    speakerTitleEn: 'AIxTech Curriculum Lead',
    speakerTitleJa: 'AIxTech課程主管',
    speakerTitleKo: 'AIxTech 프로그램 디렉터',
    speakerType: 'academic',
    date: '2026-10-07',
    duration: '00:29',
    summary: '本论坛探讨构建可信的AI代理系统,以及更有信心地管理AI生成的代码。',
    summaryEn:
      'This community meetup explored how to build more dependable AI agents and manage code generated by AI systems with greater confidence.',
    summaryJa:
      '本論壇は、信頼できるAIエージェント・システムの構築、およびAI生成コードをより確実に管理する方法について論じました。',
    summaryKo:
      '본 포럼은 신뢰할 수 있는 AI 에이전트 시스템을 구축하고, AI 생성 코드를 더욱 확신 있게 관리하는 방법을 논의했습니다.',
    whyItMatters: 'AIxTech 把可信代码审查搬上课纲，说明 AI Singapore 的人才战略正补上治理这个缺口',
    whyItMattersEn:
      "AIxTech introduced trustworthy code review into its curriculum, indicating that AI Singapore's talent strategy is filling the governance gap.",
    whyItMattersJa:
      '「AIxTechが信頼できるコード審査をカリキュラムに組み入れたことは、AI Singapore の人材戦略がガバナンスのギャップを埋めつつあることを示唆しています。」',
    whyItMattersKo:
      'AIxTech가 신뢰할 수 있는 코드 검토를 교과 과정에 포함시켰으며, 이는 AI Singapore의 인재 전략이 거버넌스 공백을 메우고 있음을 보여줍니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업과 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=PFmOUI35KC0',
    channel: 'AI Singapore',
    addedAt: '2026-10-09',
  },
  {
    id: 'v112',
    title: '45家企业因虚假评论被责令公开道歉',
    titleEn: '45 Businesses Required to Issue Public Apology for Fake Reviews',
    titleJa: '45社、虚偽レビューで公開謝罪を命じられる',
    titleKo: '45개 기업, 허위 리뷰로 공개 사과 명령',
    speaker: 'Dr Samer El-hajjar',
    speakerTitle: '新加坡国立大学商学院高级讲师',
    speakerTitleEn: 'Senior Lecturer, NUS Business School',
    speakerTitleJa: 'シンガポール国立大学ビジネススクール上級講師',
    speakerTitleKo: '싱가포르국립대학교 경영학부 선임 강사',
    speakerType: 'academic',
    date: '2026-09-30',
    duration: '09:04',
    summary: '新加坡竞争监管机构对45家企业采取行动，要求其因虚假评论公开道歉。生成式 AI 让伪造评论越来越难以识别。',
    summaryEn:
      "Singapore's competition regulator takes action against 45 businesses for fake reviews, requiring public apologies. Generative AI makes detecting fabricated reviews increasingly difficult.",
    summaryJa:
      'シンガポールの競争当局は45社に対し、虚偽レビューを理由に公開謝罪を命じた。生成AIにより、偽のレビューを見抜くことはますます難しくなっている。',
    summaryKo:
      '싱가포르 경쟁 규제 당국이 허위 리뷰를 이유로 45개 기업에 공개 사과를 요구했다. 생성형 AI로 인해 조작된 리뷰를 가려내기가 점점 더 어려워지고 있다.',
    whyItMatters:
      'CCCS 处置这 45 家企业依然靠消费者保护法而非专门 AI 法规，说明新加坡对生成式 AI 造假内容仍无针对性监管工具',
    whyItMattersEn:
      "CCCS's action against the 45 businesses still relies on the Consumer Protection Act rather than specialized AI regulations, indicating Singapore lacks targeted regulatory tools for generative AI fabricated content.",
    whyItMattersJa:
      'CCCS による45社への措置は依然として消費者保護法に基づいており、専門的なAI法規ではないことが、シンガポールが生成式AIの偽造コンテンツに対してまだ的を絞った規制ツールを持っていないことを示している',
    whyItMattersKo:
      'CCCS의 45개 기업 조치가 여전히 소비자보호법에 의존하고 있으며 전문 인공지능 법규가 아니라는 점은 싱가포르가 생성형 인공지능의 가짜 콘텐츠에 대한 목표 지정 규제 도구를 여전히 갖추지 못했음을 보여줍니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=0nDWUuJcThU',
    channel: 'CNA',
    addedAt: '2026-10-01',
  },
  {
    id: 'v113',
    title: '新加坡推进人形机器人警务合作',
    titleEn: 'Singapore to deploy humanoid robots with police by 2028',
    titleJa: 'シンガポール、ヒューマノイドロボット警務協力を推進',
    titleKo: '싱가포르, 휴머노이드 로봇 경찰 협력 추진',
    speaker: 'Noah Kong',
    speakerTitle: 'CNA 记者',
    speakerTitleEn: 'CNA Reporter',
    speakerTitleJa: 'CNA記者',
    speakerTitleKo: 'CNA 기자',
    speakerType: 'industry',
    date: '2026-09-30',
    duration: '03:17',
    summary: '新加坡计划于2028年部署人形机器人与警务团队合作，用于调查爆炸现场和处理危险物品。',
    summaryEn:
      'Singapore will deploy humanoid robots to assist Home Team officers by 2028, handling tasks like blast scene investigations and hazardous material handling.',
    summaryJa:
      'シンガポールは2028年に警察チームとの協力の下で人型ロボットを配置し、爆発現場の調査と危険物品の処理を行う計画です。',
    summaryKo:
      '싱가포르는 2028년까지 휴머노이드 로봇을 배치하여 경찰 팀과 협력할 계획이며, 폭발 현장 수사 및 위험물 처리에 사용될 예정입니다.',
    whyItMatters: '2028 年实战部署目标把人形机器人从展示推向内政团队一线，把高危任务交给机器，标志安保科技走向实用',
    whyItMattersEn:
      'The 2028 real-world deployment target will advance humanoid robots from showcase to Home Team frontline, outsourcing risky tasks to machines, marking the practical application of security technology.',
    whyItMattersJa:
      '2028年の実戦展開目標は、人型ロボットをデモンストレーションから Home Team の最前線へ推し進め、リスク高いタスクをロボットにアウトソースすることで、セキュリティ技術の実用化を象徴している',
    whyItMattersKo:
      '2028년 실전 배포 목표는 휴머노이드 로봇을 시연에서 Home Team 최일선으로 추진하며, 위험한 작업을 기계에 외주하는 것이 안보 기술의 실용화를 나타냅니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=3SIb5qK0cqk',
    channel: 'CNA',
    addedAt: '2026-10-01',
  },
  {
    id: 'v114',
    title: '非科班也能成为AI工程师',
    titleEn: 'Non-Tech Paths to AI Engineering',
    titleJa: '情報系出身でなくてもAIエンジニアになれる',
    titleKo: '전공자가 아니어도 AI 엔지니어가 될 수 있음',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-09-30',
    duration: '01:10',
    summary: 'AIAP学徒分享成为AI工程师的经历，无论其技术背景如何。',
    summaryEn:
      'Apprentices share their journeys to becoming AI engineers through AIAP, regardless of technical background.',
    summaryJa: 'AIAP学徒が、技術背景がどうであれ、AIエンジニアになるまでの経験を共有しています。',
    summaryKo: 'AIAP 수습생이 기술 배경에 관계없이 AI 엔지니어가 되는 경험을 공유합니다.',
    whyItMatters: 'AIAP 用学徒制证明非科班也能成为 AI 工程师，新加坡人才战略不再独押名校计算机学位',
    whyItMattersEn:
      "AIAP uses apprenticeship to prove that people without a computer science background can become AI engineers, with Singapore's talent strategy no longer betting exclusively on prestigious university computer science degrees.",
    whyItMattersJa:
      'AIAP は見習い制度によって、コンピュータサイエンス専攻でない人材でも AI エンジニアになれることを証明し、シンガポールの人材戦略がもはや一流大学のコンピュータサイエンス学位だけに依存していないことを示している',
    whyItMattersKo:
      'AIAP는 도제제를 통해 비전공자도 AI 엔지니어가 될 수 있음을 증명하며, 싱가포르의 인재 전략이 더 이상 명문대 컴퓨터 학위에만 의존하지 않음을 나타냅니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=wX2aPLCZ5QU',
    channel: 'AI Singapore',
    addedAt: '2026-10-01',
  },
  {
    id: 'v111',
    title: '公司不应将AI用作削减成本的借口：陈杰豪',
    titleEn: 'Companies should not use AI as an excuse to cut costs: Tan Kiat How',
    titleJa: '企業はAIをコスト削減の口実として使用すべきではない：タン・キアットハウ',
    titleKo: '기업은 AI를 비용 절감의 구실로 삼아서는 안 된다: Tan Kiat How',
    speaker: 'Tan Kiat How',
    speakerTitle: '数码发展及新闻部高级政务部长',
    speakerTitleEn: 'Senior Minister of State for Digital Development and Information, Singapore',
    speakerTitleJa: 'デジタル発展・情報省（MDDI）上級国務大臣',
    speakerTitleKo: '디지털발전정보부(MDDI) 선임국무장관',
    speakerType: 'government',
    date: '2026-09-28',
    duration: '05:50',
    summary: '陈杰豪表示，企业不应仅将AI视为削减成本的手段。',
    summaryEn: 'Tan Kiat How argues that companies should not use AI merely as a cost-cutting measure.',
    summaryJa: 'タン・キアットハウ氏は、企業がAIをコスト削減の手段としてのみ見なすべきではないと述べました。',
    summaryKo: 'Tan Kiat How는 기업이 AI를 단지 비용 절감의 수단으로만 여겨서는 안 된다고 밝혔습니다.',
    whyItMatters:
      '陈杰豪把 AI 定位为放大员工能力的工具而非裁员手段，并点明新加坡不拼前沿模型、只拼采用——这是官方对企业落地 AI 的明确导向',
    whyItMattersEn:
      'Tan Kiat How frames AI as a tool to make staff more capable, not a way to cut headcount. He also states that Singapore competes on adoption, not on frontier models. This is a clear official signal on how companies should adopt AI.',
    whyItMattersJa:
      'タン・キアットハウ氏はAIを人員削減の手段ではなく社員の能力を高める道具と位置づけ、シンガポールは最先端モデルではなく導入で勝負すると明言した。企業のAI導入に対する政府の明確な方針である。',
    whyItMattersKo:
      'Tan Kiat How는 AI를 감원 수단이 아니라 직원 역량을 키우는 도구로 규정하고, 싱가포르는 최첨단 모델이 아니라 도입으로 경쟁한다고 밝혔다. 기업의 AI 도입에 대한 정부의 분명한 방향 제시다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=Wg7B9eISJRs',
    channel: 'CNA',
    addedAt: '2026-09-29',
  },
  {
    id: 'v109',
    title: '新加坡呼吁建立联合国AI安全框架',
    titleEn: 'Singapore calls for UN AI safety framework',
    titleJa: 'シンガポール、国連AI安全枠組みの構築を呼び掛け',
    titleKo: '싱가포르, 유엔 AI 안보 프레임워크 수립 촉구',
    speaker: 'Vivian Balakrishnan',
    speakerTitle: '新加坡外交部长',
    speakerTitleEn: 'Minister for Foreign Affairs, Singapore',
    speakerTitleJa: 'シンガポール外交部長',
    speakerTitleKo: '싱가포르 외교부 장관',
    speakerType: 'government',
    date: '2026-09-27',
    duration: '03:25',
    summary: '新加坡外交部长呼吁制定共同的国际AI规则和保障措施，包括建立联合国AI安全框架公约。',
    summaryEn:
      "Singapore's Foreign Affairs Minister calls for common international rules and safeguards on AI, proposing a United Nations framework convention on AI safety.",
    summaryJa:
      'シンガポール外務大臣が、国連AI安全枠組み公約の構築を含む、共通の国際AI規則と保障措置の制定を呼びかけています。',
    summaryKo:
      '싱가포르 외교부（MFA） 장관이 공동의 국제 AI 규칙과 보장 조치 제정을 촉구하고 있으며, 여기에는 유엔 AI 안보 프레임워크 협약 수립이 포함됩니다.',
    whyItMatters: '新加坡在联大提议探讨联合国 AI 保障框架公约，想在美中各行其是时把 AI 规则拉回有普遍成员的联合国',
    whyItMattersEn:
      'At the UN General Assembly Singapore floated exploring a UN framework convention on AI safeguards, trying to pull AI rule-making back into the one body with universal membership while the US and China go their own way',
    whyItMattersJa:
      'シンガポールは国連総会で AI 保障措置に関する国連枠組み条約の検討を提起し、米中がそれぞれ動くなか、AI のルールづくりを普遍的加盟の国連に引き戻そうとしている',
    whyItMattersKo:
      '싱가포르는 유엔 총회에서 AI 안전장치에 관한 유엔 기본협약 검토를 제안하며, 미국과 중국이 각자 움직이는 가운데 AI 규칙 제정을 보편적 회원국을 가진 유엔으로 되돌리려 합니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=_MskYKsnQ9U',
    channel: 'CNA',
    addedAt: '2026-09-28',
  },
  {
    id: 'v110',
    title: '维文·巴拉克里什南在联大谈 AI 安全',
    titleEn: 'Vivian Balakrishnan on AI Safety at UNGA',
    titleJa: 'ビビアン・バラクリシュナン、国連総会でAI安全について述べる',
    titleKo: 'Vivian Balakrishnan, 유엔 총회에서 AI 안보 논의',
    speaker: 'Vivian Balakrishnan',
    speakerTitle: '新加坡外交部长',
    speakerTitleEn: 'Minister for Foreign Affairs, Singapore',
    speakerTitleJa: 'シンガポール外交部長',
    speakerTitleKo: '싱가포르 외교부 장관',
    speakerType: 'government',
    date: '2026-09-27',
    duration: '02:49',
    summary:
      '新加坡外交部长在联大用“强引擎也要好刹车”作比，主张 AI 部署前严格测试、各国共用一套规则，并由人类保留最终控制权。',
    summaryEn:
      "At the UN General Assembly, Singapore's Foreign Minister compares AI to a high-performance car that needs good brakes, arguing for rigorous pre-deployment testing, shared global rules and final human control.",
    summaryJa:
      'シンガポール外相が国連総会で AI を「良いブレーキが要る高性能車」にたとえ、配備前の厳格なテスト、各国共通のルール、そして人間が最終的な統制権を持つことを訴えています。',
    summaryKo:
      '싱가포르 외교부 장관이 유엔 총회에서 AI를 좋은 브레이크가 필요한 고성능 자동차에 비유하며, 배포 전 엄격한 테스트, 각국 공통의 규칙, 인간의 최종 통제를 촉구합니다.',
    whyItMatters: '新加坡把“人类必须掌握最终控制权”和“缺的是信任而非法律框架”摆上联大，为它的 AI 多边规则主张定调',
    whyItMattersEn:
      'Singapore puts "humans must stay in control" and "the scarce resource is trust, not legal architecture" before the General Assembly, setting the tone for its case for multilateral AI rules',
    whyItMattersJa:
      'シンガポールは「最終的な統制は人間が握るべき」「足りないのは法的枠組みではなく信頼」という論点を国連総会に持ち込み、多国間 AI ルールづくりへの主張の基調を定めた',
    whyItMattersKo:
      '싱가포르는 "인간이 최종 통제권을 가져야 한다", "부족한 것은 법적 틀이 아니라 신뢰"라는 논점을 유엔 총회에 올려, 다자 AI 규칙에 대한 자국 주장의 기조를 세웠습니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=bRI_Spctt38',
    channel: 'The Straits Times',
    addedAt: '2026-09-28',
  },
  {
    id: 'v107',
    title: '自动驾驶CEO谈AI谨慎部署',
    titleEn: 'Why this driverless car CEO is cautious about letting AI take the wheel',
    titleJa: '自動運転CEOはAI展開の慎重性について語る',
    titleKo: '자율주행 CEO, AI의 신중한 배포를 논하다',
    speaker: 'Gansha Wu',
    speakerTitle: '驭势科技联合创始人兼首席执行官',
    speakerTitleEn: 'Co-founder and CEO of UISEE',
    speakerTitleJa: 'UISEE共同創業者兼最高経営責任者',
    speakerTitleKo: 'UISEE 공동 창립자 겸 최고경영자',
    speakerType: 'industry',
    date: '2026-09-25',
    duration: '06:35',
    summary: '驭势科技CEO吴甘沙强调自动驾驶在繁忙路面部署需谨慎，人工监管至关重要。',
    summaryEn:
      'UISEE CEO Gansha Wu emphasizes caution in autonomous vehicle deployment on busy roads, stressing human supervision is crucial.',
    summaryJa:
      'UISEEのCEO呉甘沙氏は、自動運転が繁忙路面への展開には慎重さが不可欠であり、人的監督が極めて重要であることを強調しています。',
    summaryKo:
      'UISEE CEO Gansha Wu는 혼잡한 도로에서의 자율주행 배포는 신중할 필요가 있으며, 인간의 감시가 매우 중요함을 강조합니다.',
    whyItMatters:
      '驭势科技 CEO 吴甘沙在新加坡 FutureChina 论坛表示，繁忙城市路况仍需人随时接管，自动驾驶应先落地机场等招工难、环境恶劣的场景',
    whyItMattersEn:
      'At the FutureChina forum in Singapore, UISEE CEO Gansha Wu says busy city traffic still needs a human ready to take over, and that autonomous driving should start in hard-to-staff, harsh settings such as airport aprons',
    whyItMattersJa:
      'UISEEのCEO呉甘沙氏はシンガポールのFutureChinaフォーラムで、混雑した都市交通では今も人が即座に運転を引き継げる必要があり、自動運転は空港エプロンなど人手不足で過酷な現場から導入すべきだと述べた',
    whyItMattersKo:
      'UISEE CEO Gansha Wu는 싱가포르 FutureChina 포럼에서 혼잡한 도심 교통에서는 여전히 사람이 즉시 운전을 넘겨받을 수 있어야 하며, 자율주행은 공항 계류장처럼 인력난이 심하고 작업 환경이 열악한 현장부터 도입해야 한다고 밝혔습니다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=qhKr9fAYX4E',
    channel: 'CNA',
    addedAt: '2026-09-27',
  },
  {
    id: 'v108',
    title: '关税压力促制造商加快采纳AI',
    titleEn: 'Tariff fears accelerate AI adoption among Chinese manufacturers',
    titleJa: '関税圧力が製造業者のAI採用加速を促進',
    titleKo: '관세 압력, 제조업체의 AI 채택 가속화',
    speaker: 'Zhou Yuxiang',
    speakerTitle: '黑湖科技创始人兼首席执行官',
    speakerTitleEn: 'Founder and CEO of Black Lake Technologies',
    speakerTitleJa: 'ブラックレイク創業者兼最高経営責任者',
    speakerTitleKo: 'Heihu Technology 창립자 겸 최고경영자',
    speakerType: 'industry',
    date: '2026-09-25',
    duration: '06:19',
    summary:
      '黑湖科技创始人兼CEO周宇翔讨论关税压力如何促使中国制造商加快AI采纳，特别是小企业因成本压力而更快接纳新技术。',
    summaryEn:
      'Zhou Yuxiang, founder and CEO of Black Lake Technologies, discusses how tariff fears are prompting Chinese manufacturers, especially smaller businesses, to accelerate AI adoption to reduce costs and improve competitiveness.',
    summaryJa:
      'ブラックレイク創業者兼CEO周宇翔氏は、関税圧力が中国の製造業者にAI採用の加速を促している方法について論じており、特に小企業がコスト圧力下で新技術をより迅速に採用していることを指摘しています。',
    summaryKo:
      'Heihu Technology 창립자 겸 CEO Zhou Yuxiang은 관세 압력이 중국 제조업체의 AI 채택을 가속화하는 방식, 특히 소규모 기업들이 원가 압력으로 인해 신기술을 더 빠르게 도입하는 현상을 논합니다.',
    whyItMatters:
      '黑湖科技 CEO 周宇翔在新加坡 FutureChina 论坛称，关税担忧让中国中小制造商加快追加 AI 预算，出海设厂时还把 AI 代理一起带进当地市场',
    whyItMattersEn:
      'At the FutureChina forum in Singapore, BlackLake CEO Zhou Yuxiang says tariff fears pushed Chinese SME manufacturers to raise AI budgets faster, and those setting up overseas are taking his AI agents into local markets',
    whyItMattersJa:
      'ブラックレイクのCEO周宇翔氏はシンガポールのFutureChinaフォーラムで、関税への懸念が中国の中小製造業者のAI予算拡大を早めており、海外に拠点を設ける顧客はAIエージェントを現地市場に持ち込んでいると述べた',
    whyItMattersKo:
      'Heihu Technology CEO Zhou Yuxiang은 싱가포르 FutureChina 포럼에서 관세 우려로 중국 중소 제조업체들이 AI 예산을 더 빨리 늘리고 있으며, 해외에 공장을 세우는 고객들이 AI 에이전트를 현지 시장으로 가져가고 있다고 말했습니다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=B9Yt8KEEpH0',
    channel: 'CNA',
    addedAt: '2026-09-27',
  },
  {
    id: 'v106',
    title: '新加坡加拿大能源供应链AI合作',
    titleEn: 'Singapore and Canada on Energy, Supply Chain, and AI',
    titleJa: 'シンガポール・カナダのエネルギー・サプライチェーン・AI協力',
    titleKo: '싱가포르와 캐나다 에너지·공급망·AI 협력',
    speaker: 'Vivian Balakrishnan',
    speakerTitle: '新加坡外交部长',
    speakerTitleEn: 'Minister for Foreign Affairs, Singapore',
    speakerTitleJa: 'シンガポール外交部長',
    speakerTitleKo: '싱가포르 외교부 장관',
    speakerType: 'government',
    date: '2026-09-19',
    duration: '03:09',
    summary: '新加坡与加拿大深化能源、供应链和AI合作，预计数月内敲定协议。外交部长巴拉克里什南访问渥太华后宣布此消息。',
    summaryEn:
      'Singapore and Canada are deepening cooperation in energy, supply chains, and AI, with deals expected within months. FM Vivian Balakrishnan announced this after visiting Ottawa.',
    summaryJa:
      'シンガポールとカナダがエネルギー・サプライチェーン・AI協力を深化させ、数ヶ月以内に協定を確定することが予想されています。外務省（MFA）のバラクリシュナン大臣がオタワを訪問した後、このニュースを発表しました。',
    summaryKo:
      '싱가포르와 캐나다가 에너지, 공급망 및 AI 협력을 심화하며, 수개월 내에 협정을 확정할 것으로 예상됩니다. 외교부(MFA) 장관 발라크리슈난이 오타와를 방문한 후 이 소식을 발표했습니다.',
    whyItMatters: '新加坡把 AI 合作放进能源谈判，想借加拿大减少对中东供应的依赖，协议或数月内落地',
    whyItMattersEn:
      'Singapore incorporates AI cooperation into energy negotiations, seeking to leverage Canada to reduce dependence on Middle East supplies, with the agreement potentially finalized within months.',
    whyItMattersJa:
      'シンガポールがエネルギー交渉にAI協力を盛り込み、カナダを活用して中東への供給依存を減らしたいと考えており、協議は数ヶ月以内に妥結する見通しです。',
    whyItMattersKo:
      '싱가포르가 에너지 협상에 AI 협력을 포함시키면서, 캐나다를 활용하여 중동 에너지 공급에 대한 의존도를 줄이려 하고 있으며, 합의는 수 개월 내에 체결될 것으로 전망됩니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력과 벤치마크',
    youtubeUrl: 'https://www.youtube.com/watch?v=FeXpja-SkYk',
    channel: 'CNA',
    addedAt: '2026-09-20',
  },
  {
    id: 'v104',
    title: '新加坡8月出口劲增46.2%，AI需求强劲',
    titleEn: 'Singapore exports surge 46.2% on-year in August amid AI demand',
    titleJa: 'シンガポール8月輸出が46.2%大幅増加し、AI需要が堅調です。',
    titleKo: '싱가포르 8월 수출 46.2% 급증, AI 수요 강세',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-09-17',
    duration: '07:08',
    summary: '新加坡8月出口同比增长46.2%，由强劲AI需求和低基数驱动。电子产品出口激增131%，为主要增长动力。',
    summaryEn:
      "Singapore's exports grew 46.2% year-on-year in August, driven by strong AI demand and a low base effect. Electronic exports surged 131%, becoming the main growth driver.",
    summaryJa:
      'シンガポール8月の輸出は前年同月比で46.2%増加し、堅調なAI需要と低い基数に支えられました。電子製品輸出は131%激増し、主要な成長ドライバーとなっています。',
    summaryKo:
      '싱가포르의 8월 수출이 전년 대비 46.2% 증가했으며, 강한 AI 수요와 낮은 기저효과에 의해 견인되었습니다. 전자 제품 수출은 131% 급증하여 주요 성장 동력이 되었습니다.',
    whyItMatters: '电子出口连涨 12 个月、8 月暴增 131%，新加坡增长引擎已系于全球 AI 芯片周期，一旦转向冲击会更大',
    whyItMattersEn:
      "Electronics exports have posted 12 consecutive months of growth, with August surging 131%; Singapore's growth engine is now tied to the global AI chip cycle, and the impact from any reversal will be even greater.",
    whyItMattersJa:
      '電子部品輸出が 12 ヶ月連続で上昇し、8 月には 131% の増加を記録しており、シンガポールの成長エンジンは既に世界的な AI チップサイクルと結びついています。一度転向すれば、その衝撃はさらに大きくなるでしょう。',
    whyItMattersKo:
      '전자 수출이 12개월 연속 증가하고 8월에는 131% 급증했으며, 싱가포르의 성장 엔진은 이미 글로벌 AI 칩 주기에 결부되어 있으며, 한 번 방향이 바뀌면 충격은 훨씬 더 클 것입니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=7sCGAc1fljY',
    channel: 'CNA',
    addedAt: '2026-09-18',
  },
  {
    id: 'v105',
    title: '新加坡 AI Xchange 平台助企业共享 AI 应用经验',
    titleEn: 'New SG AI Xchange platform helps firms share lessons on adopting and scaling AI',
    titleJa: 'シンガポール AI Xchange プラットフォームが企業の AI 活用経験の共有を支援しています。',
    titleKo: '싱가포르 AI Xchange 플랫폼, 기업의 AI 응용 경험 공유 지원',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-09-17',
    duration: '02:50',
    summary:
      '新加坡推出 SG AI Xchange 平台，帮助企业分享 AI 采纳经验。经济发展局旨在通过连接全球和本地参与者来建设新加坡的 AI 生态。',
    summaryEn:
      "A new Singapore platform, SG AI Xchange, helps companies share lessons on adopting AI. The Economic Development Board aims to strengthen Singapore's AI ecosystem by connecting global and local players.",
    summaryJa:
      'シンガポールは SG AI Xchange プラットフォームを導入し、企業の AI 導入経験の共有を支援しています。経済開発庁（EDB）は、グローバルおよびローカルの参加者をつなぐことでシンガポールの AI エコシステムの構築を目指しています。',
    summaryKo:
      '싱가포르가 SG AI Xchange 플랫폼을 출시해 기업들이 AI 채택 경험을 공유하도록 지원합니다. 경제개발청（EDB）은 글로벌 및 현지 참여자를 연결하여 싱가포르의 AI 생태계를 구축하는 것을 목표로 합니다.',
    whyItMatters:
      '近 100 家 AI 卓越中心两年来各自为战，经济发展局今年才推出 SG AI Xchange 补上经验共享这块拼图，说明新加坡 AI 生态扩散仍需政府搭桥',
    whyItMattersEn:
      "Nearly 100 AI centres of excellence have operated independently over the past two years; only this year did the Economic Development Board(EDB) launch SG AI Xchange to fill the gap in experience sharing, showing that Singapore's AI ecosystem still needs government to build bridges.",
    whyItMattersJa:
      'ほぼ 100 の AI エクセレンスセンターが過去 2 年間、各々単独で活動を進めてきており、経済開発庁（EDB）は今年初めて SG AI Xchange をローンチして、経験共有というこの重要なピースを補いました。これはシンガポールの AI エコシステムの拡散が依然として政府による橋渡しを必要としていることを示しています。',
    whyItMattersKo:
      '거의 100개의 AI 우수 센터가 지난 2년간 제각각 진행되어 왔으며, 경제개발청（EDB）이 올해에야 SG AI Xchange를 출범시켜 경험 공유라는 퍼즐 조각을 채웠다는 것은 싱가포르의 AI 생태계 확산이 여전히 정부의 다리 역할을 필요로 함을 보여줍니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=E0sal2-i1Wo',
    channel: 'CNA',
    addedAt: '2026-09-18',
  },
  {
    id: 'v099',
    title: '新加坡启动200余门AI培训课程',
    titleEn: 'Singapore launches over 200 AI training courses',
    titleJa: 'シンガポール、200 以上の AI 研修講座を開始',
    titleKo: '싱가포르, 200개 이상 AI 교육과정 출범',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-09-16',
    duration: '04:26',
    summary: '新加坡推出200多门AI课程，符合条件者可获6个月免费AI工具订阅。',
    summaryEn:
      'Singapore launches over 200 AI courses with free six-month premium AI tool access for eligible participants through the new Skills and Workforce Development Agency.',
    summaryJa:
      'シンガポールが 200 以上の AI 講座を開始し、条件を満たす人は 6 か月間の AI ツール無料購読を受けられます。',
    summaryKo:
      '싱가포르가 200개 이상의 AI 과정을 출시했으며, 자격 요건을 갖춘 자는 6개월간 무료 AI 도구 구독을 지원받을 수 있습니다.',
    whyItMatters: 'SWDA 新设并补贴 6 个月 AI 工具订阅，政府角色由教技能扩展为直接为工具买单',
    whyItMattersEn:
      'SWDA establishes and subsidizes 6-month AI tool subscriptions; government role expands from teaching skills to directly paying for tools',
    whyItMattersJa:
      'SWDA は 6 か月間の AI ツール購読を新規設置し補助します。政府の役割はスキル教育からツール購入費用の直接負担へと拡大しています。',
    whyItMattersKo:
      'SWDA가 AI 도구 구독을 6개월간 신설하고 보조금을 지급함으로써 정부 역할이 기술 훈련 제공에서 도구 비용 직접 지원으로 확대됨',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=EffrDLkW6To',
    channel: 'CNA',
    addedAt: '2026-09-17',
  },
  {
    id: 'v100',
    title: 'Databricks投资超3.5亿美元，新加坡员工翻倍',
    titleEn: 'Databricks to invest over US$350m, double Singapore workforce',
    titleJa: 'Databricks、シンガポールに 3.5 億米ドル超を投資へ、従業員数を倍増',
    titleKo: 'Databricks, 싱가포르에 3.5억 달러 이상 투자 계획, 인력 두 배로 확대',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-09-16',
    duration: '10:47',
    summary: 'Databricks向新加坡投资超3.5亿美元，三年内员工数翻倍至500多人，并向20000人提供AI数据技能培训。',
    summaryEn:
      'Databricks will invest over US$350 million in Singapore over three years, doubling its workforce to over 500 employees and supporting AI and data skills training for 20,000 people.',
    summaryJa:
      'Databricks はシンガポールに 3.5 億米ドル超を投資し、3 年以内に従業員数を 500 人以上へ倍増させ、2 万人に AI・データスキル研修を提供する計画です。',
    summaryKo:
      'Databricks는 싱가포르에 3.5억 달러 이상을 투자해 3년 내 직원 수를 500명 이상으로 두 배 늘리고, 2만 명에게 AI·데이터 기술 교육을 제공할 계획입니다.',
    whyItMatters: '3.5 亿美元砸下去,新增岗位不到 300 个,新加坡这轮 AI 招商拼的是资本规模和培训覆盖面',
    whyItMattersEn:
      "$350 million deployed, fewer than 300 new jobs created; Singapore's AI investment push competes on capital scale and training coverage",
    whyItMattersJa:
      '3.5 億米ドルの投資に対して新規雇用は 300 人未満です。シンガポールのこのラウンドの AI 招致活動では、資本規模と研修カバレッジが競争の焦点になっています。',
    whyItMattersKo:
      '3.5억 미국 달러가 투자되었으나 신규 일자리는 300개 미만이며, 싱가포르의 이번 AI 인재 유치는 자본 규모와 훈련 커버리지를 중심으로 경쟁',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=ULDyznpcm8M',
    channel: 'CNA',
    addedAt: '2026-09-17',
  },
  {
    id: 'v101',
    title: '谷歌云在新加坡扩大AI人才招聘',
    titleEn: 'Google Cloud expands AI talent hiring in Singapore',
    titleJa: 'Google Cloud、シンガポールで AI 人材採用を拡大',
    titleKo: '구글 클라우드, 싱가포르에서 AI 인재 채용 확대',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-09-16',
    duration: '02:33',
    summary: '谷歌云在新加坡扩建工程中心，招聘更多AI人才开发AI解决方案。',
    summaryEn:
      'Google Cloud expands its engineering centre in Singapore to hire more AI talent for developing AI solutions.',
    summaryJa:
      'Google Cloudがシンガポールでエンジニアリングセンターを拡張し、より多くのAI人材を採用してAIソリューションを開発しています。',
    summaryKo:
      '구글 클라우드가 싱가포르에서 엔지니어링 센터를 확대하여 더 많은 AI 인재를 채용하고 AI 솔루션을 개발합니다.',
    whyItMatters: '谷歌云在新加坡扩大工程中心招聘凸显该国从区域总部升级为 AI 研发基地，但也加剧与本地企业的人才争夺',
    whyItMattersEn:
      "Google Cloud's expansion of engineering center hiring in Singapore underscores the country's upgrade from regional hub to AI research and development base, but also intensifies talent competition with local enterprises",
    whyItMattersJa:
      'Google Cloud のシンガポール工学センター採用拡大は、同国が地域本部から AI 研究開発基地へアップグレードされていることを浮き彫りにしています。しかし、これはローカル企業との人材確保競争も激化させています。',
    whyItMattersKo:
      '구글 클라우드가 싱가포르에서 엔지니어링 센터 채용을 확대함으로써 싱가포르가 지역 본사에서 AI 연구개발 기지로 격상되는 것을 드러내면서도, 현지 기업과의 인재 쟁탈을 심화시킴',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=6TDreHEuLRE',
    channel: 'CNA',
    addedAt: '2026-09-17',
  },
  {
    id: 'v102',
    title: '200多个AI技能课程推出，学生获免费工具',
    titleEn: '200+ AI courses launched with free student subscriptions',
    titleJa: '200 以上の AI 講座を開始、学生に無料ツールを提供',
    titleKo: '200개 이상 AI 과정 출시, 학생에게 무료 도구 제공',
    speaker: 'The Straits Times',
    speakerTitle: '海峡时报报道',
    speakerTitleEn: 'The Straits Times report',
    speakerTitleJa: 'ストレーツ・タイムズの報道',
    speakerTitleKo: '스트레이츠 타임즈 보도',
    speakerType: 'industry',
    date: '2026-09-16',
    duration: '01:03',
    summary: '新加坡推出200多个AI课程，涵盖工作生产力和业务转型。符合条件的18岁以上公民获6个月免费AI工具订阅。',
    summaryEn:
      'Singapore launched over 200 AI SkillsFuture courses covering workplace productivity and business transformation. Eligible citizens age 18+ receive six-month complimentary subscriptions.',
    summaryJa:
      'シンガポールが 200 以上の AI 講座を開始し、職場の生産性とビジネス変革をカバーしています。条件を満たす 18 歳以上の市民は 6 か月間の AI ツール無料購読を受けられます。',
    summaryKo:
      '싱가포르가 200개 이상의 AI 과정을 출시했으며, 업무 생산성과 사업 전환을 다룹니다. 자격 요건을 갖춘 18세 이상 시민은 6개월간 무료 AI 도구 구독을 지원받을 수 있습니다.',
    whyItMatters: 'SWDA 向 18 岁以上公民普发 6 个月 AI 工具补贴，新加坡的 AI 竞争策略从抢人才转向全民普及',
    whyItMattersEn:
      "SWDA universally distributes 6-month AI tool subsidies to citizens aged 18 and above; Singapore's AI competitive strategy shifts from competing for talent to universal adoption",
    whyItMattersJa:
      'SWDA は 18 歳以上の市民に 6 か月間の AI ツール補助金を広く配布しています。シンガポールの AI 競争戦略は、人材争奪から国民全体への普及へとシフトしています。',
    whyItMattersKo:
      'SWDA가 18세 이상 시민에게 6개월 AI 도구 보조금을 광범위하게 지급하면서 싱가포르의 AI 경쟁 전략이 인재 확보에서 전국민 보급으로 전환',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=NYNjgj1BIbA',
    channel: 'The Straits Times',
    addedAt: '2026-09-17',
  },
  {
    id: 'v103',
    title: 'AIAP基础课程：AI工程师入门',
    titleEn: 'First Steps to AI Engineering with AIAP',
    titleJa: 'AIAP 基礎コース：AI エンジニアへの第一歩',
    titleKo: 'AIAP 기초 과정: AI 엔지니어 입문',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-09-15',
    duration: '01:13',
    summary: 'AIAP基础课程是6个月自学项目，教授AI基础技能，为学徒计划做准备。',
    summaryEn:
      'AIAP Foundation is a 6-month, self-paced online programme designed to teach applied AI foundational skills and prepare students for the AI Apprenticeship Programme.',
    summaryJa:
      'AIAP 基礎コースは 6 か月間の自習プログラムで、AI の基礎スキルを教え、見習いプログラムへの準備をします。',
    summaryKo:
      'AIAP 기초 과정은 6개월간의 자기주도 학습 프로젝트로, AI 기초 기술을 가르치며 도제 프로그램을 준비합니다.',
    whyItMatters:
      'AI Singapore 靠 6 个月带补贴的自学班把 AIAP 学徒计划的门槛降到只需基础 Python，人才漏斗正从筛选转向自建',
    whyItMattersEn:
      'AI Singapore leverages 6-month subsidised self-study classes to lower AIAP apprenticeship programme entry barriers to requiring only basic Python; the talent funnel shifts from screening to in-house development',
    whyItMattersJa:
      'AI Singapore は 6 か月間の補助付き自習クラスを活用して、AIAP 見習いプログラムのハードルを基本的な Python のみの習得に引き下げています。人材ファネルは採用選別から自己構築へとシフトしています。',
    whyItMattersKo:
      'AI Singapore가 6개월 보조금 지원 자습 과정으로 AIAP 견습 프로그램의 진입 장벽을 기초 Python 수준으로 낮추면서 인재 흐름이 선발에서 자체 양성으로 전환되고 있음',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=yo3Ycx8TM28',
    channel: 'AI Singapore',
    addedAt: '2026-09-17',
  },
  {
    id: 'v098',
    title: '智能体 AI：企业加大 AI 应用，更多新加坡员工开始管理机器人',
    titleEn: 'Agentic AI: More Singapore workers managing bots as firms ramp up AI uses',
    titleJa: 'エージェント型 AI：企業の AI 活用拡大で、ボットを管理するシンガポールの従業員が増加',
    titleKo: '에이전틱 AI: 기업의 AI 활용 확대로 봇을 관리하는 싱가포르 근로자 증가',
    speaker: 'Germaine Wong',
    speakerTitle: '记者',
    speakerTitleEn: 'Reporter',
    speakerTitleJa: '記者',
    speakerTitleKo: '기자',
    speakerType: 'industry',
    date: '2026-09-13',
    duration: '02:51',
    summary:
      '随着企业加大智能体 AI 的使用，新加坡有更多员工转而负责管理 AI 机器人。生产力有所提升，但对初级员工的影响令人担忧。',
    summaryEn:
      'As companies increasingly adopt agentic AI, more Singapore workers are taking on roles managing AI bots. While productivity gains are evident, there are concerns about the impact on junior employees.',
    summaryJa:
      '企業がAI利用を拡大するにつれて、シンガポールではAIロボット管理業務に従事する従業員が増えています。この動きは生産性の向上をもたらしていますが、初級職員への影響が懸念されています。',
    summaryKo:
      '기업들이 AI 활용을 늘리면서 싱가포르에서는 AI 로봇 관리 업무에 종사하는 직원이 증가하고 있습니다. 이는 생산성 향상을 가져오지만, 초급 직원들에 미치는 영향이 우려됩니다.',
    whyItMatters: 'CNA 报道的 AI 机器人管理岗位增多，说明新加坡正拿初级员工的上升通道换取 AI 生产力提升',
    whyItMattersEn:
      "CNA's reporting on the rise in AI robot management positions indicates that Singapore is trading junior employees' advancement pathways for AI productivity gains.",
    whyItMattersJa:
      'CNA が報道する AI ロボット管理職の増加は、シンガポールが初級従業員のキャリアアップの機会を AI 生産性の向上と引き換えにしていることを示しています。',
    whyItMattersKo:
      'CNA의 보도에 따르면 AI 로봇 관리 직책이 증가하고 있으며, 이는 싱가포르가 초급 직원의 경력 상승 경로를 AI 생산성 향상으로 대체하고 있다는 것을 나타냅니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=o9J6XmWiER0',
    channel: 'CNA',
    addedAt: '2026-09-14',
  },
  {
    id: 'v097',
    title: '新 AI 门户 BizSG 助企业申请政府补助',
    titleEn: 'AI-powered BizSG portal helps firms find government grants',
    titleJa: '新 AI ポータル BizSG、企業の政府補助金申請を支援',
    titleKo: '새 AI 포털 BizSG, 기업의 정부 보조금 신청 지원',
    speaker: 'Low Yen Ling',
    speakerTitle: '贸易和工业部高级政务部长',
    speakerTitleEn: 'Senior Minister of State for Trade and Industry',
    speakerTitleJa: '貿易産業省上級国務大臣',
    speakerTitleKo: '통상산업부 선임국무장관',
    speakerType: 'government',
    date: '2026-09-11',
    duration: '09:25',
    summary:
      '贸易和工业部高级政务部长 Low Yen Ling 宣布推出新的 AI 门户网站 BizSG，助企业寻找和申请政府补助及支持计划。',
    summaryEn:
      'Senior Minister of State for Trade and Industry Low Yen Ling announces a new AI-powered BizSG portal to help businesses find and apply for government grants and support schemes.',
    summaryJa:
      '貿易産業省上級国務大臣ロー・イェン・リン氏は、企業が政府補助金と支援制度を探して申請するのを助ける新しい AI ポータル BizSG の立ち上げを発表した。',
    summaryKo:
      '통상산업부 선임국무장관 로우 옌 링이 기업의 정부 보조금 및 지원 제도 신청을 돕는 새로운 AI 포털 BizSG의 출범을 발표했다.',
    whyItMatters: 'BizSG 上线暴露新加坡 AI 补助此前卡点是信息分散而非预算不足，政府转向用 AI 工具解决政策触达问题',
    whyItMattersEn:
      "BizSG's launch exposes that the prior bottleneck for Singapore AI subsidies was information fragmentation rather than budget shortage; the government is shifting to using AI tools to address policy outreach challenges.",
    whyItMattersJa:
      'BizSG の公開で、シンガポールの AI 補助金のボトルネックは予算不足ではなく情報の分散にあったことが露わになった。政府は AI ツールで政策の周知という課題を解く方向へ転換している。',
    whyItMattersKo:
      'BizSG 론칭으로 싱가포르 AI 보조금의 이전 병목이 드러났습니다. 문제는 예산 부족이 아니라 정보 분산이었으며, 정부는 정책 전달 문제를 해결하기 위해 AI 도구 활용으로 전환했습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=5VB1zTHd2s0',
    channel: 'CNA',
    addedAt: '2026-09-12',
  },
  {
    id: 'v093',
    title: '新加坡拟推数据中心云服务许可新规',
    titleEn: 'Singapore considers new licensing rules for data centres and cloud services',
    titleJa: 'シンガポール、データセンター向けクラウドサービスライセンス新規制を推進',
    titleKo: '싱가포르, 데이터센터 클라우드 서비스 허가 신규 규칙 추진',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-09-09',
    duration: '03:05',
    summary: '新加坡推进新的数据中心许可规则,要求加强安全措施和应急准备。超过一半的数据中心将受新规影响。',
    summaryEn:
      "Singapore is introducing new licensing rules for data centres and cloud services to enhance security. Over half of the nation's data centres will be subject to the new regulations.",
    summaryJa:
      'シンガポールは新しいデータセンター許可規則を推進しており、セキュリティー対策と緊急対応準備の強化が求められています。データセンターの過半が新規則の影響を受けることになります。',
    summaryKo:
      '싱가포르는 새로운 데이터센터 허가 규칙을 추진하고 있으며 보안 조치 강화와 긴급 대비를 요구하고 있습니다. 절반을 넘는 데이터센터가 새 규칙의 영향을 받을 것입니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=le1IZq60vVM',
    channel: 'CNA',
    addedAt: '2026-09-10',
  },
  {
    id: 'v094',
    title: '新加坡有序扩展数据中心容量',
    titleEn: "Tan Kiat How on Singapore's disciplined data centre growth",
    titleJa: 'シンガポール、データセンター容量を秩序立って拡張',
    titleKo: '싱가포르, 데이터센터 용량을 질서 있게 확대',
    speaker: 'Tan Kiat How',
    speakerTitle: '数码发展及新闻部高级政务部长',
    speakerTitleEn: 'Senior Minister of State for Digital Development and Information, Singapore',
    speakerTitleJa: 'デジタル発展・情報省（MDDI）上級国務大臣',
    speakerTitleKo: '디지털발전정보부(MDDI) 선임국무장관',
    speakerType: 'government',
    date: '2026-09-09',
    duration: '02:02',
    summary: '新加坡将有序增长数据中心容量，强调虽然AI对未来经济至关重要，但不会为扩展而扩展。',
    summaryEn:
      "Tan Kiat How explains Singapore will grow data centre capacity in a disciplined way, emphasizing that while AI is important, expansion won't be pursued for its own sake.",
    summaryJa:
      'シンガポールはデータセンター容量を秩序立って増加させるとしながら、AIが将来の経済に不可欠であるものの、拡張のための拡張は行わないと強調しています。',
    summaryKo:
      '싱가포르는 데이터센터 용량을 질서 있게 증가시킬 것이며, AI가 미래 경제에 매우 중요하다는 점을 인정하면서도 단순히 확대하기 위해 확대하지는 않을 것이라고 강조했습니다.',
    whyItMatters: '国会问答首次挑明数据中心扩张的边界逻辑，土地与能源约束优先于追赶全球集群竞赛',
    whyItMattersEn:
      'Parliament Q&A for the first time clarifies the boundary logic of data centre expansion, prioritizing land and energy constraints over competing in the global cluster race',
    whyItMattersJa:
      '国会での質疑応答がデータセンター拡張の境界ロジックを初めて明確にし、土地とエネルギー制約がグローバルなクラスター競争への追従よりも優先されることが示された',
    whyItMattersKo:
      '국회 문답에서 데이터센터 확장의 경계 논리를 처음 명시했으며, 토지와 에너지 제약이 글로벌 클러스터 경쟁을 추격하는 것을 우선한다',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=jB5W_3t_Utw',
    channel: 'The Straits Times',
    addedAt: '2026-09-10',
  },
  {
    id: 'v095',
    title: 'OpenAI 前沿工程师职业探讨',
    titleEn: 'Forward Deployed Engineering with OpenAI',
    titleJa: 'OpenAI、先端エンジニア職のキャリア討論',
    titleKo: 'OpenAI 첨단 엔지니어 커리어 논의',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-09-09',
    duration: '01:45',
    summary: '探讨前沿部署工程师这一新兴职位的角色特征和所需技能。',
    summaryEn:
      'The meetup explores Forward Deployed Engineering as an emerging role, featuring OpenAI speakers discussing what the role entails and necessary skills.',
    summaryJa: '最先端デプロイメントエンジニアという新興職位の役割特性と必要スキルについて探討しています。',
    summaryKo: '첨단 배포 엔지니어라는 신흥 직책의 역할 특성과 필요한 기술을 논의합니다.',
    whyItMatters: 'AI Singapore 拆解 OpenAI 前沿部署工程师技能画像，本地对这类新兴角色仍无自有定义',
    whyItMattersEn:
      "AI Singapore deconstructs the competency profile of OpenAI's frontier deployment engineers, yet the local market still lacks its own definition for such emerging roles",
    whyItMattersJa:
      'AI Singaporeが、OpenAIの最先端デプロイメント・エンジニアのスキルプロファイルを分析し、シンガポールではこの種の新興職に対してまだ独自の定義がない',
    whyItMattersKo:
      'AI Singapore가 OpenAI의 최첨단 배포 엔지니어 기술 프로필을 분석했으나, 싱가포르에서는 이런 신흥 역할에 대한 자체 정의가 여전히 없다',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=mpGAidoiYIo',
    channel: 'AI Singapore',
    addedAt: '2026-09-10',
  },
  {
    id: 'v096',
    title: '主队学院用AI强化警官培训',
    titleEn: 'Home Team Academy enhances officer training with AI tools',
    titleJa: 'ホームチームアカデミーはAIを活用して警察官訓練を強化しています',
    titleKo: '주대 학원이 AI로 경찰관 훈련 강화',
    speaker: 'Home Team Academy',
    speakerTitle: '新加坡主队培训学院',
    speakerTitleEn: "Singapore's home team training academy",
    speakerTitleJa: 'シンガポール・ホームチーム訓練アカデミー',
    speakerTitleKo: '싱가포르 주대 훈련 학원',
    speakerType: 'government',
    date: '2026-09-08',
    duration: '02:44',
    summary: '主队学院推出AI学习工具和虚拟射击场以强化警官培训。',
    summaryEn:
      'Home Team Academy is introducing AI-powered learning tools and virtual shooting ranges to enhance officer training for complex operations.',
    summaryJa: 'ホームチームアカデミーはAI学習ツールと仮想射撃場を導入し、警察官訓練を強化しました。',
    summaryKo: '주대 학원이 경찰관 훈련을 강화하기 위해 AI 학습 도구와 가상 사격장을 도입했습니다.',
    whyItMatters: '主队学院引入 AI 培训工具和虚拟靶场，显示新加坡 AI 应用已从产业政策延伸至警队等治安一线',
    whyItMattersEn:
      "The Police Academy introduces AI training tools and virtual firing ranges, demonstrating that Singapore's AI applications have extended from industrial policy to front-line law enforcement and public security",
    whyItMattersJa:
      'ホームティーム・アカデミーがAI訓練ツールとバーチャル射撃場を導入し、シンガポールのAI応用が産業政策から警察等の治安最前線へと拡大したことを示している',
    whyItMattersKo:
      '홈팀 아카데미가 AI 교육 도구와 가상 훈련장을 도입했으며, 싱가포르 AI 응용이 산업정책에서 경찰 등 치안 현장까지 확대되고 있음을 보여준다',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=m1deRamGPbI',
    channel: 'CNA',
    addedAt: '2026-09-10',
  },
  {
    id: 'v089',
    title: '新加坡监狱署启动机器人试验',
    titleEn: 'Robot Trials in Prison',
    titleJa: 'シンガポール監獄局がロボット試験を開始',
    titleKo: '싱가포르 교도소 로봇 시범 사업 개시',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-09-03',
    duration: '02:42',
    summary: '新加坡监狱署试验 AI 机器人，用于囚犯监督和应急响应。',
    summaryEn: 'Singapore prisons are testing AI-powered robots for inmate supervision and incident response.',
    summaryJa: 'シンガポール監獄はAIロボット試験を実施しており、受刑者監視と緊急対応に用いられています。',
    summaryKo: '싱가포르 교도소는 수감자 감시 및 긴급 대응을 위해 AI 로봇 시범을 진행합니다.',
    whyItMatters: '500 公斤机器人进驻监狱执勤，新加坡把 AI 试验首次推进到监禁与强制力一线',
    whyItMattersEn:
      '500-kilogram robot deployed to prison duty; Singapore advances AI pilot to the front line of incarceration and coercive force for the first time',
    whyItMattersJa:
      '500kg ロボット、シンガポール監獄勤務に配置——シンガポールが初めてAI試験を監禁・強制力の最前線に推し進める',
    whyItMattersKo:
      '500킬로그램 로봇이 감옥에 배치되어 근무하고 있으며, 싱가포르가 AI 시험을 처음으로 투옥과 강제력의 최전선으로 추진했다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=-vdqbrcUDRI',
    channel: 'CNA',
    addedAt: '2026-09-04',
  },
  {
    id: 'v090',
    title: '新加坡酒店获补助采用AI礼宾方案',
    titleEn: 'Singapore hotels to access grants for AI concierge solutions',
    titleJa: 'シンガポールのホテル、補助金でAIコンシェルジュを導入へ',
    titleKo: '싱가포르 호텔, AI 콘시어지 방안 도입 지원금 획득',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-09-03',
    duration: '02:36',
    summary: '新加坡酒店可获补助采用AI礼宾方案，处理日常任务以解决人手短缺。',
    summaryEn:
      'Hotels can access productivity grants to adopt AI concierge solutions for handling routine guest tasks. This aims to address manpower crunch and free up staff for guest engagement.',
    summaryJa:
      'シンガポールのホテルは補助金を受けてAIコンシェルジュソリューションを採用でき、日常業務を処理して人手不足を解決できます。',
    summaryKo:
      '싱가포르 호텔은 AI 콘시어지 방안 도입 지원금을 받을 수 있으며, 일상 업무를 처리하여 인력 부족 문제를 해결합니다.',
    whyItMatters: '新加坡用补助换酒店采纳 AI 礼宾解决缺工，这套补贴换技术的路径可能扩散到更多劳动密集型服务业',
    whyItMattersEn:
      'Singapore uses subsidies to incentivize hotels to adopt AI concierge to address staff shortages; this subsidy-for-technology pathway may spread to more labour-intensive service industries',
    whyItMattersJa:
      'シンガポール、補助金を使ってホテルに AI コンシェルジの採用を促し、人手不足を解決——この「補助金で技術を買う」モデルはさらに多くの労働集約的なサービス業に拡大する可能性',
    whyItMattersKo:
      '싱가포르가 보조금을 사용하여 호텔이 AI 컨시어지를 채택하도록 유도하고 인력 부족을 해결하고 있으며, 이러한 보조금-기술 교환 방식이 더 많은 노동집약형 서비스업으로 확산될 수 있다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=24eLQSN_s7E',
    channel: 'CNA',
    addedAt: '2026-09-04',
  },
  {
    id: 'v091',
    title: '新加坡监狱署试用自主安保机器人',
    titleEn: 'Singapore Prison Service trials autonomous security robot',
    titleJa: 'シンガポール監獄局が自律型セキュリティロボットを試用',
    titleKo: '싱가포르 교도소 당국, 자율형 보안 로봇 시범 운영',
    speaker: 'The Straits Times',
    speakerTitle: '海峡时报报道',
    speakerTitleEn: 'The Straits Times report',
    speakerTitleJa: 'ストレイツ・タイムズの報道',
    speakerTitleKo: '스트레이츠 타임스 보도',
    speakerType: 'industry',
    date: '2026-09-03',
    duration: '00:51',
    summary: '新加坡监狱署与 HTX 合作开发 PROTECT 机器人，将于 10 月起进行为期三个月的自主巡逻试验。',
    summaryEn:
      'Singapore Prison Service and HTX jointly developed PROTECT, a 510kg autonomous robot equipped with pepper spray capability, for a three-month trial starting October.',
    summaryJa:
      'シンガポール監獄局はHTXと協力してPROTECTロボットを開発し、10月から3ヶ月間の自律パトロール試験を実施します。',
    summaryKo:
      '싱가포르 교도소 당국은 HTX와 협력하여 PROTECT 로봇을 개발했으며, 10월부터 3개월간의 자율 순찰 시범을 실시할 예정입니다.',
    whyItMatters:
      'HTX 让机器人首次自主用胡椒喷雾应对监狱骚乱，为新加坡公共部门自主用武定下先例，三个月试验期将检验能否推广',
    whyItMattersEn:
      "HTX allows robot to autonomously use pepper spray against prison unrest for the first time, setting a precedent for Singapore's public sector autonomous use of force; a three-month pilot period will test whether it can be scaled up",
    whyItMattersJa:
      'HTX、ロボットが初めてペッパースプレーを自主的に使って獄中騒乱に対応——シンガポール公共部門の自主的武力使用に先例を示し、3ヶ月の試験期間が推進の可能性を検証',
    whyItMattersKo:
      'HTX가 로봇으로 하여금 처음으로 자율적으로 페퍼 스프레이를 사용해 감옥 소동에 대응하도록 했으며, 이는 싱가포르 공공부문의 자율적 무력 사용을 위한 선례를 세우는 것이고, 3개월 시험 기간이 확대 가능성을 검증할 것이다',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=GqIq7cJkJPg',
    channel: 'The Straits Times',
    addedAt: '2026-09-04',
  },
  {
    id: 'v092',
    title: '东盟AI就绪计划',
    titleEn: 'Building an AI-Ready ASEAN',
    titleJa: 'AI Ready ASEAN計画',
    titleKo: 'AI Ready ASEAN',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-08-31',
    duration: '02:14',
    summary: 'AI Ready ASEAN通过Master Trainers项目，为东盟550万公民传授AI知识和应用技能。',
    summaryEn:
      'AI Ready ASEAN, supported by Google.org and implemented locally by AI Singapore, trains Master Trainers to equip ASEAN citizens with AI literacy and responsible AI knowledge.',
    summaryJa:
      'AI Ready ASEANはMaster Trainersプロジェクトを通じて、ASEAN550万市民にAI知識と応用スキルを教えています。',
    summaryKo:
      'AI Ready ASEAN은 Master Trainers 프로그램을 통해 ASEAN 550만 시민에게 AI 지식 및 응용 기술을 교육합니다.',
    whyItMatters:
      'AI Ready ASEAN 计划 2026 年前培训 550 万人，如今只剩四个月，新加坡执行方 AI Singapore 的完成进度尚未公开',
    whyItMattersEn:
      "AI Ready ASEAN plan to train 5.5 million people by 2026; with four months remaining, Singapore's implementing agency AI Singapore has yet to publicly release completion progress",
    whyItMattersJa:
      'AI Ready ASEAN計画は2026年までに550万人を育成する予定だが、現在あと4ヶ月しか残っていない。シンガポール実行機関の AI Singapore の進捗状況はまだ公開されていない',
    whyItMattersKo:
      'AI Ready ASEAN 계획은 2026년 이전에 550만 명을 훈련하기로 했으나, 현재 단 4개월이 남았으며, 싱가포르 실행 기관인 AI Singapore의 완성 진도는 아직 공개되지 않았다',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=B1eJ_A1U7og',
    channel: 'AI Singapore',
    addedAt: '2026-09-04',
  },
  {
    id: 'v088',
    title: '新加坡加强知识产权框架应对AI',
    titleEn: 'Singapore strengthens IP framework amid AI rise',
    titleJa: 'シンガポール、AI対応のため知識財産枠組みを強化しています。',
    titleKo: '싱가포르, 인공지능 대응 지적재산권 체계 강화',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-08-26',
    duration: '10:50',
    summary:
      '新加坡审视知识产权框架，AI带来版权、专利和所有权问题。政府征求公众意见，探讨版权作品用于AI训练和AI创作的认可问题。',
    summaryEn:
      'Singapore examines its IP framework as AI raises copyright and patent questions. The government seeks public feedback on using copyrighted works to train AI and recognizing AI-assisted creators.',
    summaryJa:
      'シンガポール、知識財産枠組みを審視しています。AIは著作権、特許、所有権に関する問題をもたらしています。政府は公衆の意見を求め、著作権作品のAI訓練およびAI創作への利用に関する認可問題を検討しています。',
    summaryKo:
      '싱가포르는 지적재산권 체계를 검토하고 있습니다. AI는 저작권, 특허, 소유권 문제를 야기합니다. 정부는 대중의 의견을 구하고 있으며, 저작권 작품의 AI 훈련 사용과 AI 생성물의 인정 문제에 대해 논의하고 있습니다.',
    whyItMatters: 'IPOS 以提示充分程度界定 AI 作品版权归属，抢在诉讼空白期立规，有望成为区域先例',
    whyItMattersEn:
      'IPOS defines copyright ownership of AI works based on the sufficiency of prompts, establishing regulations ahead of the litigation gap, with potential to become a regional precedent.',
    whyItMattersJa:
      'IPOSはプロンプトの充分度によってAI作品の著作権帰属を界定し、訴訟の空白期間に先制的に規則を立てることで、地域の先例となることが見込まれています。',
    whyItMattersKo:
      'IPOS는 프롬프트 충분도에 따라 AI 작품의 저작권 귀속을 정의하고, 소송 공백기를 선점하여 규정을 수립함으로써 지역 선례가 될 것으로 전망된다',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=nh2H8fmT5ss',
    channel: 'CNA',
    addedAt: '2026-08-31',
  },
  {
    id: 'v085',
    title: '新型医疗AI平台自动化流程',
    titleEn: 'New AI platform automates healthcare workflows for patient care',
    titleJa: '新型医療AIプラットフォームのプロセス自動化',
    titleKo: '신형 의료 AI 플랫폼의 프로세스 자동화',
    speaker: 'Nadine Yeam',
    speakerTitle: '记者',
    speakerTitleEn: 'Reporter',
    speakerTitleJa: '記者',
    speakerTitleKo: '기자',
    speakerType: 'industry',
    date: '2026-08-24',
    duration: '02:27',
    summary: '新加坡推出医疗AI平台自动化医护日常任务，使医护人员能专注于患者护理。',
    summaryEn:
      'Singapore is rolling out an agentic AI platform for healthcare to automate routine clinical workflows, enabling healthcare professionals to focus more on patient care.',
    summaryJa:
      'シンガポールは医療AIプラットフォームを導入して医療従事者の日常業務を自動化することで、患者ケアに専念できるようにしています。',
    summaryKo:
      '싱가포르는 의료진의 일상 업무를 자동화하는 의료 AI 플랫폼을 출시하였으며, 이를 통해 의료 인력이 환자 간호에 집중할 수 있도록 하고 있습니다.',
    whyItMatters:
      '医疗一线用 AI 自动化任务，成为新加坡以人力短缺撬动公共服务 AI 落地的样板，但 CNA 报道未见监管问责主体',
    whyItMattersEn:
      "Healthcare frontlines use AI to automate tasks, becoming Singapore's model for leveraging labor shortages to drive public-service AI deployment, yet CNA reporting reveals no identifiable regulatory accountability entity",
    whyItMattersJa:
      '医療第一線がAIを用いた自動化タスクを実行し、シンガポール国が人手不足を活用して公共サービスへのAI導入を推し進める模範ケースとなっていますが、CNA報道では規制監督の責任主体が見当たりません',
    whyItMattersKo:
      '의료 최일선의 AI 자동화 업무가 인력 부족을 활용한 공공 서비스 AI 도입의 싱가포르 모범 사례가 되었지만, CNA 보도에는 규제 책임 주체가 드러나지 않았습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=GInVZhYbMWA',
    channel: 'CNA',
    addedAt: '2026-08-25',
  },
  {
    id: 'v086',
    title: '新加坡拒为非法贸易渠道，总理黄循财说',
    titleEn: 'Singapore will not be illegal trade conduit: PM Wong',
    titleJa: 'シンガポールは違法な貿易ルートとなることを拒否する、とローレンス・ウォン総理は述べました。',
    titleKo: '싱가포르는 불법 무역 경로가 되기를 거부하고 있으며, 총리 황순재가 이를 밝혔습니다.',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-08-23',
    duration: '03:40',
    summary: '黄总理表示新加坡拒绝充当非法贸易渠道，同时讨论AI对劳动力的影响与全球贸易壁垒。',
    summaryEn:
      "PM Wong said Singapore will not be used as a conduit for illegal trade, while addressing AI's impact on the workforce and rising global trade barriers.",
    summaryJa:
      'ローレンス・ウォン総理は、シンガポールが違法な貿易チャネルとして機能することを拒否し、同時にAIが労働力に与える影響とグローバルな貿易障壁について議論することを表明しました。',
    summaryKo:
      '황 총리는 싱가포르가 불법 무역 경로로 기능하기를 거부한다고 표명했으며, 동시에 AI가 노동력에 미치는 영향과 글로벌 무역 장벽에 대해 논의했습니다.',
    whyItMatters:
      '黄循财 8 月 23 日的表态将拒绝违规转运与 AI 冲击就业、全球贸易壁垒并置，凸显新加坡以中立信誉换取 AI 投资的策略正经受考验',
    whyItMattersEn:
      "Lawrence Wong's August 23 statement equates rejecting illegal transshipment with AI's employment impact and global trade barriers, highlighting that Singapore's strategy of trading neutral credibility for AI investment faces a test",
    whyItMattersJa:
      'ローレンス・ウォンの8月23日の発言で、違法な転運拒否とAIが雇用に与える影響、世界的貿易障壁を並列に扱い、シンガポールがニュートラルな信頼を活用してAI投資を獲得する戦略が試験されていることが明らかになっています',
    whyItMattersKo:
      'Lawrence Wong이 8월 23일 성명에서 불법 운송 거절과 AI 고용 충격, 글로벌 무역 장벽을 함께 다루면서, 중립성 신뢰로 AI 투자를 확보하려는 싱가포르 전략이 시험대에 올랐음을 드러냈습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=83k0fwdruQw',
    channel: 'CNA',
    addedAt: '2026-08-25',
  },
  {
    id: 'v087',
    title: '新加坡将自主应对人工智能等技术变化',
    titleEn: 'Singapore to handle gains and risks of tech change on its own terms',
    titleJa: 'シンガポールはAIなどの技術変化に自主的に対応します。',
    titleKo: '싱가포르는 인공지능 등 기술 변화에 주체적으로 대응할 것입니다.',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-08-23',
    duration: '03:58',
    summary: '总理在国庆集会演讲中表示，新加坡将积极把握人工智能等技术的机遇，同时有效管控其带来的风险。',
    summaryEn:
      "At the National Day Rally, PM Wong outlines Singapore's approach to seizing AI opportunities while managing technological disruption.",
    summaryJa:
      '総理は建国記念日の集会での演説で、シンガポールがAIなどの技術がもたらす機会を積極的に活用し、同時にそれがもたらすリスクを効果的に管理・制御することを表明しました。',
    summaryKo:
      '총리는 국경절 행사 연설에서 싱가포르가 인공지능 등 기술이 제공하는 기회를 적극 포착하는 동시에 이러한 기술이 초래하는 위험을 효과적으로 관리할 것이라고 밝혔습니다.',
    whyItMatters: '总理在国庆集会谈 AI，把技术议题纳入国家最高规格议程，却未给出具体政策或预算细节',
    whyItMattersEn:
      "The Prime Minister discusses AI at the National Day rally, elevating the technology issue to the nation's highest-level agenda, yet provides no specific policy or budget details",
    whyItMattersJa:
      '総理が建国記念日集会でAIについて語り、技術課題を国家最高レベルのアジェンダに組み込みましたが、具体的な政策や予算の詳細は示していません',
    whyItMattersKo:
      '총리가 국경일 행사에서 AI에 대해 언급하면서 기술 의제를 국가 최고 수준의 의제에 포함시켰지만, 구체적인 정책이나 예산 세부사항은 제시하지 않았습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=8FMQHTpquaE',
    channel: 'CNA',
    addedAt: '2026-08-25',
  },
  {
    id: 'v084',
    title: 'IMDA 扩大 AI 专业培训，创造科技机遇',
    titleEn: 'AI training for professionals: IMDA expands AI programmes',
    titleJa: 'IMDA、AI専門研修を拡大し、テクノロジー機会を創造',
    titleKo: 'IMDA가 AI 전문 교육을 확대하여 기술 기회를 창조합니다',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-08-20',
    duration: '02:39',
    summary:
      'IMDA 推出新的 AI 培训计划，为律师和专业人士提供升级机会，同时为应届毕业生和中层职业者创造科技职业发展道路。',
    summaryEn:
      'IMDA has expanded AI training programmes for professionals, including new fluency schemes for lawyers and placement initiatives for fresh graduates and mid-career professionals.',
    summaryJa:
      'IMDAは新たなAI研修プログラムを発表し、弁護士および専門職のためのスキルアップ機会を提供しつつ、新卒およびミッドキャリア職業者のためのテクノロジー職業発展の道を創造しています。',
    summaryKo:
      'IMDA가 새로운 AI 교육 프로그램을 출범하여 변호사와 전문가에게 역량 강화 기회를 제공하고, 동시에 신입 졸업생과 중간 경력 전문가에게 기술 경력 발전 경로를 창조합니다.',
    whyItMatters: 'IMDA 培训对象从科技岗位延伸到律师等专业服务业，说明新加坡把 AI 转型压力从技术部门扩散至传统监管行业',
    whyItMattersEn:
      'IMDA training expands from technology roles to professional services like law, showing Singapore is spreading AI transformation pressure from tech departments to traditionally regulated industries',
    whyItMattersJa:
      'IMDAの研修対象が技術職から弁護士などの専門サービス業に拡大し、シンガポールがAI変革の圧力を技術部門から従来の規制業界に拡散させていることを示しています',
    whyItMattersKo:
      'IMDA의 교육 대상이 기술 직무에서 변호사 등 전문 서비스업으로 확대되었으며, 이는 싱가포르가 AI 전환 부담을 기술 부서에서 전통 규제 산업으로 확산시키고 있음을 보여줍니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=SsVgzblqWYQ',
    channel: 'CNA',
    addedAt: '2026-08-21',
  },
  {
    id: 'v083',
    title: '走进 AIAP 面试日',
    titleEn: 'Step Inside AIAP Interview Day',
    titleJa: 'AIAPの面接日へ',
    titleKo: 'AIAP 면접일 속으로',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-08-19',
    duration: '00:56',
    summary: '展示新加坡 AI 学徒计划的面试日流程，包括代码答辩和小组案例分析，重点考察思维方式和解决问题能力。',
    summaryEn:
      'A behind-the-scenes look at the AIAP selection process on interview day, featuring code defense and group case studies that assess how candidates think and tackle real-world AI problems.',
    summaryJa:
      'シンガポールのAIアプレンティスシップ・プログラム（AIAP）の面接日の流れを紹介します。コード面接とグループケース分析を含み、思考方法と問題解決能力を重点的に評価しています。',
    summaryKo:
      '싱가포르 AI 견습생 프로그램의 면접 절차를 보여주며, 코드 디펜스와 팀 사례 분석을 포함하고, 사고방식과 문제해결 능력을 중점적으로 평가하는 방식을 다룹니다.',
    whyItMatters: 'AIAP 面试环节首次公开评审标准 显示新加坡 AI 人才选拔正从学历门槛转向实战思维能力',
    whyItMattersEn:
      "AIAP's interview stage publicly discloses evaluation criteria for the first time, showing Singapore's AI talent selection is shifting from educational qualifications to practical thinking ability",
    whyItMattersJa:
      'AIAPの面接段階が初めて評審基準を公開し、シンガポールのAI人材選抜が学歴要件から実務的思考能力へと転換していることを示しています',
    whyItMattersKo:
      'AIAP 면접 단계에서 처음으로 공개 평가 기준이 제시되었으며, 이는 싱가포르 AI 인재 선발이 학력 기준에서 실전 사고 능력으로 전환되고 있음을 보여줍니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=wZxBx6o6AdU',
    channel: 'AI Singapore',
    addedAt: '2026-08-20',
  },
  {
    id: 'v082',
    title: '沈穆根谈政府AI防范战略',
    titleEn: 'Shanmugam on Harnessing AI for Security',
    titleJa: 'シンボクコン氏が政府のAI防範戦略について語る',
    titleKo: '셴무근, 정부 AI 방어 전략 논의',
    speaker: 'Shanmugam',
    speakerTitle: '新加坡内政部长兼国家安全统筹部长',
    speakerTitleEn: 'Coordinating Minister for National Security and Minister for Home Affairs, Singapore',
    speakerTitleJa: 'シンガポール内務大臣兼国家安全保障統括大臣',
    speakerTitleKo: '싱가포르 내무부 장관 겸 국가안보조정부장관',
    speakerType: 'government',
    date: '2026-08-18',
    duration: '19:01',
    summary: '新加坡需借强治理和精通AI的能力应对不断演变的威胁。',
    summaryEn:
      'Singapore must leverage strong governance and proficient use of AI to stay ahead of evolving AI-enhanced threats.',
    summaryJa:
      'シンガポールは、強力なガバナンスと AI に精通した能力を活用して、絶え間なく進化する脅威に対応する必要があります。',
    summaryKo: '싱가포르는 강력한 거버넌스와 AI 전문성을 바탕으로 지속적으로 진화하는 위협에 대응해야 합니다.',
    whyItMatters: '沈穆根身兼内政部长与国家安全统筹部长表态，显示 AI 治理正从产业政策议题上升为国家安全议题',
    whyItMattersEn:
      'Masagos Zulkifli, concurrently serving as Ministry of Home Affairs(MHA) Minister and National Security Coordination Minister, indicates AI governance is rising from an industrial policy issue to a national security issue',
    whyItMattersJa:
      'シェン・ムーゲンが内務省（MHA）長と国家安全調整長を兼任する発言から、AI治理が産業政策の課題から国家安全保障の課題へと上昇していることが示されています',
    whyItMattersKo:
      '신목근이 내무부（MHA）장관과 국가안보통조부장관을 겸직하면서 AI 거버넌스가 산업 정책 의제에서 국가 안보 의제로 상승하고 있음을 드러냈습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=VzaQgamGli8',
    channel: 'The Straits Times',
    addedAt: '2026-08-19',
  },
  {
    id: 'v081',
    title: '脑细胞数据中心：生物芯片新方案',
    titleEn: 'Brain Cells Power Prototype Data Centre',
    titleJa: '脳細胞データセンター：生物チップの新手法',
    titleKo: '뇌세포 데이터 센터: 바이오칩의 새로운 방안',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-08-15',
    duration: '02:29',
    summary: '新加坡国立大学研究人员开发生物数据中心原型，用脑细胞代替电脑芯片，有望提升能效。',
    summaryEn:
      'Researchers at the National University of Singapore developed a prototype biological data centre powered by brain cells instead of computer chips, with potential for improved energy efficiency.',
    summaryJa:
      'シンガポール国立大学の研究者は、脳細胞によってコンピュータチップを代替する生物データセンター原型を開発しており、エネルギー効率の向上が見込まれています。',
    summaryKo:
      '싱가포르국립대학교 연구원들이 뇌세포로 컴퓨터 칩을 대체하는 생물학적 데이터 센터 프로토타입을 개발했으며, 에너지 효율을 높일 것으로 기대됩니다.',
    whyItMatters:
      '新加坡国立大学生物芯片原型若可规模化，为电网与土地双重受限的新加坡数据中心提供低能耗备选，但离商用尚远',
    whyItMattersEn:
      "Should National University of Singapore's biochip prototype be scalable, it would provide a low-power alternative for Singapore's data centres, constrained by both power grids and land, but commercialization remains distant",
    whyItMattersJa:
      'シンガポール国立大学のバイオチッププロトタイプが規模化可能であれば、電力網と土地の両面で制約を受けるシンガポールのデータセンターに低エネルギー消費の代替案を提供できる可能性がありますが、商用化にはまだ遠いです',
    whyItMattersKo:
      '싱가포르 국립대학교의 생물칩 프로토타입이 규모화할 수 있다면, 전력망과 토지의 이중 제약이 있는 싱가포르 데이터센터에 저에너지 대안을 제공할 수 있지만, 상용화까지는 아직 거리가 있습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=mwISkfdRN4o',
    channel: 'CNA',
    addedAt: '2026-08-18',
  },
  {
    id: 'v080',
    title: '海尼根为何聘用AIAP学员',
    titleEn: 'Why We Hire AIAP Graduates — Heineken',
    titleJa: 'ハイネケンがAIAP学員を採用する理由',
    titleKo: '하이네켄이 AIAP 훈련생을 채용하는 이유',
    speaker: 'Dr. Ralph Ostertag',
    speakerTitle: '首席信息官（亚太）兼全球GenAI实验室主任',
    speakerTitleEn: 'Regional CIO (APAC) and Director, Global GenAI Lab',
    speakerTitleJa: '最高情報責任者（アジア太平洋）兼グローバルGenAI実験室長',
    speakerTitleKo: '최고 정보 책임자(아시아태평양) 겸 글로벌 GenAI 실험실 책임자',
    speakerType: 'industry',
    date: '2026-08-06',
    duration: '01:00',
    summary: '海尼根全球GenAI实验室负责人讲述如何利用AI推动EverGreen 2030战略，及AIAP学员的重要作用。',
    summaryEn:
      "Heineken's Regional CIO discusses how the company is leveraging AI and GenAI Lab to drive its EverGreen 2030 strategy, and the role of AI Apprenticeship Programme graduates in this transformation.",
    summaryJa:
      'ハイネケンのグローバルGenAI実験室の責任者が、AIを活用してEverGreen 2030戦略を推進する方法、およびAIAP学員の重要な役割について説明しています。',
    summaryKo:
      '하이네켄 글로벌 GenAI 실험실 책임자가 AI를 활용하여 EverGreen 2030 전략을 추진하는 방법과 AIAP 훈련생의 중요한 역할에 대해 설명합니다.',
    whyItMatters: 'AIAP 学员打入海尼根全球 GenAI 实验室核心团队，证明新加坡人才管道已切入跨国企业总部级 AI 战略决策',
    whyItMattersEn:
      "AIAP students joining Heineken's global GenAI laboratory core team proves Singapore's talent pipeline has penetrated multinational enterprises' headquarters-level AI strategic decision-making",
    whyItMattersJa:
      'AIAPの学生がハイネケン・グローバルGenAI実験室のコアチームに入り、シンガポールの人材パイプラインが多国籍企業の本社レベルのAI戦略決定に組み込まれていることが証明されています',
    whyItMattersKo:
      'AIAP 학생이 Heineken 글로벌 GenAI 실험실의 핵심 팀에 진입했으며, 이는 싱가포르 인재 파이프라인이 이미 다국적 기업 본부급 AI 전략 의사결정에 포함되고 있음을 증명합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=4hN78mxFW7M',
    channel: 'AI Singapore',
    addedAt: '2026-08-14',
  },
  {
    id: 'v079',
    title: '为什么我们聘用 AIAP 毕业生——SAM 第二部分',
    titleEn: 'Why We Hire AIAP Graduates — SAM Part 2',
    titleJa: 'なぜ私たちはAIAP卒業生を採用するのか——SAM第二部',
    titleKo: 'AIAP 졸업생을 채용하는 이유——SAM 제2부',
    speaker: 'Victor & Ming Wah',
    speakerTitle: 'AI 工程师及资深 AI 经理',
    speakerTitleEn: 'AI Engineer & Senior AI Manager',
    speakerTitleJa: 'AIエンジニアおよびシニアAIマネージャー',
    speakerTitleKo: 'AI 엔지니어 및 수석 AI 매니저',
    speakerType: 'industry',
    date: '2026-07-31',
    duration: '01:00',
    summary:
      'SAM 的 AI 工程师 Victor 和资深 AI 经理 Ming Wah 分享他们在 AI 学徒项目中的经历，以及该项目如何为他们当前的工作做准备。',
    summaryEn:
      'SAM AI engineers Victor and Ming Wah discuss their experience in the AI Apprenticeship Programme and how it prepared them for their current roles in AI engineering.',
    summaryJa:
      'SAMのAIエンジニアであるビクターとシニアAIマネージャーであるミン・ワーが、AI学徒プログラムでの経験と、そのプログラムが現在の職務にどのように役立つかについて共有しています。',
    summaryKo:
      'SAM의 AI 엔지니어 Victor와 수석 AI 매니저 Ming Wah는 AI 견습 프로그램에서의 경험과 이 프로그램이 현재 업무를 위해 어떻게 그들을 준비했는지를 공유합니다.',
    whyItMatters: 'AI Singapore 用雇主证言而非公开就业数据为 AIAP 背书，暴露人才管道成效仍缺乏第三方量化验证',
    whyItMattersEn:
      "AI Singapore endorses AIAP through employer testimonials rather than public employment data, revealing that the talent pipeline's effectiveness still lacks third-party quantitative verification",
    whyItMattersJa:
      'AI Singaporeがオープンな雇用データではなく雇用者の証言を用いてAIAPを推奨し、人材パイプラインの有効性がまだ第三者による定量的検証を欠いていることが明らかになっています',
    whyItMattersKo:
      'AI Singapore이 공개 고용 데이터가 아닌 고용주 증언으로 AIAP을 뒷받침하면서, 인재 파이프라인의 효과가 여전히 제3자 정량 검증을 결여하고 있음이 노출되었습니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=R_EfquZrnHg',
    channel: 'AI Singapore',
    addedAt: '2026-08-03',
  },
  {
    id: 'v075',
    title: '新加坡发布生成式 AI 数据使用新指南',
    titleEn: 'Singapore introduces generative AI guidelines on use of personal data, chatbots',
    titleJa: 'シンガポール、生成 AI の個人データ利用に関する新ガイドラインを発表',
    titleKo: '싱가포르, 생성형 AI 데이터 사용 새로운 지침 공개',
    speaker: 'Aldrina Thirunagaran',
    speakerTitle: 'CNA 记者',
    speakerTitleEn: 'CNA Reporter',
    speakerTitleJa: 'CNA記者',
    speakerTitleKo: 'CNA 기자',
    speakerType: 'industry',
    date: '2026-07-20',
    duration: '10:40',
    summary: '新加坡推出生成式 AI 个人数据使用新指南，旨在帮助企业负责任地采纳 AI 同时建立公众信任。',
    summaryEn:
      'Singapore introduces new guidelines for generative AI use of personal data, aiming to help businesses adopt AI responsibly while building public trust.',
    summaryJa:
      'シンガポールは生成 AI による個人データ利用の新ガイドラインを発表した。企業が AI を責任ある形で導入しつつ、社会からの信頼を築けるよう支援することを狙いとしている。',
    summaryKo:
      '싱가포르는 생성형 AI 개인 데이터 사용 새로운 지침을 도입했으며, 이는 기업이 책임감 있게 AI를 채택하면서 동시에 대중 신뢰를 구축하도록 돕기 위한 것입니다.',
    whyItMatters: 'PDPC 选择发布指南而非修订 PDPA，坐实新加坡以自律代替强制的生成式 AI 治理路线',
    whyItMattersEn:
      "PDPC's choice to issue guidelines rather than amend PDPA confirms Singapore's generative AI governance approach of self-regulation over mandatory enforcement",
    whyItMattersJa:
      'PDPCがPDPAを改正するのではなく指針を発表することを選択し、シンガポールが自主規制を強制に代わらせる生成型AI治理路線を確定しています',
    whyItMattersKo:
      'PDPC가 PDPA 수정이 아닌 지침 발표를 선택하면서, 생성형 AI 규제에서 자율성을 강제보다 우선하는 싱가포르의 기조가 확정되었습니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=fcAW-UsI-6o',
    channel: 'CNA',
    addedAt: '2026-07-28',
  },
  {
    id: 'v076',
    title: '新加坡零售商借鉴中国直播电商与AI工具',
    titleEn: "Singapore retailers take inspiration from China's live commerce, AI tools",
    titleJa: 'シンガポールの小売業者、中国のライブコマースと AI ツールに学ぶ',
    titleKo: '싱가포르 소매상인, 중국 라이브 커머스와 AI 도구 참고',
    speaker: 'Ivy Chok',
    speakerTitle: '记者',
    speakerTitleEn: 'Reporter',
    speakerTitleJa: '記者',
    speakerTitleKo: '기자',
    speakerType: 'industry',
    date: '2026-07-19',
    duration: '03:12',
    summary: '新加坡零售商赴杭州考察直播电商和AI驱动的个性化等快速增长的趋势，随后在业务中实施了相关改变。',
    summaryEn:
      'Singapore retailers visited Hangzhou to study fast-moving trends like live commerce and AI-driven personalisation, and have since implemented changes in their business strategies.',
    summaryJa:
      'シンガポールの小売業者が杭州を訪問し、ライブコマースや AI によるパーソナライゼーションなど急速に広がるトレンドを視察。その後、自社の事業戦略に変更を取り入れています。',
    summaryKo:
      '싱가포르 소매상인들이 항저우로 가 라이브 커머스와 AI 중심의 개인화 등 빠르게 성장하는 추세를 조사한 후, 사업 내에서 관련된 변화를 시행했습니다.',
    whyItMatters:
      '新加坡零售商 2026 年赴杭州取经直播电商与 AI 个性化，暴露本土应用落后于中国实践，倒逼企业先于政策自我进化',
    whyItMattersEn:
      'Singapore retailers visit Hangzhou in 2026 to learn live-commerce and AI personalization best practices, exposing local applications lagging behind Chinese practice and forcing enterprises to evolve ahead of policy',
    whyItMattersJa:
      'シンガポール小売業者が2026年に杭州を訪れてライブコマース配信とAIパーソナライゼーションを学び、国内アプリケーションが中国の実践に遅れていることが明らかになり、企業が政策に先立ってみずからを進化させることを強いられています',
    whyItMattersKo:
      '싱가포르 소매상이 2026년 항저우에서 라이브 커머스와 AI 개인화를 배우면서, 본지 응용이 중국 실전에 뒤떨어져 있음이 노출되었고, 기업들이 정책보다 먼저 자체 진화를 강요받고 있습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=d6ZjSaU0snQ',
    channel: 'CNA',
    addedAt: '2026-07-28',
  },
  {
    id: 'v077',
    title: '新加坡简化建筑机器人监管',
    titleEn: 'Singapore Streamlines Construction Robotics Regulations',
    titleJa: 'シンガポール、建設ロボット規制を簡素化',
    titleKo: '싱가포르, 건설 로봇 규제 간소화',
    speaker: 'Nikhil Khattar',
    speakerTitle: 'CNA记者',
    speakerTitleEn: 'CNA Reporter',
    speakerTitleJa: 'CNA記者',
    speakerTitleKo: 'CNA 기자',
    speakerType: 'industry',
    date: '2026-07-17',
    duration: '03:02',
    summary: '新加坡简化建筑业监管规定，加速机器人技术应用，支持企业扩大试点。',
    summaryEn:
      'Singapore streamlines construction regulations to hasten robotics adoption, supporting firms to scale successful trials and identify trusted technologies.',
    summaryJa:
      'シンガポールは建設業の規制を簡素化し、ロボット技術の応用を加速し、企業が試験的プログラムを拡大するのを支援しています。',
    summaryKo:
      '싱가포르는 건설업 규제 규정을 간소화하여 로봇 기술 적용을 가속화하고, 기업이 파일럿을 확대하도록 지원합니다.',
    whyItMatters:
      '新加坡7月17日将监管简化列为机器人落地的关键杠杆而非资金投入，建筑业试点成败将决定这套打法能否复制到其他缺工行业',
    whyItMattersEn:
      "Singapore on July 17 identifies regulatory simplification as the key lever for robotics deployment rather than funding, with the construction sector pilot's success or failure determining whether this approach can replicate across other labour-short industries",
    whyItMattersJa:
      'シンガポールは7月17日、規制簡素化をロボット導入の重要なレバレッジとして列挙し（資金投入ではなく）、建設業の試験的導入の成否が、このアプローチを他の労働力不足業種に複製できるかを決定することになります',
    whyItMattersKo:
      '싱가포르는 7월 17일 로봇 도입의 핵심 레버리지로 자금 투입이 아닌 규제 간소화를 제시했습니다. 건설업 시범의 성패가 이 전략을 다른 인력 부족 산업으로 복제할 수 있는지를 결정할 것입니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=_Ow8DVCUsC4',
    channel: 'CNA',
    addedAt: '2026-07-28',
  },
  {
    id: 'v078',
    title: 'SAM为何聘用AIAP毕业生',
    titleEn: 'Why SAM Hires AIAP Graduates',
    titleJa: 'SAM がなぜAIAP卒業生を採用するのか',
    titleKo: 'SAM, AIAP 졸업생을 고용하는 이유',
    speaker: 'Peter Lim',
    speakerTitle: 'SAM总裁兼首席执行官',
    speakerTitleEn: 'President and CEO of SAM',
    speakerTitleJa: 'SAM社長兼最高経営責任者',
    speakerTitleKo: 'SAM 회장 겸 최고 경영자',
    speakerType: 'industry',
    date: '2026-07-24',
    duration: '01:00',
    summary: '航空航天和半导体制造商SAM的总裁分享公司如何整合AI及招聘AI人才的标准。',
    summaryEn:
      "Aerospace and semiconductor manufacturer SAM's CEO discusses how the company integrates AI into its business and what he looks for when hiring AI talent.",
    summaryJa:
      '航空宇宙・半導体製造メーカーのSAM社長は、企業がAIを統合し、AI人材を採用するための基準を共有しています。',
    summaryKo:
      '항공우주 및 반도체 제조업체 SAM의 회장이 회사가 AI를 어떻게 통합하고 AI 인재를 채용하는 기준을 공유합니다.',
    whyItMatters:
      'SAM是半导体与航空航天制造商，其对AIAP毕业生的背书证明AI Singapore人才管线已打入硬科技产业而非止步软件业',
    whyItMattersEn:
      "SAM, a semiconductor and aerospace manufacturer, endorses AIAP graduates, proving AI Singapore's talent pipeline has penetrated hard-tech industries rather than remaining confined to software",
    whyItMattersJa:
      'SAMは半導体および航空宇宙製造企業であり、AIAP卒業生に対する推奨がAI Singaporeの人材パイプラインがハードテクノロジー産業に進出し、ソフトウェア業に止まっていないことを証明しています',
    whyItMattersKo:
      'SAM은 반도체 및 항공우주 제조사로, AIAP 졸업생에 대한 지지를 통해 AI Singapore의 인재 파이프라인이 소프트웨어 업종을 넘어 하드테크 산업에 진입했음을 증명합니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=ub3InTQBZBY',
    channel: 'AI Singapore',
    addedAt: '2026-07-28',
  },
  {
    id: 'v074',
    title: 'AI虚假主播在TikTok散布关于新加坡的误导信息',
    titleEn: "The AI 'news anchors' spreading misleading claims about Singapore on TikTok",
    titleJa: 'AI生成の虚偽配信者がTikTok上でシンガポールに関する誤導情報を拡散しています。',
    titleKo: 'AI 생성 가짜 호스트가 TikTok에서 싱가포르에 관한 오도 정보를 유포하고 있습니다.',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerType: 'industry',
    date: '2026-07-17',
    duration: '02:17',
    summary: 'CNA调查发现550多个TikTok视频使用AI生成虚假女性形象传播关于新加坡和马来西亚的虚假或误导信息。',
    summaryEn:
      "CNA's investigation uncovered over 550 TikTok videos using AI-generated female personas, with nearly 9 in 10 spreading false or misleading claims about Singapore and Malaysia.",
    summaryJa:
      'CNAの調査により、550以上のTikTok動画がAIで生成された虚偽の女性像を使用してシンガポールおよびマレーシアに関する虚偽または誤導情報を拡散していることが判明しました。',
    summaryKo:
      'CNA 조사에 따르면 550개 이상의 TikTok 동영상이 AI 생성 가짜 여성 이미지를 사용하여 싱가포르와 말레이시아에 관한 거짓 또는 오도 정보를 퍼뜨리고 있습니다.',
    whyItMatters: '跨境 AI 虚拟主播批量造谣，测试 FICA 与 POFMA 对境外平台、境外行为者的实际管辖力',
    whyItMattersEn:
      "Cross-border AI virtual hosts spreading disinformation in bulk test FICA and POFMA's actual jurisdiction over foreign platforms and foreign actors",
    whyItMattersJa:
      '国境を越えたAIバーチャル主人公が大規模にデマを流し、FICAとPOFMAが国外プラットフォームおよび国外主体に対する実際の管轄権をテストしています',
    whyItMattersKo:
      '국경을 넘는 AI 가상 진행자들의 대량 허위정보 유포가 FICA와 POFMA의 해외 플랫폼 및 해외 행위자에 대한 실질적 관할권을 시험하고 있습니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=x3zh_TenNa4',
    channel: 'CNA',
    addedAt: '2026-07-17',
  },
  {
    id: 'v073',
    title: '新加坡用本地数据训练 AI 医疗模型',
    titleEn: 'Singapore to train AI models using local clinical data, medical guidelines',
    titleJa: 'シンガポール、現地データでAI医療モデルを訓練',
    titleKo: '싱가포르가 현지 데이터로 AI 의료 모형을 훈련합니다.',
    speaker: 'Ong Ye Kung',
    speakerTitle: '新加坡卫生部长',
    speakerTitleEn: 'Minister for Health, Singapore',
    speakerTitleJa: 'シンガポール衛生大臣',
    speakerTitleKo: '싱가포르 보건부 장관',
    speakerType: 'government',
    date: '2026-07-09',
    duration: '03:25',
    summary: '新加坡利用本地临床数据训练 AI 模型用于诊疗，首先关注糖尿病和眼病。',
    summaryEn:
      'Singapore will train AI models on local clinical data for patient diagnosis and treatment, initially focusing on diabetes and eye diseases before healthcare system rollout.',
    summaryJa: 'シンガポールが現地臨床データを活用して診療用のAI医療モデルを訓練し、まず糖尿病と眼病に注目しています。',
    summaryKo:
      '싱가포르는 현지 임상 데이터를 활용하여 진단 및 치료용 AI 모형을 훈련하고 있으며, 먼저 당뇨병과 안질환에 중점을 두고 있습니다.',
    whyItMatters: '新加坡卫生部选糖尿病、眼病做本地数据训练试点，释放医疗 AI 优先本土化而非直接套用跨国模型的信号',
    whyItMattersEn:
      "Singapore's Ministry of Health(MOH) selects diabetes and eye disease for local-data training pilots, signaling that healthcare AI prioritises localisation over directly adopting multinational models",
    whyItMattersJa:
      'シンガポール保健省（MOH）が糖尿病と眼疾患を地元データ訓練の試験的導入として選択し、医療AIが国際的なモデルを直接採用するのではなく、本土化を優先することの信号を発しています',
    whyItMattersKo:
      '싱가포르 보건부（MOH）가 당뇨병과 안질환을 본지 데이터 교육 시범으로 선택했으며, 이는 의료 AI가 다국적 모델을 직접 적용하기보다 본지 기반화를 우선한다는 신호입니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=HiUeGjVJQok',
    channel: 'CNA',
    addedAt: '2026-07-12',
  },
  {
    id: 'v072',
    title: '旅游导游应对AI和社交媒体冲击',
    titleEn: 'Tourist guides adapt as AI and social media reshape travel habits',
    titleJa: '旅行ガイドはAIおよびソーシャルメディアの衝撃に対応しています。',
    titleKo: '여행 가이드의 AI 및 소셜 미디어 충격 대응',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleEn: 'CNA report',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleKo: '아시아 뉴스 방송 보도',
    speakerType: 'industry',
    date: '2026-07-11',
    duration: '03:35',
    summary: '旅客越来越多使用AI生成行程和社交媒体推荐，旅游导游的机会减少，行业被迫创新适应。',
    summaryEn:
      'As travelers increasingly rely on AI-generated itineraries and social media recommendations, tourist guides face fewer opportunities and must innovate to adapt.',
    summaryJa:
      '旅行者がますますAI生成の旅程やソーシャルメディアの推奨を利用するようになり、旅行ガイドの機会が減少し、業界は革新と適応を強いられています。',
    summaryKo:
      '관광객들이 점점 더 많이 AI 생성 여행 일정과 소셜 미디어 추천을 사용하면서 여행 가이드의 기회가 줄어들고 있으며, 업계는 혁신과 적응을 강요받고 있습니다.',
    whyItMatters: 'CNA 报道显示 AI 冲击已从白领岗位蔓延至导游等一线服务业 暴露新加坡技能再培训体系的盲区',
    whyItMattersEn:
      "CNA reporting shows AI impact has spread from white-collar positions to front-line service sectors like tour guiding, exposing blind spots in Singapore's skills retraining system",
    whyItMattersJa:
      'CNA報道はAIの影響がホワイトカラー職からツアーガイドなどの最前線サービス業に拡がっていることを示し、シンガポールのスキル再トレーニングシステムの盲点を露出しています',
    whyItMattersKo:
      'CNA 보도는 AI 충격이 화이트칼라 직무에서 투어 가이드 등 일선 서비스 산업으로 확산되고 있음을 보여주면서, 싱가포르 기술 재교육 체계의 맹점을 노출했습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=REmizQfzHPw',
    channel: 'CNA',
    addedAt: '2026-07-12',
  },
  {
    id: 'v069',
    title: '新加坡与中国应深化AI与能源合作',
    titleEn: 'Singapore and China should deepen AI and energy ties',
    titleJa: 'シンガポールと中国がAIおよびエネルギー協力を深化させるべきです。',
    titleKo: '싱가포르와 중국이 AI 및 에너지 협력을 심화해야 합니다',
    speaker: 'Chee Hong Tat',
    speakerTitle: '新加坡国家发展部长',
    speakerTitleEn: 'Minister for National Development, Singapore',
    speakerTitleJa: 'シンガポール国家開発大臣',
    speakerTitleKo: '싱가포르 국가개발부 장관',
    speakerType: 'government',
    date: '2026-07-06',
    duration: '02:53',
    summary: '国家发展部长徐芳达在新中论坛呼吁两国深化AI应用与能源韧性合作。',
    summaryEn:
      'National Development Minister Chee Hong Tat, speaking at the Singapore-China Forum, calls for deeper bilateral cooperation on AI adoption and energy resilience.',
    summaryJa:
      '国家開発大臣のChee Hong Tatは、シンガポール・中国フォーラムで、AI活用とエネルギー強靭性における両国協力の深化を呼びかけました。',
    summaryKo:
      '국가개발부 장관 Chee Hong Tat은 싱가포르-중국 포럼에서 AI 활용과 에너지 회복력 분야의 양국 협력 심화를 촉구했습니다.',
    whyItMatters: '国家发展部长在新中论坛谈 AI 与能源韧性，暴露电力供给才是新加坡 AI 扩张的真实瓶颈',
    whyItMattersEn:
      "The Ministry of National Development(MND) Minister discusses AI and energy resilience at the Singapore-China Forum, revealing that electricity supply is Singapore's true bottleneck for AI expansion",
    whyItMattersJa:
      '国家開発省（MND）長がシンガポール・中国フォーラムでAIとエネルギー回復力について語り、電力供給がシンガポールのAI拡張の真の瓶頸であることが明らかになっています',
    whyItMattersKo:
      '국가개발부（MND）장관이 싱-중 포럼에서 AI와 에너지 복원력을 언급하면서, 전력 공급이 싱가포르 AI 확장의 실질적 병목임을 드러냈습니다.',
    topic: '国际合作与对标',
    topicEn: 'International Cooperation & Benchmarking',
    topicJa: '国際協力とベンチマーク',
    topicKo: '국제 협력 및 벤치마킹',
    youtubeUrl: 'https://www.youtube.com/watch?v=lKpENb7KPA8',
    channel: 'CNA',
    addedAt: '2026-07-07',
  },
  {
    id: 'v070',
    title: '陈振声谈AI与国防（ST论坛完整版）',
    titleEn: 'Chan Chun Sing on AI in Defence (full ST Forum session)',
    titleJa: 'Chan Chun SingがAIと防衛を語る（STフォーラム完全版）',
    titleKo: 'Chan Chun Sing이 말하는 AI와 국방 (ST 포럼 풀 세션)',
    speaker: 'Chan Chun Sing',
    speakerTitle: '新加坡国防部长',
    speakerTitleEn: 'Minister for Defence, Singapore',
    speakerTitleJa: 'シンガポール国防大臣',
    speakerTitleKo: '싱가포르 국방부장관',
    speakerType: 'government',
    date: '2026-06-26',
    duration: '1:16:34',
    summary: '新加坡国防部长陈振声在ST论坛完整对话中回答AI军事应用、国防开支与包容性等提问。',
    summaryEn:
      "In this full ST Forum dialogue, Singapore's Defence Minister Chan Chun Sing fields questions on AI in the military, defence spending and inclusivity.",
    summaryJa:
      'このSTフォーラム完全版対話で、シンガポール国防大臣のChan Chun Singは、軍事におけるAI、防衛支出、包摂性に関する質問に答えています。',
    summaryKo:
      '이 ST 포럼 전체 대담에서 싱가포르 국방부장관 Chan Chun Sing은 군사 AI 응용, 국방비, 포용성에 관한 질문에 답합니다.',
    whyItMatters: '国防部长陈振声罕见公开谈 AI 军事应用，显示国防安全正式被纳入新加坡 AI 战略话语体系',
    whyItMattersEn:
      "Defence Minister Chan Chun Sing rarely discusses AI military applications publicly, showing that defence security has formally been incorporated into Singapore's AI strategy discourse",
    whyItMattersJa:
      '国防省（MINDEF）長チャン・チュンシンが珍しくAIの軍事応用について公開で語り、防衛安全保障が正式にシンガポールのAI戦略言説体系に組み込まれていることを示しています',
    whyItMattersKo:
      '국방부（MINDEF）장관 진진성이 AI 군사 응용에 대해 드물게 공개적으로 언급하면서, 국방 안보가 싱가포르 AI 전략 담론에 공식적으로 포함되었음을 보였습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략 및 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=m1AXL46Lw94',
    channel: 'The Straits Times',
    addedAt: '2026-07-07',
  },
  {
    id: 'v071',
    title: 'AIAP 简介',
    titleEn: 'A Sneak Peek into AIAP',
    titleJa: 'AIAP紹介',
    titleKo: 'AIAP 소개',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-06-26',
    duration: '01:00',
    summary: 'AIAP 是 6-9 个月的 AI 工程深度培养计划，包含导师指导、实战项目和月度 S$4000 补助。',
    summaryEn:
      'AIAP is a 6-9 month intensive AI engineering deep-skilling programme featuring mentorship from experienced engineers, real-world industry projects, and a S$4,000 monthly stipend.',
    summaryJa:
      'AIAPは6～9か月のAIエンジニアリング深化育成プログラムで、メンター指導、実践的なプロジェクト、および月額S$4000の補助を含んでいます。',
    summaryKo:
      'AIAP는 6-9개월의 AI 공학 심화 양성 프로그램으로, 멘토 지도, 실전 프로젝트 및 월별 S$4000 지원금을 포함합니다.',
    whyItMatters:
      'AI Singapore 拿出 S$4000 月薪、6-9 个月脱产培养 AI 工程师，把人才供给做成国家买单的长期基建，而非留给市场自我造血',
    whyItMattersEn:
      'AI Singapore offers S$4,000 monthly salary and 6–9 months of full-time training for AI engineers, turning talent supply into state-funded long-term infrastructure rather than leaving it to market self-sufficiency',
    whyItMattersJa:
      'AI Singaporeが月給S$4000、6～9ヶ月の専従養成でAIエンジニアを育成し、人材供給を国家が負担する長期的な基盤整備とし、市場の自己調達に委ねていません',
    whyItMattersKo:
      'AI Singapore이 월급 싱가포르 달러 4,000과 6-9개월 탈직 교육으로 AI 엔지니어를 양성하면서, 인재 공급을 국가가 부담하는 장기 기반시설로 만들었으며, 시장 자조로 남겨두지 않았습니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재 및 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=86q_VISXpzM',
    channel: 'AI Singapore',
    addedAt: '2026-07-07',
  },
  {
    id: 'v067',
    title: "国防AI中'人在回路'必不可少",
    titleEn: 'Man in the loop a must when using AI in defence',
    titleJa: '防衛AIにおける「ヒューマン・イン・ザ・ループ」は必不可欠です。',
    titleKo: '국방 AI에서의 「루프 내 인간」은 필수불가결합니다',
    speaker: 'Chan Chun Sing',
    speakerTitle: '新加坡国防部长',
    speakerTitleEn: 'Minister for Defence, Singapore',
    speakerTitleJa: 'シンガポール国防大臣',
    speakerTitleKo: '싱가포르 국방부장관',
    speakerType: 'government',
    date: '2026-06-26',
    duration: '01:12',
    summary: '新加坡国防部长陈振声强调，在军事AI应用中人类必须保持决策控制权。',
    summaryEn:
      "Singapore's Defence Minister Chan Chun Sing argues that humans must remain in control of decision-making when AI is used in military operations.",
    summaryJa:
      'シンガポール国防大臣のChan Chun Singは、軍事AI応用において、人間が意思決定のコントロール権を保持しなければならないと強調しました。',
    summaryKo:
      '싱가포르 국방부장관 Chan Chun Sing은 군사 AI 응용에서 인류가 의사결정 통제권을 유지해야 한다고 강조했습니다.',
    whyItMatters:
      '陈振声 2026 年 6 月明确表态，新加坡军事 AI 应用将坚持人类否决权而非全自主路线，为国防 AI 治理立下基调',
    whyItMattersEn:
      "Chan Chun Sing clearly states in June 2026 that Singapore's military AI applications will maintain human veto authority rather than full autonomy, setting the tone for defence AI governance",
    whyItMattersJa:
      'チャン・チュンシンが2026年6月に明確に表明し、シンガポールの軍事AI応用は人間の拒否権を維持し、完全自主路線ではないことを示し、防衛AI治理の基調を設定しています',
    whyItMattersKo:
      '진진성 국방부（MINDEF）장관이 2026년 6월 싱가포르의 군사 AI 응용이 완전 자율이 아닌 인간 거부권을 유지할 것이라고 명확히 표명하면서, 국방 AI 거버넌스의 기조를 설정했습니다.',
    topic: 'AI 治理与监管',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    topicKo: 'AI 거버넌스와 규제',
    youtubeUrl: 'https://www.youtube.com/watch?v=Y9Dnbumn1Bg',
    channel: 'The Straits Times',
    addedAt: '2026-06-28',
  },
  {
    id: 'v068',
    title: 'AI编码助手时代的行业论坛',
    titleEn: 'AIxTech Industry Forum: How to Lead in the Era of AI Coding Assistants',
    titleJa: 'AIコーディングアシスタント時代の業界フォーラム',
    titleKo: 'AI 코딩 어시스턴트 시대의 업계 포럼',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-06-25',
    duration: '03:22',
    summary: '一场讨论 AI 编码助手采用的行业论坛。核心观点：AI 不会替代工程师，但掌握这些工具的工程师将获得竞争优势。',
    summaryEn:
      "An industry forum on effectively adopting AI coding assistants. The key insight: AI won't replace engineers, but those who master these tools gain competitive advantages.",
    summaryJa:
      'AIコーディングアシスタント採用について論じる業界フォーラムです。核心的な観点：AIはエンジニアを置き換えることはないが、これらのツールを習得したエンジニアは競争上の優位性を獲得します。',
    summaryKo:
      'AI 코딩 어시스턴트 도입을 논의하는 업계 포럼입니다. 핵심 관점: AI는 엔지니어를 대체하지 않을 것이지만, 이 도구들을 숙달한 엔지니어는 경쟁 우위를 얻을 것입니다.',
    whyItMatters: 'AI Singapore 作为官方人才机构率先定调增强而非替代，为工程师技能焦虑定下政策叙事基调',
    whyItMattersEn:
      'AI Singapore, as the official talent institution, first establishes the narrative of augmentation rather than replacement, setting the policy discourse tone for engineer skill anxiety',
    whyItMattersJa:
      'AI Singaporeが公式な人材機関として、増強ではなく代替を先制的に定め、エンジニアのスキル不安に対する政策的叙述の基調を設定しています',
    whyItMattersKo:
      'AI Singapore이 관료 인재 기구로서 처음 「증강이지 대체가 아닌」 기조를 정하면서, 엔지니어의 기술 불안감에 정책 서사의 기조를 수립했습니다.',
    topic: 'AI 产业与应用',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    topicKo: 'AI 산업 및 응용',
    youtubeUrl: 'https://www.youtube.com/watch?v=rxisjSudqLw',
    channel: 'AI Singapore',
    addedAt: '2026-06-28',
  },
  {
    id: 'v066',
    title: 'NAISC 2026 圆满落幕',
    titleEn: 'NAISC 2026 Highlights',
    titleJa: 'NAISC 2026 は円満に落幕しました。',
    titleKo: 'NAISC 2026이 성공적으로 마무리되었습니다',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-06-12',
    duration: '02:50',
    summary: '全国 AI 学生挑战赛 2026 圆满结束，来自新加坡及地区的学生在八个赛道上开发创新 AI 解决方案。',
    summaryEn:
      'The National AI Student Challenge (NAISC) 2026 has concluded with students from Singapore and the region developing innovative AI solutions across eight industry-partnered tracks.',
    summaryJa:
      '全国 AI 学生チャレンジ 2026 は円満に終了し、シンガポール及びその地域の学生が 8 つのトラックで革新的な AI ソリューションを開発しました。',
    summaryKo:
      '전국 AI 학생 챌린지 대회 2026이 성공적으로 종료되었으며, 싱가포르 및 지역의 학생들이 8개 트랙에서 혁신적인 AI 솔루션을 개발했습니다.',
    whyItMatters: 'AI Singapore 借 NAISC 八个赛道把人才培养前移到学生阶段，为区域 AI 人才枢纽野心埋下伏笔',
    whyItMattersEn:
      "AI Singapore leverages NAISC's eight tracks to shift talent development to the student stage, laying groundwork for its regional AI talent hub ambitions",
    whyItMattersJa:
      'AI Singaporeが NAISC の8つのトラックを通じ、人材育成を学生段階に前倒しし、地域AIの人材ハブという野心の伏線を敷いています',
    whyItMattersKo:
      'AI Singapore이 NAISC의 여덟 개 트랙을 통해 인재 양성을 학생 단계로 앞당기면서, 지역 AI 인재 허브의 야심을 심어놓았습니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=Vj1mI6PXihU',
    channel: 'AI Singapore',
    addedAt: '2026-06-19',
  },
  {
    id: 'v063',
    title: '黄循财论新加坡AI应用枢纽',
    titleEn: 'PM Wong: Singapore can be an AI application hub',
    titleJa: '黄循財によるシンガポールのAI応用ハブについて',
    titleKo: '로런스 웡 총리: 싱가포르는 AI 응용 허브가 될 수 있다',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerTitleJa: 'シンガポール首相',
    speakerTitleKo: '싱가포르 총리',
    speakerType: 'government',
    date: '2026-06-08',
    duration: '01:34',
    summary: '总理黄循财讨论新加坡帮助工作者掌握AI、维持城市国家竞争力的策略。',
    summaryEn:
      "Prime Minister Lawrence Wong discusses Singapore's approach to helping workers master AI and its strategic importance for city-states.",
    summaryJa:
      '総理黄循財は、シンガポールが労働者のAI習得を支援し、都市国家としての競争力を維持するための戦略について論じています。',
    summaryKo:
      '로런스 웡 총리가 근로자의 AI 숙련을 지원하고 도시국가 싱가포르의 경쟁력을 유지하기 위한 정부의 전략을 논한다.',
    whyItMatters: '2026年6月总理黄循财亲自定调应用枢纽路线,标志新加坡放弃模型军备赛,转押全民技能改造保住竞争力',
    whyItMattersEn:
      "In June 2026, Prime Minister Lawrence Wong personally sets the application-hub direction, marking Singapore's abandonment of the model arms race and pivot to nationwide skills transformation to maintain competitiveness",
    whyItMattersJa:
      '2026年6月、総理ローレンス・ウォンが親自で応用ハブ路線を定め、シンガポールがモデル開発競争を放棄し、全国民的スキル改造に賭けて競争力を維持することを象徴しています',
    whyItMattersKo:
      '2026년 6월 총리 Lawrence Wong이 응용 허브 노선을 친히 정조하면서, 싱가포르가 모델 군비 경쟁을 포기하고 국민 기술 개편으로 경쟁력을 유지하는 노선으로 전환했음을 나타냈습니다.',
    topic: 'AI 战略与愿景',
    topicEn: 'AI Strategy & Vision',
    topicJa: 'AI 戦略とビジョン',
    topicKo: 'AI 전략과 비전',
    youtubeUrl: 'https://www.youtube.com/watch?v=w1WShHjfN7M',
    channel: 'The Straits Times',
    addedAt: '2026-06-09',
  },
  {
    id: 'v064',
    title: 'ATxSummit AI 学生开发者大会 2026',
    titleEn: 'ATxSummit: AI Student Developer Conference 2026',
    titleJa: 'ATxSummit AI学生開発者カンファレンス2026',
    titleKo: 'ATxSummit AI 학생 개발자 콘퍼런스 2026',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-06-05',
    duration: '01:35',
    summary: '大会汇聚行业领袖与AI学生，通过论坛、工坊和实战项目展示最新AI进展与应用。',
    summaryEn:
      'AISDC 2026 brought together industry leaders and aspiring AI talents for panels, workshops, and hands-on learning showcasing the latest AI developments.',
    summaryJa:
      '本カンファレンスは業界リーダーとAI学生を一堂に集め、フォーラム、ワークショップ、実践的なプロジェクトを通じて、最新のAI進展と応用を展示しています。',
    summaryKo: '업계 리더와 AI 학생들이 모여 포럼, 워크숍, 실전 프로젝트를 통해 최신 AI 발전과 응용을 선보인 콘퍼런스.',
    whyItMatters: 'AI Singapore 借 ATxSummit 把学生纳入国家 AI 人才管线,释放新加坡从企业侧转向教育端布局的信号',
    whyItMattersEn:
      "AI Singapore incorporates students into the national AI talent pipeline through ATxSummit, signalling Singapore's shift from enterprise-focused to education-focused deployment",
    whyItMattersJa:
      'AI Singaporeが ATxSummit を利用して学生を国家AI人材パイプラインに組み込み、シンガポールが企業側から教育側への展開転換の信号を発しています',
    whyItMattersKo:
      'AI Singapore이 ATxSummit을 통해 학생을 국가 AI 인재 파이프라인에 포함시키면서, 싱가포르가 기업에서 교육으로 배치를 전환하고 있다는 신호를 내보냈습니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=YZcP8YdkUdk',
    channel: 'AI Singapore',
    addedAt: '2026-06-09',
  },
  {
    id: 'v065',
    title: 'AI Ready ASEAN青年挑战赛2026亮点',
    titleEn: 'AI Ready ASEAN Youth Challenge 2026 Highlights',
    titleJa: 'AI Ready ASEAN Youth Challenge 2026の見どころ',
    titleKo: 'AI Ready ASEAN 청년 챌린지 2026 하이라이트',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerType: 'academic',
    date: '2026-05-21',
    duration: '03:00',
    summary: '首届AI Ready ASEAN青年挑战赛在新加坡举办，汇聚东盟各国年轻创新者，用AI驱动社区影响力。',
    summaryEn:
      'Inaugural AI Ready ASEAN Youth Challenge brought together young innovators from across ASEAN to harness AI for meaningful community impact.',
    summaryJa:
      '初開催されるAI Ready ASEAN Youth Challenge はシンガポールで開催され、ASEAN各国の若き革新者が集い、AIを活用してコミュニティ・インパクトを生み出しています。',
    summaryKo:
      '싱가포르에서 열린 첫 AI Ready ASEAN 청년 챌린지에 아세안 각국의 젊은 혁신가들이 모여 AI로 커뮤니티 임팩트를 만들어냈다.',
    whyItMatters:
      'AI Singapore 把国内人才培育计划升级为东盟青年赛事，首届即测试新加坡能否从人才培育者变身区域 AI 枢纽召集者',
    whyItMattersEn:
      'AI Singapore upgrades its domestic talent cultivation programme to an ASEAN youth competition, testing in its inaugural edition whether Singapore can transform from talent cultivator to regional AI hub convener',
    whyItMattersJa:
      'AI Singaporeが国内人材育成計画をASEAN青年競技会にアップグレードし、第1回はシンガポールが人材育成者から地域AIハブのコーディネーターへと変身できるかをテストしています',
    whyItMattersKo:
      'AI Singapore이 국내 인재 양성 계획을 동남아 청년 대회로 업그레이드하면서, 첫 회부터 싱가포르가 인재 양성자에서 지역 AI 허브 소집자로 변신할 수 있는지를 시험했습니다.',
    topic: 'AI 人才与教育',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    topicKo: 'AI 인재와 교육',
    youtubeUrl: 'https://www.youtube.com/watch?v=5V-l6Av07cc',
    channel: 'AI Singapore',
    addedAt: '2026-06-09',
  },
  {
    id: 'v061',
    title: 'AI Engineer Singapore Day 1：部长开幕 + OpenAI / Google / Vercel / Cursor 主题',
    titleKo: 'AI Engineer Singapore Day 1: 장관 개막 + OpenAI / Google / Vercel / Cursor 주제',
    titleEn: 'AIE Singapore Day 1 ft. Minister, NanoClaw, OpenAI, Google, Vercel, Cursor & more',
    titleJa: 'AIE シンガポール Day 1：閣僚基調講演 + OpenAI / Google / Vercel / Cursor 主要セッション',
    speaker: 'AI Engineer Singapore',
    speakerTitle: 'AI Engineer 首届亚洲峰会（65Labs 主办）',
    speakerTitleKo: 'AI Engineer 첫 아시아 정상회의(65Labs 주최)',
    speakerTitleEn: 'AI Engineer first Asia edition (organised by 65Labs)',
    speakerTitleJa: 'AI Engineer 初のアジア版（主催：65Labs）',
    speakerType: 'industry',
    date: '2026-05-16',
    duration: '08:00:00',
    summary:
      'AI Engineer Singapore Day 1 全程：部长开幕、NanoClaw 演示，以及 OpenAI、Google、Vercel、Cursor 等头部团队的工程实战分享。新加坡首届 AI Engineer 峰会，定位「工程师 × AI」实操层。',
    summaryKo:
      'AI Engineer Singapore Day 1 전체 진행: 장관 개막, NanoClaw 데모, 그리고 OpenAI, Google, Vercel, Cursor 등 선도 팀의 엔지니어링 실전 경험 공유. 싱가포르 첫 AI Engineer 정상회의, 「엔지니어 × AI」실무 레벨로 정위.',
    whyItMatters: '政府为 65Labs 主办的首届亚洲工程师峰会站台，标志新加坡 AI 战略从监管框架转向抢占全球开发者心智',
    whyItMattersEn:
      "The government endorses the inaugural Asian Engineers Summit hosted by 65Labs, marking Singapore's AI strategy shift from regulatory frameworks to capturing global developers' mindshare",
    whyItMattersJa:
      '政府が65Labsが主催する第1回アジアエンジニア峰会を支援し、シンガポールのAI戦略が規制枠組みから世界的開発者の心理を掌握することへと転換することを象徴しています',
    whyItMattersKo:
      '정부가 65Labs가 주최한 첫 아시아 엔지니어 정상회담에 지지를 보내면서, 싱가포르 AI 전략이 규제 프레임워크에서 글로벌 개발자 심지 확보로 전환했음을 나타냈습니다.',
    summaryEn:
      "Day 1 of AI Engineer Singapore — the Minister's opening keynote, NanoClaw demos, and engineering-focused sessions from OpenAI, Google, Vercel, Cursor and other leading teams. Singapore's first AI Engineer summit, positioned at the engineer × AI practitioner layer.",
    summaryJa:
      'AI Engineer シンガポール Day 1 全編。閣僚の開幕基調、NanoClaw のデモ、そして OpenAI、Google、Vercel、Cursor などトップチームによるエンジニアリング実戦セッション。シンガポール初の AI Engineer サミット、「エンジニア × AI」実装層に焦点を当てています。',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    youtubeUrl: 'https://www.youtube.com/watch?v=_xQnSNlBP_w',
    channel: 'AI Engineer',
    addedAt: '2026-05-20',
  },
  {
    id: 'v062',
    title: 'AI Engineer Singapore Day 2：Google DeepMind / Cloudflare / Arize 机器人与运行时主题',
    titleKo: 'AI Engineer Singapore Day 2: Google DeepMind / Cloudflare / Arize 로봇 및 런타임 주제',
    titleEn: 'AIE Singapore Day 2 ft. Google DeepMind, OpenClaw, Adaption, Arize, Cloudflare, Robot Company & more',
    titleJa: 'AIE シンガポール Day 2：Google DeepMind / Cloudflare / Arize 等ロボット・ランタイム主題',
    speaker: 'AI Engineer Singapore',
    speakerTitle: 'AI Engineer 首届亚洲峰会（65Labs 主办）',
    speakerTitleKo: 'AI Engineer 첫 아시아 정상회의(65Labs 주최)',
    speakerTitleEn: 'AI Engineer first Asia edition (organised by 65Labs)',
    speakerTitleJa: 'AI Engineer 初のアジア版（主催：65Labs）',
    speakerType: 'industry',
    date: '2026-05-17',
    duration: '08:00:00',
    summary:
      'AI Engineer Singapore Day 2 全程：Google DeepMind、OpenClaw、Adaption、Arize、Cloudflare、Robot Company 等团队主题分享。Day 2 偏机器人、模型可观测性与运行时栈。',
    summaryKo:
      'AI Engineer Singapore Day 2 전체 진행: Google DeepMind, OpenClaw, Adaption, Arize, Cloudflare, Robot Company 등 팀의 주제 발표. Day 2는 로봇, 모델 관측성, 런타임 스택에 치중.',
    whyItMatters:
      '65Labs 促成 AI Engineer 首届亚洲峰会落地新加坡，机器人与运行时议题成焦点，凸显新加坡靠民间技术社区而非单一政策巩固区域 AI 工程枢纽地位',
    whyItMattersEn:
      "65Labs brings the inaugural Asian AI Engineer Summit to Singapore, with robotics and runtime becoming focal topics, highlighting Singapore's reliance on grassroots tech communities rather than singular policies to solidify its regional AI engineering hub status",
    whyItMattersJa:
      '65Labsが「AI Engineer」初回アジア峰会をシンガポールに実現させ、ロボットと実行時課題が焦点となり、シンガポールが単一政策ではなく民間技術コミュニティに頼って地域AIエンジニアリングハブの地位を強化していることを浮き彫りにしています',
    whyItMattersKo:
      '65Labs가 AI Engineer 첫 아시아 정상회담을 싱가포르에 유치했으며, 로봇과 런타임 의제가 초점이 되면서, 싱가포르가 단일 정책이 아닌 민간 기술 커뮤니티를 통해 지역 AI 엔지니어링 허브 지위를 공고히 했습니다.',
    summaryEn:
      'Day 2 of AI Engineer Singapore — sessions from Google DeepMind, OpenClaw, Adaption, Arize, Cloudflare, Robot Company and others. Day 2 leans toward robotics, model observability, and the runtime stack.',
    summaryJa:
      'AI Engineer シンガポール Day 2 全編。Google DeepMind、OpenClaw、Adaption、Arize、Cloudflare、Robot Company などのセッション。Day 2 はロボティクス、モデル可観測性、ランタイムスタックに重点。',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicEn: 'AI Industry & Applications',
    topicJa: 'AI 産業と応用',
    youtubeUrl: 'https://www.youtube.com/watch?v=m12vGjfbNlo',
    channel: 'AI Engineer',
    addedAt: '2026-05-20',
  },
  {
    id: 'v059',
    title: '李智陞：在教育中谨慎、有目的地引入 AI',
    titleKo: 'Lee Chee Seng: 교육에서 신중하고 목적 있게 AI를 도입',
    titleEn: 'Education Minister Desmond Lee: A Calibrated, Purposeful Approach to AI in Education',
    titleJa: 'デズモンド・リー教育大臣：教育におけるAI導入は慎重かつ目的を持って',
    speaker: 'Desmond Lee',
    speakerTitle: '新加坡教育部长',
    speakerTitleKo: '싱가포르 교육부장관',
    speakerTitleEn: 'Minister for Education, Singapore',
    speakerTitleJa: 'シンガポール教育大臣',
    speakerType: 'government',
    date: '2026-05-06',
    duration: '34:25',
    summary: '新加坡教育部以学习科学研究为依据，采取「校准式」推进——AI 仅在服务于教学目标和学生发展时才被引入课堂。',
    summaryKo:
      '싱가포르 교육부는 학습 과학 연구에 기초해 「조정식」으로 추진—AI는 교수 목표와 학생 발전에 봉사할 때만 교실에 도입됨.',
    whyItMatters:
      '教育部以学习科学为据划定校准路线，与新加坡全力冲刺 AI 采用的国家叙事形成反差，为其他部门树立审慎先例',
    whyItMattersEn:
      "The Ministry of Education(MOE) charts a calibration course grounded in learning science, contrasting with Singapore's all-out AI adoption national narrative and setting a cautious precedent for other ministries",
    whyItMattersJa:
      '教育省（MOE）が学習科学を根拠に較正路線を設定し、シンガポールがAI採用に全力を尽くす国家的叙述と対照をなし、他部門に慎重な先例を示しています',
    whyItMattersKo:
      '교육부（MOE）가 학습 과학을 근거로 교정 방향을 제시하면서, 싱가포르의 AI 전국 도입 추진 서사와 대조를 이루었으며, 다른 부서를 위한 신중함의 모범을 보였습니다.',
    summaryEn:
      "Singapore's Ministry of Education takes a calibrated, evidence-led approach to AI in schools: tools are introduced only when they serve clear educational objectives and student development.",
    summaryJa:
      'シンガポール教育省は、学習科学の研究を踏まえた「校正型」のアプローチを採用しており、教育目標と生徒の発達に資する場合にのみAIを教室に導入します。',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicEn: 'AI Talent & Education',
    topicJa: 'AI 人材と教育',
    youtubeUrl: 'https://www.youtube.com/watch?v=ERhfED1fIfY',
    channel: 'CNA',
    addedAt: '2026-05-09',
  },
  {
    id: 'v060',
    title: '马善高：AI 推进不应遗漏弱势群体',
    titleKo: 'Masagos Zulkifli: AI 추진이 취약계층을 빠뜨려서는 안 됨',
    titleEn: 'Masagos: No Vulnerable Group Should Be Left Behind in AI Push',
    titleJa: 'マサゴス：AI推進で脆弱な層を取り残してはならない（サンガレン・シンポジウム）',
    speaker: 'Masagos Zulkifli',
    speakerTitle: '社会及家庭发展部长',
    speakerTitleKo: '사회 및 가족 발전부 장관',
    speakerTitleEn: 'Minister for Social and Family Development, Singapore',
    speakerTitleJa: 'シンガポール社会・家族発展大臣',
    speakerType: 'government',
    date: '2026-05-08',
    duration: '02:33',
    summary: '社会及家庭发展部长马善高在圣加仑论坛上强调，AI 推进必须兼顾弱势群体，避免技术红利只惠及少数人。',
    summaryKo:
      '사회 및 가족 발전부 장관 Masagos Zulkifli는 St. Gallen Forum에서 AI 추진이 취약계층을 고려해야 하며, 기술 혜택이 소수에게만 가지 않아야 한다고 강조했다.',
    whyItMatters: '马善高在圣加仑论坛把社会公平纳入 AI 议程，为新加坡偏重效率与增长的 AI 叙事补上包容缺口',
    whyItMattersEn:
      "Masagos Zulkifli incorporates social equity into the AI agenda at the St. Gallen Forum, addressing the inclusion gap in Singapore's efficiency and growth-focused AI narrative",
    whyItMattersJa:
      'マサゴス・ズルキフリがセント・ガレン・フォーラムで社会的公正をAIアジェンダに盛り込み、効率と成長を重視するシンガポールのAI叙述に包括性の欠落を補っています',
    whyItMattersKo:
      '마상고가 성갈렌 포럼에서 사회 공평을 AI 의제에 포함시키면서, 효율성과 성장을 중시하는 싱가포르의 편향된 AI 서사에 포용성의 공백을 채웠습니다.',
    summaryEn:
      'Minister for Social and Family Development Masagos Zulkifli, speaking at the St Gallen Symposium, stressed that AI rollouts must include vulnerable groups so that the technology gains do not bypass them.',
    summaryJa:
      '社会・家族発展大臣マサゴス・ズルキフリは、サンガレン・シンポジウムで、AI推進は脆弱な層を含めるべきで、技術の恩恵が一部だけに偏ってはならないと強調しました。',
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicEn: 'AI Governance & Regulation',
    topicJa: 'AI ガバナンスと規制',
    youtubeUrl: 'https://www.youtube.com/watch?v=D8yhiLHzaTA',
    channel: 'CNA',
    addedAt: '2026-05-09',
  },
  {
    id: 'v055',
    title: 'AI培训课程招生翻倍增长',
    titleKo: 'AI 교육 과정 모집 두 배 증가',
    titleJa: 'AI 研修コース募集が倍増',
    titleEn: 'Some training providers see enrolments in AI courses double',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleKo: '아시아 뉴스 방송 보도',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleEn: 'CNA report',
    speakerType: 'industry',
    date: '2026-05-02',
    duration: '02:55',
    summary: '培训机构报告AI课程招生大幅增长，部分机构招生翻倍。需要加强雇主支持以将这些技能转化为工作能力。',
    summaryKo:
      '교육 기관들이 AI 과정 모집이 크게 증가했다고 보도하고 있으며, 일부 기관의 모집은 두 배 증가함. 이러한 기술을 직무 능력으로 전환하기 위해서는 고용주 지원을 강화할 필요가 있음.',
    whyItMatters: 'CNA 报道的招生翻倍是需求侧信号，但雇主端吸纳缺口未补，暴露新加坡 AI 技能转化的结构性短板',
    whyItMattersEn:
      "The doubled enrolment reported by CNA signals demand-side growth, but the employers' absorption gap remains unfilled, exposing structural shortcomings in Singapore's AI skill conversion",
    whyItMattersJa:
      'CNA報道による入学者の倍増は需要側からの信号ですが、雇用側の吸収ギャップが埋まらず、シンガポールのAIスキル変換の構造的な弱点が露出しています',
    whyItMattersKo:
      'CNA 보도에 따른 입학 두 배 증가는 수요측 신호이지만, 고용주측 수용 격차가 메워지지 않으면서 싱가포르 AI 기술 전환의 구조적 단점이 노출되었습니다.',
    summaryJa:
      '研修機関が AI コース募集の大幅な増加を報告し、一部の機関では募集が倍増している。これらのスキルを実務能力に転換するために、雇用者による支援の強化が必要である。',
    summaryEn:
      'Training providers report sharp rises in AI course enrolments, with some seeing numbers double. Stronger employer support is needed to translate AI skills into workplace capabilities.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=Th-YdvkvvpI',
    channel: 'CNA',
  },
  {
    id: 'v056',
    title: '劳动节集会：黄循财总理承诺 AI 时代的「新更好」工作',
    titleKo: '노동절 집회: 로런스 웡 총리가 약속한 AI 시대의 「새롭고 더 나은」일자리',
    titleJa: '労働節集会：黄循財首相が AI 時代の「新たにして一層良い」仕事を約束',
    titleEn: "May Day Rally: PM Wong pledges 'new and better' jobs as AI transforms Singapore's economy",
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleKo: '싱가포르 총리',
    speakerTitleJa: 'シンガポール総理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerType: 'government',
    date: '2026-05-01',
    duration: '04:15',
    summary:
      '新加坡总理黄循财在劳动节集会上承诺在 AI 驱动的经济转型中创造更好的就业机会，同时呼吁国民学习和应用这项技术。',
    summaryKo:
      '싱가포르 총리 로런스 웡은 노동절 집회에서 AI 주도 경제 변환 속에서 더 나은 고용 기회를 창출할 것을 약속했으며, 국민들이 이 기술을 학습하고 활용할 것을 촉구했습니다.',
    whyItMatters: '黄循财以总理身份在 5 月 1 日劳动节定调 AI 转型是国家议题,但未列转岗人数或预算,承诺仍待细化',
    whyItMattersEn:
      'Lawrence Wong, in his capacity as Prime Minister, set the tone on Labour Day on May 1st that AI transformation is a national issue, but did not specify the number of job transitions or budget, leaving his commitment to be further clarified.',
    whyItMattersJa:
      'ローレンス・ウォン総理は5月1日の労働節に際して、AI転換が国家的課題であることを定調しましたが、転換人数または予算は明記されず、約束の詳細化はなお待たれます。',
    whyItMattersKo:
      '황순푸 총리가 5월 1일 노동절에 AI 전환이 국가 의제임을 기조로 제시했으나, 직무 전환 인원이나 예산을 명시하지 않아 약속이 여전히 구체화를 기다리고 있다',
    summaryJa:
      'シンガポール総理黄循財は労働節集会で、AI 駆動経済への転型の中で、より良い雇用機会を創出することを約束し、国民に対してこの技術の学習と応用を呼びかけた。',
    summaryEn:
      'Prime Minister Lawrence Wong pledges better job opportunities amid AI-driven economic transformation, while calling on Singaporeans to learn and adopt the technology.',
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=cRSlrDbcygw',
    channel: 'CNA',
  },
  {
    id: 'v057',
    title: '黄循财总理五一演讲：没有新加坡人会被落下',
    titleKo: '로런스 웡 총리 5월 1일 연설: 싱가포르인 누구도 뒤처지지 않을 것',
    titleJa: '黄循財首相五一演説：シンガポール人が取り残されることはない',
    titleEn: "PM Wong's May Day Rally speech: 'No Singaporean will be left behind'",
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleKo: '싱가포르 총리',
    speakerTitleJa: 'シンガポール総理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerType: 'government',
    date: '2026-05-01',
    duration: '48:14',
    summary:
      '新加坡总理黄循财在五一劳动节大会上表示，政府虽然无法保护每个工作岗位，但会保护每个工人；计划扩大公司培训委员会应对AI转型。',
    summaryKo:
      '싱가포르 총리 로런스 웡은 5월 1일 노동절 대회에서 정부가 모든 일자리를 보호할 수는 없지만 모든 노동자를 보호할 것이라고 밝혔으며, 회사 훈련 위원회를 확대하여 AI 변환에 대응할 계획이라고 했습니다.',
    whyItMatters: '黄循财五一定调新加坡 AI 政策方向：舍保工作、保工人，公司培训委员会成为转型期唯一制度化安全网',
    whyItMattersEn:
      "Lawrence Wong set the direction of Singapore's AI policy on Labour Day: prioritizing the protection of workers over the protection of jobs, with company training committees becoming the sole institutionalized safety net during the transition period.",
    whyItMattersJa:
      'ローレンス・ウォンが五・一で新加坡のAI政策方向を定調しました：仕事は守らずに労働者を保護し、企業研修委員会が転換期の唯一の制度化されたセーフティネットになります。',
    whyItMattersKo:
      '황순푸가 5·1 정조로 싱가포르 AI 정책 방향 제시: 직업 보호 포기, 근로자 보호 선택, 기업 교육위원회가 전환기 유일한 제도화 안전망으로 기능',
    summaryJa:
      'シンガポール総理黄循財は五一労働節大会で、政府はすべての仕事を保護することはできないが、すべての労働者を保護することを表明した。また、AI 転型に対応するために公式訓練評議会の拡大を計画している。',
    summaryEn:
      'PM Lawrence Wong stated at the May Day Rally that while the Government cannot protect every job amid AI disruption, it will protect every worker by scaling up company training committees across sectors.',
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=dn1syFajWw0',
    channel: 'The Straits Times',
  },
  {
    id: 'v058',
    title: '跟随 AI 学徒 Jianzuo 深度技能阶段的一天',
    titleKo: 'AI 견습생 Jianzuo의 심화 기술 단계 하루를 따라가다',
    titleJa: 'AI 学徒 Jianzuo と共に深度スキル段階の一日を体験',
    titleEn: 'Follow AI Apprentice Jianzuo Through a Day in the Deep-Skilling Phase of AIAP',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2026-04-29',
    duration: '01:16',
    summary:
      '展示 AI Singapore 的 AI 学徒计划（AIAP）深度技能阶段，通过结构化培训和指导导师制，让学员掌握应用 AI 知识和 AI 工程能力。',
    summaryKo:
      'AI Singapore의 AI 견습 프로그램(AIAP) 심화 기술 단계를 선보이며, 구조화된 훈련과 지도 멘토링을 통해 학생들이 AI 지식 응용 및 AI 엔지니어링 능력을 습득할 수 있도록 합니다.',
    whyItMatters: 'AIAP 以学徒制而非学位路径培养应用型 AI 工程师，是新加坡押注实操型人才供给的关键样本',
    whyItMattersEn:
      "AIAP, through an apprenticeship model rather than degree-based pathways, trains practical AI engineers, serving as a key example of Singapore's bet on hands-on talent supply.",
    whyItMattersJa:
      'AIAPは学位コースではなく実習制度を通じて応用型のAIエンジニアを育成しており、シンガポールが実操型の人材供給に賭ける重要なサンプルです。',
    whyItMattersKo:
      'AIAP는 학위 경로가 아닌 도제 제도로 응용형 AI 엔지니어를 육성하며, 이는 싱가포르가 실무형 인재 공급에 베팅하는 핵심 사례다',
    summaryJa:
      'AI Singapore の AI 学徒計画（AIAP）の深度スキル段階を展示し、体系的な研修と指導メンターシップを通じて、学習者が AI 知識の応用と AI エンジニアリング能力を習得する方法を示す。',
    summaryEn:
      "Showcases AI Singapore's AI Apprenticeship Programme (AIAP) Deep-Skilling Phase, where apprentices gain applied AI knowledge and core AI Engineering capabilities through structured training and guided mentorship.",
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=JKsot8dxSeo',
    channel: 'AI Singapore',
  },
  {
    id: 'v053',
    title: '逾 250 名 AI 专家齐聚新加坡 共商全球测试标准',
    titleKo: '250명 이상의 AI 전문가가 싱가포르에 모여 전 세계 테스트 표준을 협의합니다.',
    titleJa: '250 名を超える AI 専門家がシンガポールに集まり、グローバルテスト標準について協議',
    titleEn: 'Over 250 AI experts gather in Singapore to set global testing standards',
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleEn: 'CNA report',
    speakerType: 'industry',
    date: '2026-04-20',
    duration: '03:46',
    summary:
      '新加坡提出的 AI 安全测试标准成为 ISO 国际会议焦点，逾 250 名来自美、中、日、韩等国的专家与会，这是该标准工作组首次在东盟举行。目前已发布或在研的 AI 标准近百项，是一年前的三倍。',
    summaryKo:
      '싱가포르가 제안한 AI 안전 테스트 표준이 ISO 국제 회의의 초점이 되었으며, 미국, 중국, 일본, 한국 등 250명 이상의 전문가가 참석했습니다. 이는 해당 표준 워킹 그룹이 ASEAN에서 처음 개최한 것입니다. 현재 발행되었거나 연구 중인 AI 표준은 거의 100개로, 1년 전의 3배입니다.',
    whyItMatters:
      'ISO AI 标准工作组首次落地东盟，新加坡主导两项标准且明年落地，标志其从规则接受者转向全球 AI 治理规则制定者',
    whyItMattersEn:
      'The ISO AI standards working group established its first presence in ASEAN, with Singapore leading two standards that will be implemented next year, marking its shift from a rule-taker to a global AI governance rule-maker.',
    whyItMattersJa:
      'ISO AIの標準作業グループが初めて東南アジア諸国連合に着地し、シンガポールが2つの標準を主導して明年導入され、ルール受容者からグローバルAIガバナンスルール制定者への転換を示しています。',
    whyItMattersKo:
      'ISO AI 표준 워킹그룹이 동남아시아에 처음 착지했고, 싱가포르가 두 가지 표준을 주도하며 내년에 시행할 예정으로, 규칙 수용자에서 글로벌 AI 거버넌스 규칙 제정자로의 전환을 표시한다',
    summaryJa:
      'シンガポールが提唱した AI セーフティテスト標準は ISO 国際会議の焦点となり、米国、中国、日本、韓国など各国から 250 名を超える専門家が参加した。これは同標準ワーキンググループが東南アジアで初めて開催された。現在発表されているか開発中の AI 標準はほぼ 100 項目であり、1 年前の 3 倍である。',
    summaryEn:
      "Singapore-proposed AI safety testing standards take centre stage at an ISO international meeting, drawing over 250 experts from the US, China, Japan, South Korea and beyond — the working group's first session in ASEAN. Nearly 100 AI standards are now published or in development, triple the count of a year ago.",
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스 및 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=4u0eyvFHSuI',
    channel: 'CNA',
  },
  {
    id: 'v054',
    title: '新加坡 ONE Pass 新增 AI 与科技赛道 吸引全球顶尖人才',
    titleKo: '싱가포르 ONE Pass가 AI 및 기술 트랙을 신규 추가하여 전 세계 최고 수준의 인재를 유치합니다',
    titleJa: 'シンガポール ONE Pass に AI とテクノロジートラックを新設、グローバルトップ人材を吸引',
    titleEn: "Singapore's ONE Pass adds AI and tech tracks to attract top global talent",
    speaker: 'CNA',
    speakerTitle: '亚洲新闻台报道',
    speakerTitleKo: '아시아 뉴스 채널 보도',
    speakerTitleJa: 'アジアニュース放送による報道',
    speakerTitleEn: 'CNA report',
    speakerType: 'industry',
    date: '2026-04-19',
    duration: '02:54',
    summary:
      'ONE Pass 新增 AI 与科技赛道，自 2023 年推出以来已吸引 8,000 余名专业人才。新版放宽条件、认可股权激励，初创与高成长公司更易引才。',
    summaryKo:
      'ONE Pass에 AI와 기술 트랙이 추가되었습니다. 2023년 출시 이후 8,000명 이상의 전문가 인재를 유치했습니다. 새 버전은 조건을 완화하고 주식 인센티브를 인정하여 초기 기업과 고성장 기업이 더 쉽게 인재를 영입할 수 있습니다.',
    whyItMatters: 'ONE Pass 认可股权抵扣月薪 30000 新元门槛，引才政策从大厂现金优势转向初创公司，加码全球 AI 人才争夺',
    whyItMattersEn:
      'ONE Pass recognizes equity compensation against a S$30,000 monthly salary threshold, shifting talent recruitment policy from the cash advantage of big tech companies toward startups, intensifying the competition for global AI talent.',
    whyItMattersJa:
      'ONE Passは株式で月給30,000シンガポール・ドルの閾値をオフセットすることを認可し、人材獲得政策が大手企業の現金優位からスタートアップ企業へ転換し、グローバルなAI人材争奪に加力しています。',
    whyItMattersKo:
      'ONE Pass가 월급 30,000 싱가포르 달러 기준으로 주식 보상을 월급으로 인정하면서, 인재 유치 정책이 대기업의 현금 우위에서 스타트업으로 전환하고, 글로벌 AI 인재 경쟁을 심화했다',
    summaryJa:
      'ONE Pass は AI とテクノロジートラックを新設し、2023 年の立ち上げ以来 8,000 名を超える専門人材を吸引している。新版は条件を緩和し、株式インセンティブを認知し、スタートアップと高成長企業がより容易に人材を引き付けることができるようにした。',
    summaryEn:
      'ONE Pass adds AI and tech tracks; since launching in 2023 it has drawn over 8,000 professionals. The new version relaxes criteria and recognises equity compensation, making it easier for startups and high-growth firms to attract talent.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재 및 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=PmA-WbsHVnE',
    channel: 'CNA',
  },
  {
    id: 'v001',
    title: '王乙康谈 AI、基因筛查与超老龄化新加坡的准备',
    titleKo: 'Ong Ye Kung이 AI, 유전자 검사, 초고령화 싱가포르의 준비에 대해 논의합니다',
    titleJa: '王乙康氏が AI、遺伝子スクリーニング、超高齢化シンガポールの準備について語る',
    titleEn: 'Ong Ye Kung on AI, genetic screening and preparing for a super-aged Singapore',
    speaker: 'Ong Ye Kung',
    speakerTitle: '新加坡卫生部长',
    speakerTitleKo: '싱가포르 보건부 장관',
    speakerTitleJa: 'シンガポール衛生大臣',
    speakerTitleEn: 'Minister for Health, Singapore',
    speakerType: 'government',
    date: '2026-03-04',
    duration: '30:36',
    summary: '卫生部长王乙康深入探讨 AI 在医疗保健中的应用以及新加坡应对超老龄社会的策略。',
    summaryKo:
      '보건부 장관 Ong Ye Kung이 의료 보건 분야의 AI 응용 및 초고령 사회에 대한 싱가포르의 대응 전략을 심층적으로 논의합니다.',
    whyItMatters:
      '医疗预算 2030 年将增至 300 亿元、占 GDP 3.5% 的压力下，AI 风险预测工具 2027 年起接入 Healthier SG 全体医生，预防医疗筛查从人力经验转向算法分级',
    whyItMattersEn:
      'Under pressure to increase healthcare spending to S$30 billion by 2030, accounting for 3.5% of GDP, AI risk prediction tools will be integrated with Healthier SG to reach all doctors starting in 2027, shifting preventive healthcare screening from human expertise to algorithmic triage.',
    whyItMattersJa:
      '医療予算が2030年に300億シンガポール・ドルに増加し、GDPの3.5%を占める圧力の下で、AIリスク予測ツールが2027年からHealthier SGの全医師に統合され、予防医療スクリーニングが人的経験からアルゴリズム分類へと転換します。',
    whyItMattersKo:
      '의료 예산이 2030년 300억 싱가포르 달러로 증액되고 GDP의 3.5%를 차지할 압력 속에서, AI 위험 예측 도구가 2027년부터 Healthier SG의 전체 의사에 통합되어 예방 의료 선별이 인력 경험에서 알고리즘 등급 분류로 전환한다',
    summaryJa:
      '衛生大臣王乙康は、医療におけるAIの応用および超高齢社会に対応するためのシンガポールの戦略について深く掘り下げて論じた。',
    summaryEn:
      "Health Minister Ong Ye Kung talks through AI applications in healthcare and Singapore's strategy for a super-aged society.",
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=ExrOgIkoE_A',
    channel: 'The Straits Times',
  },
  {
    id: 'v002',
    title: '新加坡国家 AI 影响计划: 支持万家企业、十万劳动者',
    titleKo: '싱가포르 국가 AI 임팩트 계획: 만 개 기업과 십만 명 근로자 지원',
    titleJa: 'シンガポール国家 AI インパクト計画：1 万社、10 万労働者を支援',
    titleEn: "Singapore's National AI Impact Plan: supporting 10,000 firms and 100,000 workers",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 발전 및 뉴스 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2026-03-02',
    duration: '02:45',
    summary: '杨莉明部长宣布国家 AI 影响计划,目标在 2029 年前培训 10 万名 AI 人才并支持 1 万家企业。',
    summaryKo:
      'Josephine Teo 장관이 국가 AI 임팩트 계획을 발표했습니다. 목표는 2029년 전까지 100,000명의 AI 인재를 교육하고 10,000개 기업을 지원하는 것입니다.',
    whyItMatters:
      '新加坡把 AI 战略重心从培养工程师转向全民双语，2029 年前以 10000 家企业、100000 人为目标，考验政策能否规模化',
    whyItMattersEn:
      'Singapore is shifting the focus of its AI strategy from training engineers to digital literacy for the entire population, with targets of 10,000 enterprises and 100,000 people by 2029, testing whether the policy can scale.',
    whyItMattersJa:
      'シンガポールはAI戦略の重心をエンジニア育成から国民全体のバイリンガリズムへ転向させ、2029年までに10,000社および100,000人を目標とし、政策のスケーリング可能性をテストしています。',
    whyItMattersKo:
      '싱가포르가 AI 전략의 무게중심을 엔지니어 양성에서 전국민 이중 언어로 이동하면서, 2029년 전에 10,000개 기업, 100,000명을 목표로 정책의 규모화 가능 여부를 시험한다',
    summaryJa:
      '楊莉明大臣は国家 AI インパクト計画を発表し、2029 年までに 10 万名の AI 人材を育成し、1 万社の企業を支援することを目標とした。',
    summaryEn:
      'Minister Josephine Teo announces the National AI Impact Plan, targeting training of 100,000 AI professionals and support for 10,000 firms by 2029.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재 및 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=HcA5d8MaCHI',
    channel: 'CNA',
  },
  {
    id: 'v003',
    title: '人工智能成为新韩合作共同增长引擎',
    titleKo: '인공지능이 싱가포르-한국 협력의 공동 성장 엔진이 되다',
    titleJa: '人工知能がシンガポール・韓国協力の共同成長エンジンに',
    titleEn: 'AI becomes a shared growth engine for Singapore-South Korea cooperation',
    speaker: 'Vivian Balakrishnan',
    speakerTitle: '新加坡外交部长',
    speakerTitleKo: '싱가포르 외교 장관',
    speakerTitleJa: 'シンガポール外交大臣',
    speakerTitleEn: 'Minister for Foreign Affairs, Singapore',
    speakerType: 'government',
    date: '2026-03-02',
    duration: '15:35',
    summary: '新韩 AI 连接峰会上,两国宣布 3 亿美元 AI 合作伙伴关系,共同推进 AI 研发与产业落地。',
    summaryKo:
      '싱가포르-한국 AI 연결 정상회담에서 양국은 3억 달러 규모의 AI 파트너십을 발표했으며, AI 연구 개발과 산업 상용화를 공동 추진하기로 합니다.',
    whyItMatters:
      '新加坡不追前沿大模型军备赛，靠国家 AI 委员会牵头、引入韩国 3 亿美元基金撬动 10 亿新元投入，押注部署与标准话语权',
    whyItMattersEn:
      'Singapore is not chasing the frontier large language model arms race; instead, led by the National AI Committee and leveraging a US$300 million fund from Korea to unlock S$1 billion in investment, it is betting on deployment capabilities and influence over standards.',
    whyItMattersJa:
      'シンガポールは先端的大規模モデルの軍備競争を追求せず、国家AI委員会のリードにより、韓国の3億米ドルの基金を導入して10億シンガポール・ドルの投入を動かし、展開と標準に関する発言権に賭けています。',
    whyItMattersKo:
      '싱가포르가 최첨단 대규모 모델 무장 경쟁을 추구하지 않으며, 국가 AI 위원회가 주도하고 한국의 3억 달러 기금을 도입하여 10억 싱가포르 달러 투자를 레버리지하면서, 배포와 표준 주도권에 베팅한다',
    summaryJa:
      'シンガポール・韓国 AI コネクションサミットで、両国は 3 億ドルの AI パートナーシップを発表し、AI 研究開発と産業応用を共同推進する。',
    summaryEn:
      'At the Singapore-South Korea AI Connectivity Summit, the two countries announce a US$300 million AI partnership to jointly advance AI R&D and industrial deployment.',
    topic: '国际合作与对标',
    topicKo: '국제 협력과 벤치마크',
    topicJa: '国際協力とベンチマーク',
    topicEn: 'International Cooperation & Benchmarking',
    youtubeUrl: 'https://www.youtube.com/watch?v=5ls9OtznVBc',
    channel: 'CNA',
  },
  {
    id: 'v004',
    title: '杨莉明呼吁各国主动应对代理型 AI 治理风险',
    titleKo: '양리밍이 각국에 에이전트형 AI 거버넌스 위험에 적극 대응할 것을 호소하다',
    titleJa: '楊莉明大臣、各国に対して代理型 AI ガバナンスリスクへの主動的な対応を呼びかけ',
    titleEn: 'Josephine Teo urges nations to proactively address agentic AI governance risks',
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 발전 및 언론 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2026-02-20',
    duration: '05:12',
    summary: '杨莉明在世界经济论坛发布全球首个代理型 AI 治理框架,呼吁各国积极制定 AI 治理规则。',
    summaryKo:
      '양리밍이 세계경제포럼에서 글로벌 최초 에이전트형 AI 거버넌스 프레임워크를 발표하며 각국이 적극적으로 AI 거버넌스 규칙을 제정할 것을 호소했습니다.',
    whyItMatters:
      '在德里 AI 峰会上，杨莉明罕见承认监管解决不了 AI 冲击下的社会不平等，暗示新加坡下一步要在职业转换、住房、医疗等领域加码投入',
    whyItMattersEn:
      "At the AI summit in Delhi, Josephine Teo rarely admitted that regulation alone cannot solve social inequality under AI's impact, hinting that Singapore's next step will be to increase investment in vocational transition, housing, healthcare, and other sectors.",
    whyItMattersJa:
      'デリーのAIサミットで、ジョセフィン・テオが規制がAIの影響下での社会不平等を解決できないことを稀に認め、シンガポールが職業転換、住宅、医療などの領域での投資増加を次のステップとすることを暗示しました。',
    whyItMattersKo:
      '델리 AI 정상회담에서 양릿밍이 규제가 AI 충격 하의 사회 불평등을 해결할 수 없음을 드물게 인정하면서, 싱가포르가 다음 단계에서 직업 전환, 주택, 의료 등 분야에서 투자를 심화할 것임을 암시한다',
    summaryJa:
      '楊莉明は世界経済フォーラムで世界初の代理型 AI ガバナンスフレームワークを発表し、各国に対して積極的に AI ガバナンス規則を制定するよう呼びかけた。',
    summaryEn:
      "At the World Economic Forum, Josephine Teo unveils the world's first agentic AI governance framework and calls on nations to proactively shape AI governance rules.",
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=iblHEQPjFB0',
    channel: 'CNA',
  },
  {
    id: 'v005',
    title: '2026 财政预算案: AI 与就业的大力推进',
    titleKo: '2026 재정 예산안: AI와 고용의 강력한 추진',
    titleJa: '2026 年財政予算案：AI と雇用の大きな推進',
    titleEn: 'Budget 2026: a strong push on AI and jobs',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleKo: '싱가포르 총리',
    speakerTitleJa: 'シンガポール総理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerType: 'government',
    date: '2026-02-12',
    duration: '27:01',
    summary: 'CNA 深度解读预算案中 AI 相关举措,包括国家 AI 委员会、AI 税收优惠和劳动力转型。',
    summaryKo:
      'CNA가 예산안 중 AI 관련 조치를 심층 분석하며, 국가 AI 위원회, AI 세금 인센티브 및 노동력 전환을 다룹니다.',
    whyItMatters:
      '黄循财总理亲自出任国家 AI 委员会主席，并将 AI 补贴与岗位质量挂钩，标志着 AI 治理从产业补贴转向就业保障',
    whyItMattersEn:
      'Prime Minister Lawrence Wong personally assumes the chair of the National AI Committee and ties AI subsidies to job quality, marking a shift in AI governance from industry subsidies to employment protection.',
    whyItMattersJa:
      'ローレンス・ウォン総理が国家AI委員会の議長に自ら就任し、AI補助金を職位の品質と連動させ、AIガバナンスが産業補助金から雇用保障への転換を示しています。',
    whyItMattersKo:
      '황순푸 총리가 직접 국가 AI 위원회 의장을 맡고, AI 보조금을 일자리 품질과 연계하면서, AI 거버넌스가 산업 보조금에서 고용 보장으로 전환됨을 표시한다',
    summaryJa: 'CNA は予算案における AI 関連措置を詳細に解説し、国家 AI 委員会、AI 税額控除、労働力転型などを含む。',
    summaryEn:
      "CNA's in-depth read of AI-related Budget measures, including the National AI Council, AI tax incentives and workforce transformation.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=7y6F40CQ5UY',
    channel: 'CNA',
  },
  {
    id: 'v006',
    title: '黄循财总理 2026 财政预算案全文演讲',
    titleKo: '로런스 웡 총리 2026 재정 예산안 전문 연설',
    titleJa: '黄循財首相 2026 年財政予算案全文演説',
    titleEn: "PM Lawrence Wong's full Budget 2026 speech",
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleKo: '싱가포르 총리',
    speakerTitleJa: 'シンガポール総理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerType: 'government',
    date: '2026-02-12',
    duration: '90:19',
    summary: '黄循财总理发表预算案演讲,AI 成为核心主题,宣布设立国家 AI 委员会并亲自担任主席。',
    summaryKo:
      '로런스 웡 총리가 예산안 연설에서 AI가 핵심 주제가 되었으며, 국가 AI 위원회 설립을 선언하고 직접 의장을 맡기로 했습니다.',
    whyItMatters: '总理亲自挂帅国家 AI 委员会，标志 AI 治理升至元首级，也与 EP 门槛升至 6000 新元的外劳收紧形成对照',
    whyItMattersEn:
      'The Prime Minister personally leads the National AI Committee, marking AI governance elevated to the presidential level, contrasting with the tightening of foreign worker policies as the EP (Employment Pass) threshold rises to S$6,000.',
    whyItMattersJa:
      '総理が国家AI委員会を自ら指導し、AIガバナンスが首脳級に昇格することを示しており、EP閾値が6,000シンガポール・ドルに上昇して外国人労働者受け入れが厳格化していることと対照をなしています。',
    whyItMattersKo:
      '총리가 직접 국가 AI 위원회를 주도하면서, AI 거버넌스가 원수급으로 상향되고, EP 기준이 6,000 싱가포르 달러로 상향된 외국 근로자 수용 강화와 대조를 이룬다',
    summaryJa:
      '黄循財首相が予算案演説を発表し、AI が核心テーマとなり、国家 AI 委員会の設立と自らが委員長を務めることを宣言した。',
    summaryEn:
      'PM Lawrence Wong delivers the Budget speech with AI as a core theme, announcing the establishment of the National AI Council, which he will personally chair.',
    topicIds: ['national-strategy', 'advanced-manufacturing', 'connectivity', 'finance', 'healthcare'],
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=0tJKxkh9iFU',
    channel: 'govsg',
  },
  {
    id: 'v007',
    title: '新加坡对 AI 的看法已经转变: 杨莉明专访',
    titleKo: '싱가포르의 AI에 대한 입장이 변했습니다: 양리밍 전문 인터뷰',
    titleJa: 'シンガポールの AI に対する見方は変わった：楊莉明大臣インタビュー',
    titleEn: "Singapore's view of AI has shifted: Josephine Teo interview",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 발전 및 언론 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2026-02-11',
    duration: '22:15',
    summary: '杨莉明详述新加坡 AI 战略转型,从谨慎观望到全力拥抱,阐述政府如何系统性推动 AI 应用。',
    summaryKo:
      '양리밍이 싱가포르 AI 전략 전환을 상세히 설명하며, 신중한 관망에서 전폭적 수용으로의 변화, 그리고 정부가 어떻게 체계적으로 AI 응용을 추진하는지를 해설합니다.',
    whyItMatters:
      '公务员自建机器人已逾 3 万个，但企业 IKEA 时刻未至，暴露新加坡 AI 战略正从推广工具转向认证聚合者这一新支点',
    whyItMattersEn:
      'The civil service has already built over 30,000 robots, but the corporate "IKEA moment" has not yet arrived, revealing that Singapore\'s AI strategy is shifting from tool promotion to certified aggregator, a new pivot point.',
    whyItMattersJa:
      '公務員が自分で構築したロボットが既に3万を超えていますが、企業のIKEAモーメントはまだ来ておらず、シンガポールのAI戦略がツール推進から認証アグリゲーターというこの新しい支点へ転向していることを露呈しています。',
    whyItMattersKo:
      '공무원이 자체 구축한 로봇이 이미 30,000개를 넘었으나, 기업 차원의 IKEA 모멘트는 아직 도래하지 않았으며, 싱가포르 AI 전략이 도구 홍보에서 인증 통합자라는 새로운 전략적 지렛대로 전환 중임을 드러낸다',
    summaryJa:
      '楊莉明は、シンガポール AI 戦略の転型を詳述し、慎重な観察から全力の拥抱へと移行し、政府がいかに体系的に AI 応用を推し進めるかを阐述した。',
    summaryEn:
      "Josephine Teo details Singapore's AI strategic shift — from cautious observation to full embrace — and how the government systematically drives AI adoption.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=2q3XOqL_miU',
    channel: 'The Straits Times',
  },
  {
    id: 'v008',
    title: '杨莉明谈新加坡国家 AI 战略',
    titleKo: '양리밍이 말하는 싱가포르 국가 AI 전략',
    titleJa: '楊莉明、シンガポール国家 AI 戦略について語る',
    titleEn: "Josephine Teo on Singapore's national AI strategy",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 발전 및 언론 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2026-02-10',
    duration: '14:52',
    summary: '杨莉明全面介绍新加坡国家 AI 战略,涵盖人才培养、产业应用和国际合作三大支柱。',
    summaryKo:
      '양리밍이 싱가포르 국가 AI 전략을 종합적으로 소개하며, 인재 양성, 산업 응용 및 국제 협력의 세 가지 주요 기둥을 다룹니다.',
    whyItMatters:
      '总理预算演讲揭晓 AI 新举措前 48 小时定调，新加坡拟借 2027 年东盟主席国身份向区域输出这套数字发展框架',
    whyItMattersEn:
      'The Prime Minister sets the tone 48 hours before revealing AI initiatives in the budget speech, with Singapore preparing to export this digital development framework to the region leveraging its ASEAN presidency in 2027.',
    whyItMattersJa:
      '総理の予算演説でAI新施策が発表される48時間前にトーン設定され、シンガポールは2027年のASEAN議長国の身分を借りてこのデジタル開発フレームワークを地域に輸出することを計画しています。',
    whyItMattersKo:
      '총리 예산 연설이 AI 신규 조치를 공개하기 48시간 전에 기조를 설정했으며, 싱가포르가 2027년 동남아시아연합 의장국 신분을 활용하여 이 디지털 발전 체계를 지역에 수출할 예정이다',
    summaryJa: '楊莉明はシンガポール国家 AI 戦略を包括的に紹介し、人材育成、産業応用、国際協力の 3 つの柱を網羅した。',
    summaryEn:
      "Josephine Teo walks through Singapore's national AI strategy across three pillars: talent, industry, and international cooperation.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=v69BoHQ0LOE',
    channel: 'Mothership',
  },
  {
    id: 'v009',
    title: '为何新加坡视 AI 为机遇而非威胁',
    titleKo: '싱가포르가 AI를 위협이 아닌 기회로 보는 이유',
    titleJa: 'なぜシンガポールは AI を脅威ではなく機会と見なすのか',
    titleEn: 'Why Singapore sees AI as opportunity rather than threat',
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2026-02-03',
    duration: '03:49',
    summary: '尚达曼总统在达沃斯接受 Ian Bremmer 专访,阐述新加坡为何将 AI 视为劳动者的助力而非威胁。',
    summaryKo:
      '상달만 대통령이 다보스에서 Ian Bremmer의 전문 인터뷰에 응하며, 싱가포르가 AI를 노동자를 위한 도움으로 여기고 위협으로 여기지 않는 이유를 설명합니다.',
    whyItMatters: '尚达曼把新加坡 60% 的 AI 普及率变成分配能力的检验场，结果将成为同类小型开放经济体的参照',
    whyItMattersEn:
      "Tharman Shanmugaratnam transforms Singapore's 60% AI adoption rate into a testing ground for distribution capacity, with the results to serve as a reference point for similar small open economies.",
    whyItMattersJa:
      'タルマン・シャンムガラトナムはシンガポールの60%のAI普及率を配分能力のテストベッドに転換させ、その結果が同様の小型開放経済体のリファレンスになるでしょう。',
    whyItMattersKo:
      '상달만이 싱가포르의 60% AI 보급률을 분배 능력 검증장으로 전환하면서, 결과가 유사한 소규모 개방형 경제체의 참조가 될 것이다',
    summaryJa:
      '尚達曼大統領はダボスで Ian Bremmer のインタビューを受け、シンガポールがなぜ AI を労働者の支援ツールではなく脅威と見なさないのかを説明した。',
    summaryEn:
      'President Tharman Shanmugaratnam, in a Davos interview with Ian Bremmer, explains why Singapore views AI as an aid to workers rather than a threat.',
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=z3zMYQasDCc',
    channel: 'GZERO Media',
  },
  {
    id: 'v010',
    title: '新加坡如何在碎片化世界中航行',
    titleKo: '싱가포르가 파편화된 세계에서 어떻게 항해하는가',
    titleJa: 'シンガポールは分断化された世界をいかに航行するのか',
    titleEn: 'How Singapore navigates a fragmented world',
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2026-02-02',
    duration: '23:25',
    summary: '尚达曼总统与 Ian Bremmer 深入对谈 AI、全球秩序重塑及新加坡的应对战略。',
    summaryKo:
      '상달만 대통령과 Ian Bremmer가 AI, 글로벌 질서 재편 및 싱가포르의 대응 전략에 대해 심도 있게 대담합니다.',
    whyItMatters: '尚达曼把新加坡 60% 的 AI 普及率变成外交筹码,主张规则真空期小国应主动结盟,而非坐等大国定调',
    whyItMattersEn:
      "Tharman Shanmugaratnam leverages Singapore's 60% AI adoption rate as diplomatic leverage, arguing that small nations during a regulatory vacuum should actively form alliances rather than await larger powers' decisions.",
    whyItMattersJa:
      'タルマン・シャンムガラトナムはシンガポールの60%のAI普及率を外交カードに転換させ、ルール空白期に小国は主動的に同盟を結ぶべきであり、大国の定調を待つべきではないと主張しています。',
    whyItMattersKo:
      '상달만이 싱가포르의 60% AI 보급률을 외교적 지렛대로 전환하면서, 규칙 공백 기간에 소국이 적극 동맹을 결성해야 하고 대국의 기조 설정을 기다리지 말아야 한다고 주장한다',
    summaryJa:
      '尚達曼大統領は Ian Bremmer と深く対談し、AI、世界秩序の再構築およびシンガポールの対応戦略について議論した。',
    summaryEn:
      "President Tharman Shanmugaratnam in an in-depth conversation with Ian Bremmer on AI, the reshaping of global order, and Singapore's response strategy.",
    topic: '国际合作与对标',
    topicKo: '국제 협력과 벤치마크',
    topicJa: '国際協力とベンチマーク',
    topicEn: 'International Cooperation & Benchmarking',
    youtubeUrl: 'https://www.youtube.com/watch?v=04lklCautxI',
    channel: 'GZERO Media',
  },
  {
    id: 'v011',
    title: '新加坡将比多数国家更快面对 AI 挑战',
    titleKo: '싱가포르는 대다수 국가보다 더 빨리 AI 도전에 직면할 것입니다',
    titleJa: 'シンガポールはほとんどの国よりも早く AI チャレンジに直面するであろう',
    titleEn: 'Singapore will face the AI challenge sooner than most countries',
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2026-02-01',
    duration: '01:29',
    summary: '尚达曼总统指出新加坡因开放程度和经济结构,将比其他国家更快感受到 AI 的全面冲击。',
    summaryKo:
      '상달만 대통령은 싱가포르가 개방 정도와 경제 구조로 인해 다른 국가들보다 AI의 전면적 영향을 더 빨리 체감할 것이라고 지적합니다.',
    whyItMatters: '尚达曼 2026 年达沃斯讲话定调:新加坡 AI 战略应优先解决红利分配,而非单纯比拼竞速',
    whyItMattersEn:
      "In his 2026 Davos speech, Tharman Shanmugaratnam set the tone: Singapore's AI strategy should prioritize resolving the distribution of gains, rather than merely competing on speed.",
    whyItMattersJa:
      'タルマン・シャンムガラトナムは2026年のダボス講演でトーン設定しました：シンガポールのAI戦略は利益配分の解決を優先させるべきであり、単なるスピード競争ではないと。',
    whyItMattersKo:
      '상달만의 2026년 다보스 연설 기조: 싱가포르 AI 전략이 수익 분배 해결을 우선시해야 하며, 단순한 속도 경쟁에만 몰두해서는 안 된다',
    summaryJa:
      '尚達曼大統領は、シンガポールは開放度と経済構造のため、他国より早く AI の包括的な影響を感じるであろうと指摘した。',
    summaryEn:
      "President Tharman Shanmugaratnam argues that, given its openness and economic structure, Singapore will feel AI's full impact sooner than other countries.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=hKcA49D2HGA',
    channel: 'CNA',
  },
  {
    id: 'v012',
    title: '尚达曼总统 GZERO World 完整专访',
    titleKo: '상달만 대통령 GZERO World 완전 인터뷰',
    titleJa: '尚達曼大統領 GZERO World 完全インタビュー',
    titleEn: 'President Tharman: full GZERO World interview',
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2026-01-31',
    duration: '21:28',
    summary: '尚达曼总统全面阐述新加坡在 AI 时代的全球定位、劳动力转型策略和大国博弈中的角色。',
    summaryKo:
      '상달만 대통령이 AI 시대 싱가포르의 글로벌 위상, 노동력 전환 전략, 강대국 경쟁에서의 역할을 전면적으로 설명합니다.',
    whyItMatters: '美中科研直接对话已罕见，新加坡靠 2024 年 AI 大会聚拢 100 多名中国科学家，树立中立小国的稀缺先例',
    whyItMattersEn:
      'Direct dialogue between US and Chinese researchers has become rare, with Singapore bringing together over 100 Chinese scientists through its 2024 AI conference, establishing a rare precedent for a neutral small nation.',
    whyItMattersJa:
      '米中の科学研究における直接対話は既に稀になっており、シンガポールは2024年のAIカンファレンスで100人以上の中国科学者を集め、中立的小国の稀な先例を樹立しました。',
    whyItMattersKo:
      '미중 과학 연구 직접 대화가 이미 드물어졌으며, 싱가포르가 2024년 AI 대회를 통해 100명 이상의 중국 과학자를 집결시켜 중립 소국의 드문 선례를 수립했다',
    summaryJa:
      '尚達曼大統領は、AI 時代のシンガポールのグローバルな位置付け、労働力転型戦略、大国競争における役割を包括的に説明した。',
    summaryEn:
      "President Tharman Shanmugaratnam lays out Singapore's global positioning in the AI era, its workforce transformation strategy and its role amid great-power rivalry.",
    topic: '国际合作与对标',
    topicKo: '국제 협력과 벤치마크',
    topicJa: '国際協力とベンチマーク',
    topicEn: 'International Cooperation & Benchmarking',
    youtubeUrl: 'https://www.youtube.com/watch?v=wibU2_v9Wro',
    channel: 'GZERO Media',
  },
  {
    id: 'v013',
    title: '新加坡发布全球首个代理型 AI 治理框架',
    titleKo: '싱가포르, 전 세계 최초의 에이전트 AI 거버넌스 프레임워크 공개',
    titleJa: 'シンガポール、グローバル初の代理型 AI ガバナンスフレームワークを発表',
    titleEn: "Singapore releases the world's first agentic AI governance framework",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 개발 및 뉴스 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2026-01-22',
    duration: '08:19',
    summary: 'IMDA 在世界经济论坛上推出全球首个代理型 AI 治理框架,为自主 AI 系统建立部署规范。',
    summaryKo:
      'IMDA가 세계경제포럼에서 전 세계 최초의 에이전트 AI 거버넌스 프레임워크를 공개하고 자율 AI 시스템을 위한 배포 규범을 수립합니다.',
    whyItMatters: '新加坡趁全球监管空白,以 IMDA 非强制框架率先卡位代理型 AI 治理标准制定权',
    whyItMattersEn:
      "Singapore seizes the global regulatory vacuum, taking the lead with IMDA's non-binding framework to claim a position in setting standards for agentic AI governance.",
    whyItMattersJa:
      'シンガポールはグローバル規制の空白に乗じて、IMDAの非強制フレームワークでエージェント型AIガバナンス標準制定権を率先して確保しています。',
    whyItMattersKo:
      '싱가포르가 전 지구적 규제 공백을 틈타 IMDA 비강제 체계로 에이전트형 AI 거버넌스 표준 제정권을 선점한다',
    summaryJa:
      'IMDA は世界経済フォーラムでグローバル初の代理型 AI ガバナンスフレームワークを発表し、自主 AI システムの展開規範を確立した。',
    summaryEn:
      "IMDA launches the world's first agentic AI governance framework at the World Economic Forum, establishing deployment norms for autonomous AI systems.",
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스 및 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=V_OEfgtzJFg',
    channel: 'CNA',
  },
  {
    id: 'v014',
    title: '杨莉明在彭博新经济论坛谈 AI',
    titleKo: '양리밍, 블룸버그 신경제포럼에서 AI 논의',
    titleJa: '楊莉明、ブルームバーグ新経済フォーラムで AI について語る',
    titleEn: 'Josephine Teo on AI at the Bloomberg New Economy Forum',
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 개발 및 뉴스 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2025-11-19',
    duration: '27:26',
    summary: '杨莉明在彭博新经济论坛全面讨论新加坡 AI 战略、人才培养和全球治理合作。',
    summaryKo:
      '양리밍이 블룸버그 신경제포럼에서 싱가포르 AI 전략, 인재 양성 및 글로벌 거버넌스 협력을 전면적으로 논의합니다.',
    whyItMatters: '杨莉明摆明新加坡放弃全栈自建,以 99% GDP 由 SME 撑起为由,把能力建设定为国策,而非卷模型军备赛',
    whyItMattersEn:
      'Josephine Teo makes clear that Singapore is abandoning full-stack self-sufficiency, justifying with the fact that 99% of GDP is supported by SMEs, making capability building national policy rather than engaging in the model arms race.',
    whyItMattersJa:
      'ジョセフィン・テオがシンガポールがフルスタック自建を放棄することを明確にし、GDPの99%がSMEに支えられていることを理由に、能力構築を国策として定め、モデル軍備競争には巻き込まれていないと示しています。',
    whyItMattersKo:
      '양릿밍이 싱가포르가 전체 스택 자체 구축을 포기했음을 명확히 하고, GDP의 99%가 중소기업으로 지탱된다는 이유로, 역량 구축을 국책으로 설정했으며, 모델 무장 경쟁에는 뛰어들지 않는다',
    summaryJa:
      '楊莉明はブルームバーグ新経済フォーラムでシンガポール AI 戦略、人材育成およびグローバルガバナンス協力について包括的に論じた。',
    summaryEn:
      "At the Bloomberg New Economy Forum, Josephine Teo discusses Singapore's AI strategy, talent development and global governance cooperation.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=S5NeniPvDjU',
    channel: 'The Straits Times',
  },
  {
    id: 'v015',
    title: '杨莉明谈 AI 在中小企业、教育和社会中的角色',
    titleKo: '양리밍, 중소기업・교육・사회에서 AI의 역할 논의',
    titleJa: '楊莉明、AI の中小企業、教育および社会における役割について語る',
    titleEn: "Josephine Teo on AI's role in SMEs, education and society",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 개발 및 뉴스 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2025-11-19',
    duration: '06:17',
    summary: '杨莉明探讨 AI 如何赋能中小企业转型、重塑教育体系并惠及社会各阶层。',
    summaryKo:
      '양리밍이 AI가 어떻게 중소기업 전환을 촉진하고 교육 체계를 재구성하며 사회 전 계층에 이익을 제공하는지 탐색합니다.',
    whyItMatters:
      '制造业占新加坡 GDP 约 20%，新设制造业 AI 卓越中心把资源押注这一支柱产业，显示战略从通用赋能话术转向具体行业基建',
    whyItMattersEn:
      "Manufacturing accounts for approximately 20% of Singapore's GDP; the newly established Manufacturing AI Centre of Excellence stakes resources on this pillar industry, showing a shift in strategy from generic empowerment rhetoric to concrete sectoral infrastructure.",
    whyItMattersJa:
      '製造業がシンガポールのGDPの約20%を占める中、新たに設置された製造業AIセンターオブエクセレンスは資源をこの柱産業に賭け、戦略が汎用的エンパワーメント・レトリックから具体的産業インフラへの転換を示しています。',
    whyItMattersKo:
      '제조업이 싱가포르 GDP의 약 20%를 차지하며, 신설 제조업 AI 우수 센터가 이 기둥 산업에 자원을 베팅하면서, 전략이 일반형 역량 강화 수사에서 구체적 산업 인프라로 전환됨을 드러낸다',
    summaryJa:
      '楊莉明は、AI がいかに中小企業の転型を支援し、教育体系を再構築し、社会のあらゆる層に利益をもたらすかについて探究する。',
    summaryEn: 'Josephine Teo on how AI can help SMEs transform, reshape education, and reach every part of society.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=W2lLMv3CfaA',
    channel: 'The Business Times',
  },
  {
    id: 'v016',
    title: '尚达曼总统 ICCS 2025 演讲',
    titleKo: '상달만 대통령 ICCS 2025 연설',
    titleJa: '尚達曼大統領 ICCS 2025 演説',
    titleEn: "President Tharman's ICCS 2025 keynote",
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2025-11-17',
    duration: '29:51',
    summary: '尚达曼在国际网络安全周发表主旨演讲,讨论代理型 AI 和量子计算带来的安全挑战。',
    summaryKo:
      '상달만이 국제 사이버보안 주간에서 기조 연설을 발표하고 에이전트 AI와 양자 컴퓨팅이 초래하는 보안 과제를 논의합니다.',
    whyItMatters: '总统尚达曼在 ICCS 2025 演讲把 AI 算法放大列为社会分裂推手并为新加坡跟进欧盟数字服务法收紧监管定调',
    whyItMattersEn:
      'President Tharman Shanmugaratnam in his ICCS 2025 speech identifies AI algorithm amplification as a driver of social division and sets the tone for Singapore to follow the EU Digital Services Act in tightening regulation.',
    whyItMattersJa:
      '大統領のタルマン・シャンムガラトナムはICCS 2025の講演でAIアルゴリズムの増幅を社会分裂のドライバーとして位置付け、シンガポールがEUのデジタルサービス法に従って規制を強化することを定調しました。',
    whyItMattersKo:
      '대통령 상달만이 ICCS 2025 연설에서 AI 알고리즘 증폭을 사회 분열의 원인으로 나열하고 싱가포르가 유럽연합의 디지털 서비스법을 따라 규제를 강화할 것임을 기조로 설정했다',
    summaryJa:
      '尚達曼は国際サイバーセキュリティウィークで基調演説を行い、代理型 AI と量子コンピューティングがもたらすセキュリティチャレンジについて論じた。',
    summaryEn:
      'President Tharman Shanmugaratnam delivers a keynote at the International Cyber Conference Singapore (ICCS), addressing security challenges posed by agentic AI and quantum computing.',
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스 및 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=-8QS4cdRTus',
    channel: 'Tharman Shanmugaratnam',
  },
  {
    id: 'v017',
    title: 'LKY 公共政策学院: 工作、AI 与公共政策的角色',
    titleKo: 'LKY 공공정책대학원: 일자리, AI 및 공공정책의 역할',
    titleJa: '李光耀公共政策学院：仕事、AI および公共政策の役割',
    titleEn: 'LKY School of Public Policy: work, AI and the role of public policy',
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털 개발 및 뉴스 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2025-10-30',
    duration: '29:38',
    summary: '杨莉明在李光耀公共政策学院深度探讨 AI 时代的就业变革与公共政策应对。',
    summaryKo: '양리밍이 이광요우 공공정책대학원에서 AI 시대의 고용 변화와 공공정책 대응을 깊이 있게 탐색합니다.',
    whyItMatters: '当政策智库开始拿 25% 使用率说事，意味着 AI 战略 2.0 的短板已从设计转向执行落地',
    whyItMattersEn:
      'When policy think tanks begin citing a 25% adoption rate, it signals that the shortfall of AI Strategy 2.0 has shifted from design to implementation and deployment.',
    whyItMattersJa:
      '政策シンクタンクが25%の利用率について言及し始めたことは、AI戦略2.0の弱点が設計から実行・着地へシフトしたことを意味しています。',
    whyItMattersKo:
      '정책 싱크탱크가 25% 사용률로 말하기 시작했을 때, 이는 AI 전략 2.0의 약점이 설계에서 실행 구현으로 이동했음을 의미한다',
    summaryJa: '楊莉明は李光耀公共政策学院で、AI 時代の雇用変革と公共政策対応について深く探究した。',
    summaryEn:
      'At the Lee Kuan Yew School of Public Policy, Josephine Teo digs into how AI is shifting employment and what public policy should do about it.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=OEaCDyKvGRw',
    channel: 'Lee Kuan Yew School of Public Policy',
  },
  {
    id: 'v018',
    title: '黄循财总理接受英国金融时报专访',
    titleKo: '로런스 웡 총리, 영국 파이낸셜 타임스 전담 인터뷰',
    titleJa: '黄循財首相、英国フィナンシャル・タイムズ紙のインタビューを受ける',
    titleEn: 'PM Lawrence Wong interviewed by the Financial Times',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleKo: '싱가포르 총리',
    speakerTitleJa: 'シンガポール総理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerType: 'government',
    date: '2025-10-22',
    duration: '27:44',
    summary: '黄循财在金融时报专访中讨论后美国秩序下的全球格局,包括 AI 对新加坡经济的战略意义。',
    summaryKo:
      '로런스 웡이 파이낸셜타임스 인터뷰에서 미국 이후 질서 속 글로벌 환경과 AI가 싱가포르 경제에 가진 전략적 의의를 논의합니다.',
    whyItMatters:
      '黄循财松口允许美方在新加坡调查涉芯片企业,以保住美企 500 亿美元数字基建投资,为新加坡在 AI 芯片管控中选择配合而非中立划下先例',
    whyItMattersEn:
      "Lawrence Wong yields to allow the US to investigate chip-related enterprises in Singapore, preserving US companies' US$50 billion digital infrastructure investment, setting a precedent for Singapore to choose cooperation over neutrality in AI chip controls.",
    whyItMattersJa:
      'ローレンス・ウォンが米国がシンガポール国内でチップ関連企業の調査を行うことを認める意向を示し、米国企業の500億米ドルのデジタルインフラ投資を確保するため、シンガポールがAIチップ管理における協力を選択し、中立ではなく先例を確立しました。',
    whyItMattersKo:
      '황순푸가 미국이 싱가포르에서 반도체 관련 기업을 조사하도록 허용했으며, 미국 기업의 500억 달러 디지털 기반시설 투자를 보호하기 위해, AI 반도체 통제에서 싱가포르가 협력을 선택하고 중립을 포기함을 처음 선례로 설정했다',
    summaryJa:
      '黄循財はフィナンシャル・タイムズ紙のインタビューで、米国後の世界秩序およびシンガポール経済に対する AI の戦略的意義を含む、グローバル状況について論じた。',
    summaryEn:
      "In an FT interview, Lawrence Wong discusses the global order in a post-American era, including AI's strategic significance for Singapore's economy.",
    topic: '国际合作与对标',
    topicKo: '국제 협력과 벤치마크',
    topicJa: '国際協力とベンチマーク',
    topicEn: 'International Cooperation & Benchmarking',
    youtubeUrl: 'https://www.youtube.com/watch?v=NXSI4cCm3BM',
    channel: 'Financial Times',
  },
  {
    id: 'v019',
    title: '杨莉明在 CNBC 谈新加坡大胆的 AI 推进',
    titleKo: '양리밍, CNBC에서 싱가포르의 대담한 AI 추진에 대해 언급',
    titleJa: '楊莉明、CNBC でシンガポールの大胆な AI 推進について語る',
    titleEn: "Josephine Teo on CNBC: Singapore's bold AI push",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털개발·정보부 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2025-04-01',
    duration: '30:00',
    summary: '杨莉明在 CNBC Converge Live 活动上讨论新加坡 AI 战略、风险管控和人才培养。',
    summaryKo: '양리밍이 CNBC Converge Live 행사에서 싱가포르 AI 전략, 위험 관리 및 인재 양성에 대해 논의했습니다.',
    whyItMatters: '樟宜机场类比让新加坡官方放弃自研前沿模型竞赛,转而押注 500 亿美元基建撑起的枢纽定位',
    whyItMattersEn:
      "The Changi Airport analogy caused Singapore's authorities to abandon competing in frontier model development, instead betting on a hub position supported by US$50 billion in infrastructure.",
    whyItMattersJa:
      'チャンギ空港の類比がシンガポール官方が先端的モデル開発競争を放棄させ、500億米ドルのインフラに支えられたハブとしてのポジショニングに賭けさせました。',
    whyItMattersKo:
      '창이 공항 유추가 싱가포르 관계자를 자체 최첨단 모델 경쟁 포기로 이끌고, 500억 달러 기반시설이 받치는 허브 정위에 베팅하도록 전환했다',
    summaryJa: '楊莉明は CNBC Converge Live イベントでシンガポール AI 戦略、リスク管理および人材育成について論じた。',
    summaryEn:
      "At CNBC Converge Live, Josephine Teo discusses Singapore's AI strategy, risk management and talent development.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=nd9WEwc0hXA',
    channel: 'CNBC International',
  },
  {
    id: 'v020',
    title: '杨莉明鼓励劳动者提升基本 AI 技能',
    titleKo: '양리밍, 근로자의 기본 AI 기술 향상 권장',
    titleJa: '楊莉明、労働者に基本 AI スキルの向上を奨励',
    titleEn: 'Josephine Teo urges workers to build basic AI skills',
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털개발·정보부 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2025-05-27',
    duration: '09:01',
    summary: '杨莉明在亚洲科技大会上鼓励各行各业劳动者积极学习 AI 基础技能以保持竞争力。',
    summaryKo:
      '양리밍이 아시아 과학기술 대회에서 각 산업의 근로자들이 경쟁력을 유지하기 위해 AI 기초 기술을 적극적으로 학습할 것을 권장했습니다.',
    whyItMatters:
      '杨莉明称暂缓综合 AI 立法,转而用《职场公平法案》堵招聘偏见等风险,揭示新加坡监管靠现有法律打补丁而非新增专法',
    whyItMattersEn:
      "Josephine Teo states that comprehensive AI legislation is being deferred, with the Fair Employment Practices Act instead being used to address risks such as hiring bias, revealing that Singapore's regulation relies on patching existing laws rather than introducing new specialized legislation.",
    whyItMattersJa:
      'ジョセフィン・テオが包括的なAI法案の一時停止を表明し、代わりに『ワークプレイス・フェアネス・アクト』を使用して採用バイアスなどのリスクに対応し、シンガポール規制が既存法にパッチを当てることに依存しており、新規専門法ではないことを揭示しています。',
    whyItMattersKo:
      '양릿밍이 포괄적 AI 입법을 유보한다고 하면서, 대신 「직장 공정성법」으로 채용 편견 등 위험을 차단하고, 싱가포르 규제가 기존 법률에 패치를 적용하고 새로운 전문 법안을 추가하지 않음을 드러낸다',
    summaryJa:
      '楊莉明はアジア科学技術会議で、各業種の労働者に対して、競争力を維持するために AI 基礎スキルを積極的に学習するよう奨励した。',
    summaryEn:
      'At Asia Tech x Singapore, Josephine Teo urges workers across industries to actively learn foundational AI skills to remain competitive.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재 및 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=B8ROGZkRpmE',
    channel: 'CNA',
  },
  {
    id: 'v021',
    title: '尚达曼与比尔盖茨对话: 慈善亚洲峰会 2025',
    titleKo: '상달만과 빌 게이츠의 대화: 자선 아시아 정상회담 2025',
    titleJa: '尚達曼とビル・ゲイツの対談：慈善アジア・サミット 2025',
    titleEn: 'Tharman in conversation with Bill Gates: Philanthropy Asia Summit 2025',
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2025-05-05',
    duration: '34:36',
    summary: '尚达曼总统与比尔盖茨深入对话,探讨 AI 在公共卫生、教育和发展中的变革潜力。',
    summaryKo:
      '상달만 대통령과 빌 게이츠가 공중 보건, 교육 및 발전 분야에서 AI의 변혁적 잠재력을 탐색하며 깊이 있는 대화를 나누었습니다.',
    whyItMatters:
      '美国援助预算拟砍 80% 之际，盖茨基金会落子新加坡、深化与淡马锡、GIC 合作，新加坡正补位全球卫生与农业 AI 资金真空',
    whyItMattersEn:
      'As the US aid budget faces an 80% cut, the Bill & Melinda Gates Foundation is establishing a presence in Singapore and deepening cooperation with Temasek and GIC, with Singapore filling a global funding gap in health and agriculture AI.',
    whyItMattersJa:
      '米国の援助予算の80%削減が予定される一方、ゲイツ財団がシンガポールに拠点を置き、テマセクおよびGICとの協力を深化させ、シンガポールが保健・農業AIの資金空白をポジショニングしています。',
    whyItMattersKo:
      '미국 원조 예산이 80% 감축되려는 와중에, 게이츠 재단이 싱가포르에 진출하고 탐마싱, GIC와의 협력을 심화하면서, 싱가포르가 글로벌 보건과 농업 AI 자금 공백을 메우고 있다',
    summaryJa:
      '尚達曼大統領はビル・ゲイツと深く対談し、公衆衛生、教育および発展における AI の革新的可能性について探究した。',
    summaryEn:
      'President Tharman Shanmugaratnam and Bill Gates dig into what AI could change in public health, education and development.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=TchCCgLS7wk',
    channel: 'The Straits Times',
  },
  {
    id: 'v022',
    title: '何德华教授: AI 助力 600 万人变 6000 万',
    titleKo: '허덕화 교수: AI 도움으로 600만 인구가 6000만 규모 실현',
    titleJa: '何德華教授：AI が 600 万人を 6,000 万人に支援',
    titleEn: 'Prof Ho Teck Hua: AI helps 6 million people perform like 60 million',
    speaker: 'Ho Teck Hua',
    speakerTitle: 'AI Singapore 创始执行主席 / 南洋理工大学校长',
    speakerTitleKo: 'AI Singapore 창립 회장 / 난양공과대학교 총장',
    speakerTitleJa: 'AI Singapore 創始執行主席／南洋理工大学学長',
    speakerTitleEn: 'Founding Executive Chairman, AI Singapore / President, Nanyang Technological University',
    speakerType: 'academic',
    date: '2025-02-03',
    duration: '17:44',
    summary: '何德华教授阐述 AI 如何帮助新加坡以 600 万人口实现 6000 万人口的经济产出。',
    summaryKo:
      '허덕화 교수가 AI가 600만 인구의 싱가포르가 6000만 인구의 경제 산출을 달성하도록 어떻게 지원하는지 설명했습니다.',
    whyItMatters:
      '何德华身兼 AI Singapore 创始执行主席与南洋理工大学校长，以 10 倍产出叙事为新加坡人口结构短板的 AI 战略提供正当性',
    whyItMattersEn:
      "Ho Teck Hua serves as both founding chief executive of AI Singapore and president of Nanyang Technological University, using a 10-fold productivity narrative to justify Singapore's AI strategy for its population structure deficit.",
    whyItMattersJa:
      'ホー・テッファーがAI Singaporeの創設者執行会長およびナンヤン工科大学学長を兼務し、10倍産出のナラティブでシンガポールの人口構造の短所のAI戦略に正当性を提供しています。',
    whyItMattersKo:
      '호더화가 AI Singapore 창립 집행 의장과 난양이공대학교 총장을 겸임하면서, 10배 산출 내러티브로 싱가포르 인구 구조 약점의 AI 전략에 정당성을 제공한다',
    summaryJa:
      '何德華教授は、AI がいかにシンガポール 600 万人口で 6,000 万人口相当の経済産出を実現するのを支援するかについて説明した。',
    summaryEn:
      'Prof Ho Teck Hua explains how AI can help Singapore deliver the economic output of 60 million people with a population of 6 million.',
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=LcsCf7QtAy8',
    channel: 'zaobaosg',
  },
  {
    id: 'v023',
    title: 'NAIS 2.0: 新加坡国家 AI 战略官方介绍',
    titleKo: 'NAIS 2.0: 싱가포르 국가 AI 전략 공식 소개',
    titleJa: 'NAIS 2.0：シンガポール国家 AI 戦略公式紹介',
    titleEn: "NAIS 2.0: official introduction to Singapore's National AI Strategy",
    speaker: 'Smart Nation Singapore',
    speakerTitle: '新加坡智慧国办公室',
    speakerTitleKo: '싱가포르 스마트 국가 사무소',
    speakerTitleJa: 'シンガポール スマートネーション・デジタル政府オフィス',
    speakerTitleEn: 'Smart Nation Office, Singapore',
    speakerType: 'government',
    date: '2024-11-17',
    duration: '03:56',
    summary: '官方视频全面介绍新加坡国家 AI 战略 2.0 的核心内容、15 项行动计划和实施路径。',
    summaryKo:
      '공식 비디오는 싱가포르 국가 AI 전략 2.0의 핵심 내용, 15개 행동 계획 및 실행 경로를 종합적으로 소개합니다.',
    whyItMatters:
      'NAIS 2.0 将 2019 版的场景试点升级为超 10 亿新元投入算力与人才的基建战役，标志新加坡 AI 战略从示范工程转向举国级竞赛',
    whyItMattersEn:
      "NAIS 2.0 upgrades the 2019 edition's scenario pilots to an infrastructure campaign with over S$1 billion invested in computing power and talent, marking Singapore's AI strategy's shift from demonstration projects to a nationwide competition.",
    whyItMattersJa:
      'NAIS 2.0は2019年版のシナリオパイロットを10億シンガポール・ドル以上のコンピューティングと人材投資のインフラキャンペーンにアップグレードし、シンガポールのAI戦略がデモンストレーションプロジェクトから国家規模の競争への転換を示しています。',
    whyItMattersKo:
      'NAIS 2.0이 2019년 버전의 시나리오 시범 사업을 10억 싱가포르 달러 이상의 컴퓨팅 파워와 인재 투입 기반시설 전략으로 격상했으며, 싱가포르 AI 전략이 시범 프로젝트에서 국가 수준의 경쟁으로 전환됨을 표시한다',
    summaryJa: '公式動画はシンガポール国家 AI 戦略 2.0 の核心内容、15 の行動計画および実施経路を包括的に紹介した。',
    summaryEn:
      "Official video walking through Singapore's National AI Strategy 2.0 — core content, 15 action plans, and implementation roadmap.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=6qHBTi3YQIQ',
    channel: 'Smart Nation Singapore',
  },
  {
    id: 'v024',
    title: '新加坡: AI 工程师之国 - 杨莉明部长访谈',
    titleKo: '싱가포르: AI 엔지니어의 나라 - 양리밍 장관 인터뷰',
    titleJa: 'シンガポール：AI エンジニアの国 - 楊莉明大臣インタビュー',
    titleEn: 'Singapore: a nation of AI engineers — interview with Minister Josephine Teo',
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털개발·정보부 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2024-10-19',
    duration: '56:40',
    summary: '杨莉明做客 Latent Space 播客,深度讨论新加坡 AI 工业政策、人才战略和治理经验。',
    summaryKo:
      '양리밍이 Latent Space 팟캐스트에 출연하여 싱가포르 AI 산업 정책, 인재 전략 및 거버넌스 경험에 대해 깊이 있게 논의했습니다.',
    whyItMatters:
      '从 5,000 到 15,000 的人才目标叠加 AI Verify 与 Project Moonshot 双轨监管，印证新加坡以分层实用主义取代一刀切立法',
    whyItMattersEn:
      "The talent target escalation from 5,000 to 15,000 combined with dual-track regulation of AI Verify and Project Moonshot demonstrates Singapore's adoption of tiered pragmatism over one-size-fits-all legislation.",
    whyItMattersJa:
      '5,000から15,000への人材目標はAI VerifyおよびProject Moonshotの二軌制規制と重ね合わせられ、シンガポールが一律立法に代わって階層化された実用主義を採用していることを証明しています。',
    whyItMattersKo:
      '5,000명에서 15,000명으로의 인재 목표에 AI Verify와 Project Moonshot 이원 규제가 첨가된 것이 싱가포르가 계층화된 실용주의로 일괄적 입법을 대체함을 입증한다',
    summaryJa:
      '楊莉明は Latent Space ポッドキャストに出演し、シンガポール AI 産業政策、人材戦略およびガバナンス経験について深く論じた。',
    summaryEn:
      "On the Latent Space podcast, Josephine Teo discusses Singapore's AI industrial policy, talent strategy and governance experience in depth.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=diXpLlFd0Gg',
    channel: 'Latent Space',
  },
  {
    id: 'v025',
    title: '杨莉明谈 AI 如何提升新加坡金融服务业',
    titleKo: '양리밍, AI가 싱가포르 금융 서비스업 향상에 미치는 영향 논의',
    titleJa: '楊莉明、AI がシンガポール金融サービス業をいかに向上させるかについて語る',
    titleEn: "Josephine Teo on how AI uplifts Singapore's financial services industry",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털개발·정보부 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2025-10-06',
    duration: '09:49',
    summary: '杨莉明讨论 AI 在新加坡金融服务行业中的应用前景与监管平衡。',
    summaryKo: '양리밍이 싱가포르 금융 서비스 산업에서 AI의 응용 전망 및 규제 균형에 대해 논의했습니다.',
    whyItMatters:
      'AI 卓越中心从 30 多家增至 50 多家，Project Moonshot 补上生成式 AI 风险治理缺口，为其他监管机构提供可复制先例',
    whyItMattersEn:
      'AI Centres of Excellence expanded from over 30 to over 50, with Project Moonshot filling the gap in generative AI risk governance, providing a replicable precedent for other regulators.',
    whyItMattersJa:
      'AIセンターオブエクセレンスが30社以上から50社以上に増加し、Project Moonshotが生成型AIのリスク・ガバナンスのギャップを埋め、他の規制当局のための複製可能な先例を提供しています。',
    whyItMattersKo:
      'AI 우수 센터가 30개 이상에서 50개 이상으로 증가했고, Project Moonshot이 생성형 AI 위험 거버넌스 공백을 메우면서, 다른 규제 기구에 복제 가능한 선례를 제공한다',
    summaryJa: '楊莉明はシンガポール金融サービス産業における AI 応用の展望と規制均衡について論じた。',
    summaryEn:
      "Josephine Teo discusses prospects for AI applications in Singapore's financial services and the regulatory balance required.",
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=uMmtX9Jx_Ds',
    channel: 'The Straits Times',
  },
  {
    id: 'v026',
    title: '新加坡 AI 战略如何成为他国路线图',
    titleKo: '싱가포르 AI 전략이 어떻게 타국의 로드맵이 되었는가',
    titleJa: 'シンガポール AI 戦略がいかに他国の路線図となるか',
    titleEn: "How Singapore's AI strategy became a roadmap for other nations",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털개발정보부 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2024-09-04',
    duration: '24:46',
    summary: '《财富》杂志分析新加坡 AI 战略为何成为全球小型经济体的参考范本。',
    summaryKo: '포춘지가 분석한 싱가포르 AI 전략이 전 세계 소규모 경제의 참고 사례가 되는 이유',
    whyItMatters: '财富杂志将新加坡列为全球范本，但人均研发支出为美国 18 倍的投入门槛，多数中小经济体难以复制',
    whyItMattersEn:
      'Fortune magazine lists Singapore as a global model, but the per-capita R&D spending threshold of 18 times that of the US makes it difficult for most small and medium-sized economies to replicate',
    whyItMattersJa:
      'フォーチュン誌はシンガポールを世界規範として列挙していますが、一人当たり研究開発支出がアメリカの18倍の投資閾値であり、多くの中小規模経済体は複製が困難です。',
    whyItMattersKo:
      '포춘 매거진이 싱가포르를 글로벌 모범으로 지정했으나, 1인당 연구개발 지출이 미국의 18배에 달하는 높은 진입 장벽으로 인해 대부분의 중소 경제권은 이를 복제하기 어렵습니다.',
    summaryJa: '『フォーチュン』誌はシンガポール AI 戦略がなぜグローバルな小型経済の参考例となるのかを分析した。',
    summaryEn:
      "Fortune analyses why Singapore's AI strategy has become a reference model for small economies worldwide.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=cg3tg-BfLIs',
    channel: 'Fortune Magazine',
  },
  {
    id: 'v027',
    title: 'AI 治理需平衡雄心与谦逊: 尚达曼总统',
    titleKo: 'AI 거버넌스는 야심과 겸손의 균형이 필요: 샹다만 대통령',
    titleJa: 'AI ガバナンスは野心と謙虚さのバランスが必要：尚達曼大統領',
    titleEn: 'AI governance must balance ambition and humility: President Tharman',
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2024-05-29',
    duration: '01:42',
    summary: '尚达曼在亚洲科技大会上强调 AI 治理需要在雄心和谦逊之间取得平衡。',
    summaryKo: '샹다만이 아시아 기술 회의에서 AI 거버넌스가 야심과 겸손 사이에서 균형을 이루어야 한다고 강조했습니다.',
    whyItMatters:
      '尚达曼以总统身份在 2024-05-29 亚洲科技大会定调，为新加坡区别于欧盟强监管的创新优先路线背书，但未给出具体监管机制',
    whyItMattersEn:
      "On 2024-05-29, Tharman Shanmugaratnam, in his capacity as President, set the tone at the Asia Tech Summit to endorse Singapore's innovation-first approach distinct from the EU's stringent regulation, but did not provide specific regulatory mechanisms",
    whyItMattersJa:
      'タルマン・シャンムガラトナムは大統領として2024年5月29日のアジア技術会議で基調講演を行い、EUの強規制と区別されるシンガポールのイノベーション優先路線を支持しましたが、具体的な規制メカニズムは示しませんでした。',
    whyItMattersKo:
      '샹따르만이 2024-05-29 아시아 기술 컨퍼런스에서 대통령 신분으로 기조를 정했으며, 유럽연합의 강한 규제와 구별되는 싱가포르의 혁신 우선 노선을 지지했으나 구체적인 규제 메커니즘은 제시하지 않았습니다.',
    summaryJa: '尚達曼はアジア科学技術会議で、AI ガバナンスは野心と謙虚さの間で均衡を取ることが必要であると強調した。',
    summaryEn:
      'At Asia Tech x Singapore, President Tharman Shanmugaratnam stresses that AI governance must strike a balance between ambition and humility.',
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=8pcRC9cXeo0',
    channel: 'CNA',
  },
  {
    id: 'v028',
    title: '杨莉明在新加坡 AI 大会上的演讲',
    titleKo: '양리명이 싱가포르 AI 대회에서 한 연설',
    titleJa: '楊莉明、シンガポール AI 大会での演説',
    titleEn: "Josephine Teo's address at the Singapore Conference on AI",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡通讯及新闻部长',
    speakerTitleKo: '싱가포르 통신 및 뉴스부 장관',
    speakerTitleJa: 'シンガポール 通信及びニュース大臣',
    speakerTitleEn: 'Minister for Communications and Information, Singapore',
    speakerType: 'government',
    date: '2023-12-11',
    duration: '20:24',
    summary: '杨莉明在首届新加坡 AI 大会上发表演讲,配合 NAIS 2.0 发布阐述 AI 治理愿景。',
    summaryKo: '양리명이 제1회 싱가포르 AI 대회에서 발표를 통해 NAIS 2.0 출시와 함께 AI 거버넌스 비전을 제시했습니다.',
    whyItMatters:
      '新加坡首次以 SCAI 对标联合国高级咨询委员会、G7 广岛进程与英国 AI 安全峰会，试图复制新水外交模式抢占 AI 治理话语权',
    whyItMattersEn:
      'For the first time, Singapore benchmarks SCAI against the UN High-Level Advisory Commission, the G7 Hiroshima Process, and the UK AI Safety Summit, attempting to replicate its water diplomacy model to seize discourse power in AI governance',
    whyItMattersJa:
      'シンガポール初となるSCAIは国連上級諮問委員会、G7ヒロシマ・プロセス、英国AI安全サミットをベンチマークし、新しい外交戦略を複製してAI統治における発言権を占有しようとしています。',
    whyItMattersKo:
      '싱가포르가 처음으로 SCAI를 유엔 고위자문위원회, G7 히로시마 프로세스, 영국 AI 안전 정상회담과 벤치마킹하며 새로운 물 외교 모델을 복제하여 AI 거버넌스 담론권을 선점하려고 시도했습니다.',
    summaryJa:
      '楊莉明は首届シンガポール AI 大会で演説を行い、NAIS 2.0 の発表に合わせて AI ガバナンスのビジョンを説明した。',
    summaryEn:
      'At the inaugural Singapore Conference on AI, Josephine Teo delivers an address articulating the AI governance vision alongside the launch of NAIS 2.0.',
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=am869LAYsuo',
    channel: 'MDDI Singapore',
  },
  {
    id: 'v029',
    title: '尚达曼总统在哥伦比亚大学谈 AI 对新加坡的益处',
    titleKo: '샹다만 대통령이 컬럼비아 대학교에서 싱가포르에 대한 AI의 이점에 대해 논했습니다.',
    titleJa: '尚達曼大統領、コロンビア大学でシンガポール向け AI の利益について語る',
    titleEn: "President Tharman at Columbia University on AI's benefits for Singapore",
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2023-12-06',
    duration: '01:27',
    summary: '尚达曼在哥伦比亚大学世界领袖论坛上谈论 AI 对新加坡劳动力和经济的积极作用。',
    summaryKo:
      '샹다만이 컬럼비아 대학교 세계 리더십 포럼에서 AI가 싱가포르의 노동력과 경제에 미치는 긍정적 영향에 대해 논했습니다.',
    whyItMatters: '尚达曼在哥伦比亚大学公开为新加坡 AI 战略站台，将其定位为全球最快采用者而非模型研发者，回应人口缺口',
    whyItMattersEn:
      "Tharman Shanmugaratnam publicly championed Singapore's AI strategy at Columbia University, positioning it as the world's fastest adopter rather than a model developer, addressing the population gap",
    whyItMattersJa:
      'タルマン・シャンムガラトナムはコロンビア大学でシンガポールのAI戦略を公然と支持し、それをグローバル最速採用者として位置付け、モデル研究開発者ではなく人口不足への対応を明らかにしました。',
    whyItMattersKo:
      '샹따르만이 컬럼비아 대학교에서 공개적으로 싱가포르의 AI 전략을 지지하며, 모델 연구개발자가 아닌 전 지구적 최빠른 채택자로 포지셔닝했으며 인구 공백에 대응했습니다.',
    summaryJa:
      '尚達曼はコロンビア大学世界リーダーフォーラムでシンガポール労働力および経済に対する AI の積極的作用について論じた。',
    summaryEn:
      "At Columbia University's World Leaders Forum, President Tharman Shanmugaratnam speaks on AI's positive impact on Singapore's workforce and economy.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=SsCVAN4QG3w',
    channel: 'Columbia SIPA',
  },
  {
    id: 'v030',
    title: '尚达曼总统谈 AI 与就业: 新加坡金融科技节 2023',
    titleKo: '샹다만 대통령의 AI와 고용 논의: 싱가포르 핀테크 페스티벌 2023',
    titleJa: '尚達曼大統領、AI と雇用について語る：シンガポール フィンテック・フェスティバル 2023',
    titleEn: 'President Tharman on AI and jobs: Singapore FinTech Festival 2023',
    speaker: 'Tharman Shanmugaratnam',
    speakerTitle: '新加坡总统',
    speakerTitleKo: '싱가포르 대통령',
    speakerTitleJa: 'シンガポール大統領',
    speakerTitleEn: 'President of Singapore',
    speakerType: 'government',
    date: '2023-11-15',
    duration: '05:44',
    summary: '尚达曼在金融科技节上警告 AI 将比以往技术更快取代人类任务,呼吁加快劳动力转型。',
    summaryKo:
      '샹다만이 핀테크 페스티벌에서 AI가 이전 기술보다 더 빠르게 인간의 업무를 대체할 것이라고 경고하고, 노동력 전환을 가속화할 것을 촉구했습니다.',
    whyItMatters:
      '尚达曼在金融科技节把 AI 冲击列为十到十五年内最大转型挑战,凸显新加坡政策仍在应对体力劳动、还没跟上脑力工作的冲击',
    whyItMattersEn:
      "Tharman Shanmugaratnam listed AI impact as the biggest transformation challenge in the next ten to fifteen years at FinTech Festival, highlighting that Singapore's policy is still addressing the impact on manual labor and has yet to catch up with the impact on knowledge work",
    whyItMattersJa:
      'タルマン・シャンムガラトナムはフィンテック祭でAI衝撃を10～15年以内の最大の変革課題として位置付け、シンガポール政策がまだ身体労働への対応にとどまっており、知的労働への衝撃に追いついていないことを浮き彫りにしました。',
    whyItMattersKo:
      '샹따르만이 금융기술 페스티벌에서 AI의 영향을 향후 10년에서 15년 내 최대의 전환 과제로 명시했으며, 싱가포르의 정책이 육체 노동의 영향에는 대응하고 있지만 지적 노동의 영향에는 아직 따라가지 못하고 있음을 부각했습니다.',
    summaryJa:
      '尚達曼はフィンテック・フェスティバルで、AI がこれまでの技術よりもより速く人間のタスクを置き換えるであろうことに警告し、労働力転型を加速するよう呼びかけた。',
    summaryEn:
      'At the FinTech Festival, President Tharman Shanmugaratnam warns that AI will displace human tasks faster than previous technologies and calls for accelerated workforce transformation.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재 양성과 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=pN5_HwLNHsY',
    channel: 'Asia Biz Today',
  },
  {
    id: 'v031',
    title: '维文谈 AI 新监管范式的必要性',
    titleKo: '비완이 AI 신규제 패러다임의 필요성을 논하다',
    titleJa: '維文大臣、新たな AI 規制パラダイムの必要性について語る',
    titleEn: 'Vivian Balakrishnan on the need for a new regulatory paradigm for AI',
    speaker: 'Vivian Balakrishnan',
    speakerTitle: '新加坡外交部长',
    speakerTitleKo: '싱가포르 외교부 장관',
    speakerTitleJa: 'シンガポール外交大臣',
    speakerTitleEn: 'Minister for Foreign Affairs, Singapore',
    speakerType: 'government',
    date: '2023-09-19',
    duration: '01:23',
    summary: '维文部长指出传统监管方式不足以应对 AI,需要开辟新路径制定 AI 治理规则。',
    summaryKo:
      '비완 장관이 전통적 규제 방식이 AI에 대응하기에 부족하며, AI 거버넌스 규칙을 수립하기 위한 새로운 경로를 개척해야 한다고 지적했습니다.',
    whyItMatters: '新加坡将 2019 年模型 AI 治理框架,从国内软法工具升级为其在联合国场边推销的全球治理模板',
    whyItMattersEn:
      'Singapore has upgraded its 2019 model AI governance framework from a domestic soft law tool to a global governance template it is promoting at UN side events',
    whyItMattersJa:
      'シンガポールは2019年モデルのAI統治フレームワークを国内ソフトロー・ツールから、国連会議で推進するグローバル統治テンプレートへとアップグレードしました。',
    whyItMattersKo:
      '싱가포르가 2019년의 AI 거버넌스 프레임워크를 국내 소프트로우 도구에서 유엔 회의 측면에서 홍보하는 글로벌 거버넌스 템플릿으로 업그레이드했습니다.',
    summaryJa:
      '維文大臣は従来の規制方式は AI に対応するには不十分であり、AI ガバナンス規則の策定にために新しい道を切り開く必要があると指摘した。',
    summaryEn:
      'Minister Vivian Balakrishnan argues that traditional regulatory approaches are inadequate for AI and that new paths must be opened to develop AI governance rules.',
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=SJEgYYYWeDA',
    channel: 'CNA',
  },
  {
    id: 'v032',
    title: '新加坡发布 AI Verify 开源测试框架',
    titleKo: '싱가포르가 AI Verify 오픈소스 테스트 프레임워크를 출시했습니다.',
    titleJa: 'シンガポール、AI Verify オープンソーステストフレームワークを発表',
    titleEn: 'Singapore launches AI Verify open-source testing framework',
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡通讯及新闻部长',
    speakerTitleKo: '싱가포르 통신 및 뉴스부 장관',
    speakerTitleJa: 'シンガポール 通信及びニュース大臣',
    speakerTitleEn: 'Minister for Communications and Information, Singapore',
    speakerType: 'government',
    date: '2023-06-07',
    duration: '06:54',
    summary: '新加坡在亚洲科技大会上发布 AI Verify Foundation,建立全球首个 AI 治理测试开源社区。',
    summaryKo:
      '싱가포르가 아시아 기술 회의에서 AI Verify Foundation을 출시하여 전 세계 최초의 AI 거버넌스 테스트 오픈소스 커뮤니티를 구축했습니다.',
    whyItMatters:
      '新加坡把 IBM、微软、谷歌拉进 AI Verify Foundation，押注企业自愿自测而非强制立法，抢占全球 AI 治理标准话语权',
    whyItMattersEn:
      'Singapore has brought IBM, Microsoft, and Google into the AI Verify Foundation, betting on voluntary self-testing by enterprises rather than mandatory legislation, to seize discourse power in global AI governance standards',
    whyItMattersJa:
      'シンガポールはIBM、マイクロソフト、グーグルをAI Verify Foundationに引き込み、強制的法制化ではなく企業による自発的自己評価に賭けながら、グローバルAI統治標準における発言権を占有しています。',
    whyItMattersKo:
      '싱가포르가 IBM, 마이크로소프트, 구글을 AI Verify Foundation에 참여시켜, 강제 입법이 아닌 기업의 자발적 자가 검증에 베팅하며 전 지구적 AI 거버넌스 표준 담론권을 선점했습니다.',
    summaryJa:
      'シンガポールはアジア科学技術会議で AI Verify Foundation を発表し、グローバル初の AI ガバナンステストオープンソースコミュニティを確立した。',
    summaryEn:
      "At Asia Tech x Singapore, Singapore launches the AI Verify Foundation, establishing the world's first open-source community for AI governance testing.",
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=Cxm9i1Sswes',
    channel: 'CNA',
  },
  {
    id: 'v033',
    title: '维文在 NSCAI 全球新兴技术峰会上的演讲',
    titleKo: '웨이원의 NSCAI 글로벌 신흥기술 정상회담 연설',
    titleJa: '維文、NSCAI グローバル新興技術サミットでの演説',
    titleEn: "Vivian Balakrishnan's address at the NSCAI Global Emerging Technology Summit",
    speaker: 'Vivian Balakrishnan',
    speakerTitle: '新加坡外交部长 / 智慧国负责人',
    speakerTitleKo: '싱가포르 외교부 장관 / 스마트 싱가포르 담당자',
    speakerTitleJa: 'シンガポール外交大臣／スマートネーション責任者',
    speakerTitleEn: 'Minister for Foreign Affairs / Minister-in-charge of Smart Nation, Singapore',
    speakerType: 'government',
    date: '2021-07-14',
    duration: '20:53',
    summary: '维文在美国国家安全委员会 AI 峰会上阐述新加坡智慧国愿景和 AI 治理的国际合作。',
    summaryKo:
      '비완이 미국 국가안전보장회의의 AI 정상회의에서 싱가포르 스마트 싱가포르 비전 및 AI 거버넌스의 국제 협력을 설명했습니다.',
    whyItMatters: '维文借 NSCAI 平台喊话联合国建 AI 公约，意在把新加坡的诚实中间人定位，转化为中美博弈中的规则制定筹码',
    whyItMattersEn:
      "Vivian Balakrishnan used the NSCAI platform to call for an AI convention at the United Nations, intending to convert Singapore's positioning as an honest intermediary into a rule-making bargaining chip in the US-China contest",
    whyItMattersJa:
      'ビビアン・バラクリシュナンはNSCAIプラットフォームを借り国連にAI条約構築を主張し、シンガポールの誠実な仲介者としての位置付けを中米競争におけるルール制定チップに転換させることを意図しています。',
    whyItMattersKo:
      '웨이원이 NSCAI 플랫폼을 통해 유엔에 AI 협약 수립을 촉구했으며, 싱가포르의 정직한 중개자로서의 입지를 미-중 경쟁에서의 규칙 제정 수단으로 전환하려는 의도를 드러냈습니다.',
    summaryJa:
      '維文は米国国家安全保障委員会 AI サミットでシンガポールスマートネーション・ビジョンおよび AI ガバナンスの国際協力について説明した。',
    summaryEn:
      "At the US National Security Commission on AI summit, Vivian Balakrishnan articulates Singapore's Smart Nation vision and international cooperation on AI governance.",
    topic: '国际合作与对标',
    topicKo: '국제 협력과 벤치마크',
    topicJa: '国際協力とベンチマーク',
    topicEn: 'International Cooperation & Benchmarking',
    youtubeUrl: 'https://www.youtube.com/watch?v=UmXtuIzIjjQ',
    channel: 'Vivian Balakrishnan',
  },
  {
    id: 'v034',
    title: '新加坡科技论坛 2019: AI 在新加坡的深度探讨',
    titleKo: '싱가포르 기술 포럼 2019: 싱가포르 AI에 대한 심층 토론',
    titleJa: 'シンガポール科学技術フォーラム 2019：シンガポール における AI の深度探究',
    titleEn: 'Singapore Tech Forum 2019: an in-depth look at AI in Singapore',
    speaker: 'Ho Teck Hua',
    speakerTitle: 'AI Singapore 创始执行主席',
    speakerTitleKo: 'AI Singapore 창립 집행 의장',
    speakerTitleJa: 'AI Singapore 創始執行主席',
    speakerTitleEn: 'Founding Executive Chairman, AI Singapore',
    speakerType: 'academic',
    date: '2019-06-07',
    duration: '46:02',
    summary: 'AI Singapore 创始主席何德华等专家深入讨论新加坡 AI 生态建设和产业应用前景。',
    summaryKo:
      'AI Singapore 창립 의장 호덕화 등 전문가가 싱가포르 AI 생태계 건설과 산업 응용 전망을 심도 있게 논의합니다.',
    whyItMatters:
      '何德华的数据立方思路揭示新加坡 AI 战略的真正底牌：靠 NRIC 打通全民数据，把人口规模劣势换成数据密度优势',
    whyItMattersEn:
      "Ho Teck Hua's data cube approach reveals the true trump card of Singapore's AI strategy: leveraging NRIC to unlock nationwide data, converting the population scale disadvantage into a data density advantage",
    whyItMattersJa:
      'ホー・トーホアのデータキューブ戦略がシンガポールAI戦略の本当の切り札を明かにしています：NRICによって全国民データをつなぎ、人口規模の劣勢をデータ密度の優位性に変えることです。',
    whyItMattersKo:
      '허더화의 데이터 큐브 사고방식은 싱가포르 AI 전략의 진정한 카드를 드러냅니다: NRIC을 통해 전국민 데이터를 연결하여 인구 규모 열세를 데이터 밀도 우위로 전환합니다.',
    summaryJa:
      'AI Singapore 創始主席何德華ら専門家はシンガポール AI エコシステム構築および産業応用展望について深く論じた。',
    summaryEn:
      "AI Singapore founding chairman Ho Teck Hua and other experts talk through how Singapore's AI scene is being built out and where industrial applications are heading.",
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=uSmV2rg0Z3s',
    channel: 'Singapore Global Network',
  },
  {
    id: 'v035',
    title: 'IMDA 官方介绍: AI Verify 治理测试框架',
    titleKo: 'IMDA 공식 소개: AI Verify 거버넌스 테스트 프레임워크',
    titleJa: 'IMDA 公式紹介：AI Verify ガバナンステストフレームワーク',
    titleEn: 'IMDA official introduction: the AI Verify governance testing framework',
    speaker: 'IMDA Singapore',
    speakerTitle: '新加坡资讯通信媒体发展局',
    speakerTitleKo: '싱가포르 정보통신미디어발전청',
    speakerTitleJa: 'シンガポール 資訊通信メディア発展局',
    speakerTitleEn: 'Infocomm Media Development Authority (IMDA), Singapore',
    speakerType: 'government',
    date: '2023-01-15',
    duration: '04:45',
    summary: 'IMDA 官方视频介绍全球首个 AI 治理测试框架和工具包 AI Verify 的功能与应用。',
    summaryKo:
      'IMDA 공식 영상은 글로벌 최초의 AI 거버넌스 테스트 프레임워크 및 도구 AI Verify의 기능과 응용을 소개합니다.',
    whyItMatters: 'IMDA 2023 年推出全球首个 AI Verify 测试工具包，用自愿自评替代硬性立法，抢先卡位国际治理标准制定权',
    whyItMattersEn:
      "IMDA launched the world's first AI Verify testing toolkit in 2023, using voluntary self-assessment to replace mandatory legislation, to pre-empt the rule-making authority in international governance standards",
    whyItMattersJa:
      'IMDAは2023年にグローバル初のAI Verifyテスト・ツールキットを推出し、厳格な法制化の代わりに自発的自己評価を使用することで、国際統治標準制定権を先制的に占有しました。',
    whyItMattersKo:
      'IMDA가 2023년 전 지구적 최초의 AI Verify 테스트 도구 모음을 출시하여, 자발적 자기평가로 강제 입법을 대체하며 국제 거버넌스 표준 제정권을 선점했습니다.',
    summaryJa:
      'IMDA 公式動画はグローバル初の AI ガバナンステストフレームワークおよびツールキット AI Verify の機能と応用を紹介した。',
    summaryEn:
      "Official IMDA video introducing the features and applications of AI Verify — the world's first AI governance testing framework and toolkit.",
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=8NfNN1heFQY',
    channel: 'IMDA Singapore',
  },
  {
    id: 'v036',
    title: '杨莉明谈新加坡 AI 优先事项与在线安全保护措施',
    titleKo: '양리밍이 싱가포르 AI 우선순위 및 온라인 안전 보호 조치를 논의합니다.',
    titleJa: '楊莉明、シンガポール AI 優先事項およびオンラインセーフティ保護措置について語る',
    titleEn: "Josephine Teo on Singapore's AI priorities and online safety safeguards",
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털개발정보부 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2026-03-31',
    duration: '45:00',
    summary: '杨莉明在 Lorong AI 媒体问答会上详述 AI 双语人才、AI 代理治理、国家 AI 影响计划及 AI 对职场的影响。',
    summaryKo:
      '양리밍이 Lorong AI 미디어 질의응답 회의에서 AI 이중언어 인재, AI 에이전트 거버넌스, 국가 AI 영향 계획 및 AI가 직장에 미치는 영향을 상세히 설명합니다.',
    whyItMatters: '总理亲自挂帅、6 位部长参与的国家 AI 委员会成立，标志 AI 治理从部门事务升级为跨部门国家议程',
    whyItMattersEn:
      'The establishment of the national AI committee, personally led by the Prime Minister with participation from six ministers, marks the upgrade of AI governance from a departmental matter to a cross-departmental national agenda',
    whyItMattersJa:
      '総理大臣が自ら指揮し、6人の部長が参与した国家AI委員会が設立され、AI統治が部門事務からクロスセクタル国家アジェンダへアップグレードしたことを示しています。',
    whyItMattersKo:
      '총리가 직접 지휘하고 6명의 부장관이 참여하는 국가 AI 위원회가 설립되었으며, AI 거버넌스가 부서 업무에서 부처 간 국가 의제로 상향되었음을 표시합니다.',
    summaryJa:
      '楊莉明は Lorong AI メディアQ&A セッションで、AI バイリンガル人材、AI エージェント・ガバナンス、国家 AI インパクト計画および AI の職場への影響について詳述した。',
    summaryEn:
      "At a Lorong AI media Q&A, Josephine Teo details bilingual AI talent, agentic AI governance, the National AI Impact Plan, and AI's impact on the workplace.",
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략 및 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=MDNcHufhR74',
    channel: 'The Straits Times',
  },
  {
    id: 'v037',
    title: '杨莉明谈 AI 企业采用与在线安全监管',
    titleKo: '양리밍이 AI 기업 도입과 온라인 안전 규제를 논의합니다.',
    titleJa: '楊莉明、AI 企業採用およびオンラインセーフティ規制について語る',
    titleEn: 'Josephine Teo on enterprise AI adoption and online safety regulation',
    speaker: 'Josephine Teo',
    speakerTitle: '新加坡数码发展及新闻部长',
    speakerTitleKo: '싱가포르 디지털개발정보부 장관',
    speakerTitleJa: 'シンガポール デジタル開発及びニュース大臣',
    speakerTitleEn: 'Minister for Digital Development and Information, Singapore',
    speakerType: 'government',
    date: '2026-03-31',
    duration: '02:30',
    summary: '杨莉明表示政府准备在 AI 企业采用未达预期效果时进行干预,同时发布 IMDA 第二份在线安全评估报告。',
    summaryKo:
      '양리밍이 정부가 AI 기업 도입이 예상 효과에 못 미칠 때 개입할 준비가 되어 있다고 표현하며, 동시에 IMDA 제2차 온라인 안전 평가 보고서를 발표합니다.',
    whyItMatters:
      'AI 就业冲击堪比疫情,若 10000 家企业、100000 人目标落空,政府将复制 SG United 直接介入,新加坡 AI 政策首度亮出干预底牌',
    whyItMattersEn:
      "The AI employment impact is comparable to the pandemic; if the targets of 10,000 enterprises and 100,000 people fall through, the government will replicate SG United to intervene directly—Singapore's AI policy reveals its intervention card for the first time",
    whyItMattersJa:
      'AI雇用衝撃はパンデミックに相当し、10,000社の企業と100,000人の目標が未達成の場合、政府はSG Unitedを複製して直接介入し、シンガポールAI政策が初めて介入の切り札を明かします。',
    whyItMattersKo:
      'AI 고용 영향은 팬데믹에 필적하며, 만 개의 기업과 10만 명의 목표가 실현되지 않으면 정부는 SG United를 복제하여 직접 개입할 것이며, 싱가포르 AI 정책이 처음으로 개입의 카드를 드러냈습니다.',
    summaryJa:
      '楊莉明は政府が AI 企業採用が期待効果を達成しない場合に干渉する準備ができていると表明し、同時に IMDA 第 2 回オンラインセーフティ評価報告書を発表した。',
    summaryEn:
      "Josephine Teo says the government is prepared to intervene if enterprise AI adoption falls short of expected outcomes, while releasing IMDA's second Online Safety Assessment Report.",
    topic: 'AI 治理与监管',
    topicKo: 'AI 거버넌스와 규제',
    topicJa: 'AI ガバナンスと規制',
    topicEn: 'AI Governance & Regulation',
    youtubeUrl: 'https://www.youtube.com/watch?v=QhoxB9y113M',
    channel: 'CNA',
  },
  {
    id: 'v038',
    title: '经济策略评审: 全球竞争力委员会——AI 重塑经济格局',
    titleKo: '경제 전략 평가: 글로벌 경쟁력 위원회——AI가 경제 형태를 재형성하다',
    titleJa: '経済戦略評価：グローバル競争力委員会——AI が経済格局を再構築',
    titleEn: 'Economic Strategy Review: Global Competitiveness Committee — AI reshapes the economy',
    speaker: 'Lawrence Wong',
    speakerTitle: '新加坡总理',
    speakerTitleKo: '싱가포르 총리',
    speakerTitleJa: 'シンガポール総理',
    speakerTitleEn: 'Prime Minister of Singapore',
    speakerType: 'government',
    date: '2026-03-12',
    duration: '03:30',
    summary: '经济策略评审揭示新加坡如何在 AI 重塑全球格局的背景下保持竞争力,从科技枢纽到本土企业国际化。',
    summaryKo:
      '경제 전략 평가는 AI가 글로벌 형태를 재형성하는 배경 속에서 싱가포르가 경쟁력을 유지하는 방법을 드러냅니다. 기술 허브에서 현지 기업의 국제화까지.',
    whyItMatters:
      'ESR 委员会 1 将经济战略重心从依赖跨国公司转向培育本土冠军企业，是新加坡应对自由贸易秩序瓦解与 AI 重塑经济的关键转向',
    whyItMattersEn:
      "The ESR Committee 1 shift of economic strategy focus from reliance on multinational corporations to cultivating homegrown champion enterprises is Singapore's key pivot to address the collapse of the free-trade order and economic reshaping by AI",
    whyItMattersJa:
      'ESR委員会1が経済戦略の重点を多国籍企業への依存から地元チャンピオン企業の育成へシフトさせることは、自由貿易秩序の崩壊とAIによる経済再構築に対応するシンガポールの重要な転向です。',
    whyItMattersKo:
      'ESR 위원회 1이 경제 전략의 초점을 다국적 기업에 대한 의존에서 토착 우량 기업 육성으로 전환하였으며, 이는 자유 무역 질서의 붕괴와 AI의 경제 재편에 대응하는 싱가포르의 핵심 전환입니다.',
    summaryJa:
      '経済戦略評価は、AI がグローバル格局を再構築する背景の下で、シンガポールがいかに競争力を維持するかを明らかにし、科学技術ハブから地元企業の国際化へ。',
    summaryEn:
      'The Economic Strategy Review lays out how Singapore stays competitive as AI reshapes the global economy — from tech hub status to taking homegrown firms global.',
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략 및 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=a86yBs7k3hs',
    channel: 'govsg',
  },
  {
    id: 'v039',
    title: 'HSC Pipeline Engineering: 用 RAG AI 构建工程知识库',
    titleKo: 'HSC Pipeline Engineering: RAG AI를 통한 공학 지식 기지 구축',
    titleJa: 'HSC パイプラインエンジニアリング：RAG AI でエンジニアリングナレッジベースを構築',
    titleEn: 'HSC Pipeline Engineering: building an engineering knowledge base with RAG AI',
    speaker: 'HSC Pipeline Engineering',
    speakerTitle: 'AISG LADP 参与企业',
    speakerTitleKo: 'AISG LADP 참여 기업',
    speakerTitleJa: 'AISG LADP 参加企業',
    speakerTitleEn: 'AISG LADP participating company',
    speakerType: 'industry',
    date: '2026-03-20',
    duration: '05:00',
    summary: 'HSC Pipeline 通过 AISG LADP 计划开发本地部署的 RAG AI 知识库,打破工程知识孤岛,提升决策效率。',
    summaryKo:
      'HSC Pipeline은 AISG LADP 계획을 통해 로컬 배포 RAG AI 지식 기지를 개발하여 엔지니어링 지식 고립을 깨뜨리고 의사결정 효율성을 높입니다.',
    whyItMatters: '3 天等待被压缩到即时应答,证明 AISG LADP 能把 RAG 落地到传统土木工程一线,而非停留在科技企业试点',
    whyItMattersEn:
      'A 3-day wait compressed to instant response proves that AISG LADP can land RAG on the front lines of traditional civil engineering, rather than remaining confined to tech company pilots',
    whyItMattersJa:
      '3日間の待機期間がインスタント対応に圧縮されたことで、AISG LADPがRAGを従来の土木工学の最前線に実装できることが証明され、テクノロジー企業のパイロットにとどまらないことが示されました。',
    whyItMattersKo:
      '3일 대기가 즉각적인 응답으로 압축되었으며, AISG LADP가 RAG를 기술 기업 시범 단계에 머물러 있지 않고 전통 토목 공학 최전선에 적용할 수 있음을 증명합니다.',
    summaryJa:
      'HSC Pipeline は AISG LADP プログラムを通じてローカルデプロイ RAG AI ナレッジベースを開発し、エンジニアリングナレッジのサイロを破壊し、意思決定効率を向上させた。',
    summaryEn:
      'Through the AISG LADP programme, HSC Pipeline built a locally deployed RAG AI knowledge base, breaking down engineering-knowledge silos and improving decision-making efficiency.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=tmPl5_pW5Lg',
    channel: 'AI Singapore',
  },
  {
    id: 'v040',
    title: 'YTL PowerSeraya: LLM 赋能电力市场规则分析',
    titleKo: 'YTL PowerSeraya: LLM을 통한 전력 시장 규칙 분석',
    titleJa: 'YTL PowerSeraya：LLM が電力市場ルール分析を赋能',
    titleEn: 'YTL PowerSeraya: LLMs power electricity market rule analysis',
    speaker: 'YTL PowerSeraya',
    speakerTitle: 'AISG LADP 参与企业',
    speakerTitleKo: 'AISG LADP 참여 기업',
    speakerTitleJa: 'AISG LADP 参加企業',
    speakerTitleEn: 'AISG LADP participating company',
    speakerType: 'industry',
    date: '2026-02-20',
    duration: '05:00',
    summary: '新加坡电力公司 YTL PowerSeraya 通过 LADP 构建电力市场规则专用 LLM,实现报告自动分析与规则查询。',
    summaryKo:
      '싱가포르 전력 회사 YTL PowerSeraya는 LADP를 통해 전력 시장 규칙 전용 LLM을 구축하여 보고서 자동 분석 및 규칙 조회를 실현합니다.',
    whyItMatters:
      'YTL PowerSeraya 通过 AISG LADP 把电力市场规则封装成专用 LLM，为能源等关键基础设施行业的合规自动化立了范例',
    whyItMattersEn:
      'YTL PowerSeraya encapsulated electricity market rules into a proprietary LLM through AISG LADP, setting an example for compliance automation in energy and other critical infrastructure sectors',
    whyItMattersJa:
      'YTL PowerSerayaはAISG LADPを通じて電力市場規則を専用LLMにカプセル化し、エネルギーなどのクリティカルインフラストラクチャ産業のコンプライアンス自動化の先例を設立しました。',
    whyItMattersKo:
      'YTL PowerSeraya가 AISG LADP를 통해 전력 시장 규칙을 전용 LLM으로 캡슐화하여, 에너지 등 핵심 기반시설 산업의 규정 준수 자동화를 위한 선례를 제시했습니다.',
    summaryJa:
      'シンガポール電力会社 YTL PowerSeraya は LADP を通じて電力市場ルール専用 LLM を構築し、レポート自動分析とルール照会を実現した。',
    summaryEn:
      'Singapore power company YTL PowerSeraya used LADP to build an LLM specialised in electricity market rules, enabling automated report analysis and rule queries.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=j-8H26FUOz4',
    channel: 'AI Singapore',
  },
  {
    id: 'v041',
    title: 'Skybots: 从 RPA 到 LLM 驱动的智能客服',
    titleKo: 'Skybots: RPA에서 LLM 기반 지능형 고객 서비스로',
    titleJa: 'Skybots：RPA から LLM 駆動のインテリジェントカスタマーサービスへ',
    titleEn: 'Skybots: from RPA to LLM-powered customer service',
    speaker: 'Skybots',
    speakerTitle: 'AISG LADP 参与企业',
    speakerTitleKo: 'AISG LADP 참여 기업',
    speakerTitleJa: 'AISG LADP 参加企業',
    speakerTitleEn: 'AISG LADP participating company',
    speakerType: 'industry',
    date: '2026-01-15',
    duration: '05:00',
    summary: '会计科技公司 Skybots 通过 LADP 将 RPA 升级为 LLM 驱动的智能客服,处理复杂会计工作流查询。',
    summaryKo:
      '회계 기술 회사 Skybots는 LADP를 통해 RPA를 LLM 기반 지능형 고객 서비스로 업그레이드하여 복잡한 회계 워크플로우 쿼리를 처리합니다.',
    whyItMatters: 'LADP 培训成果已输出至香港、非洲、不丹，证明新加坡 AI 赋能方法论具备跨国复制价值',
    whyItMattersEn:
      "LADP training outcomes have been exported to Hong Kong, Africa, and Bhutan, demonstrating that Singapore's AI empowerment methodology has cross-border replication value",
    whyItMattersJa:
      'LADP研修成果は香港、アフリカ、ブータンへ出力されており、シンガポールのAI支援方法論が国境を超えた複製価値を有することが証明されています。',
    whyItMattersKo:
      'LADP 교육 성과가 홍콩, 아프리카, 부탄으로 수출되었으며, 싱가포르의 AI 역량 강화 방법론이 국가 간 복제 가치를 갖추고 있음을 증명합니다.',
    summaryJa:
      '会計科学技術企業 Skybots は LADP を通じて RPA を LLM 駆動のインテリジェントカスタマーサービスにアップグレードし、複雑な会計ワークフロー照会を処理した。',
    summaryEn:
      'Accounting-tech firm Skybots used LADP to upgrade RPA into LLM-powered customer service, handling complex accounting workflow queries.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=AdLReCusi4c',
    channel: 'AI Singapore',
  },
  {
    id: 'v042',
    title: '首届新加坡国家 AI 奥林匹克竞赛',
    titleKo: '첫 번째 싱가포르 국가 AI 올림픽 경기',
    titleJa: '最初のシンガポール国家 AI オリンピック競技大会',
    titleEn: 'Inaugural Singapore National AI Olympiad',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-08-05',
    duration: '03:00',
    summary: '由 AI Singapore 与 NTU 联合举办、MOE 和 MDDI 支持的首届国家 AI 奥赛,120 多名学生参与 AI 技能挑战。',
    summaryKo:
      'AI Singapore와 NTU가 공동 개최하고 MOE 및 MDDI가 지원한 첫 번째 국가 AI 올림피아드에 120명 이상의 학생이 AI 기술 챌린지에 참여했습니다.',
    whyItMatters: 'MOE、MDDI 首次为 AI 单独开辟奥赛通道，标志着新加坡从中学阶段就建立起对接北京国际赛的人才选拔体系',
    whyItMattersEn:
      "MOE and MDDI opened a dedicated Olympiad pathway for AI for the first time, marking Singapore's establishment of a talent selection system interfacing with the Beijing International Competition from the secondary school stage",
    whyItMattersJa:
      'MOEとMDDIがAIのためにオリンピアード通路を初めて独立して開設し、シンガポールが中学段階から北京国際大会に連接する人材選抜システムを構築したことを示しています。',
    whyItMattersKo:
      'MOE와 MDDI가 처음으로 AI를 위해 올림피아드 별도 경로를 개설했으며, 중학 단계부터 베이징 국제 대회와 연결되는 인재 선발 체계를 확립했음을 표시합니다.',
    summaryJa:
      'AI Singapore と NTU が共同で開催し、MOE と MDDI がサポートした最初の国家 AI オリンピック、120 名を超える学生が AI スキルチャレンジに参加した。',
    summaryEn:
      'Co-organised by AI Singapore and NTU and supported by MOE and MDDI, the inaugural National AI Olympiad drew over 120 students to compete in AI skills challenges.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=BHGbHhcnDrs',
    channel: 'AI Singapore',
  },
  {
    id: 'v043',
    title: '从国家赛到国际赛: 新加坡 AI 奥赛之路',
    titleKo: '국가 경기에서 국제 경기까지: 싱가포르 AI 올림피아드의 여정',
    titleJa: '国内大会から国際大会へ：シンガポール AI オリンピックの道',
    titleEn: "From national to international: Singapore's path through the AI Olympiad",
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-07-03',
    duration: '03:00',
    summary: '记录新加坡从建立国家 AI 奥赛到在国际 AI 奥赛取得历史性成绩的历程,展示 AI 人才培养成果。',
    summaryKo:
      '싱가포르가 국가 AI 올림피아드 설립부터 국제 AI 올림피아드에서 역사적 성과를 달성하는 여정을 기록하며 AI 인재 양성 성과를 보여줍니다.',
    whyItMatters:
      '两枚金牌拿下后 NAI 选拔常态化，AI Singapore 已把奥赛变成从青少年到中年的持续人才管道，而非一次性荣誉',
    whyItMattersEn:
      'After winning two gold medals, NAI selection has become routine; AI Singapore has transformed the Olympiad into a continuous talent pipeline from adolescence to middle age, rather than a one-time honor',
    whyItMattersJa:
      '2枚の金メダルを獲得した後、NAI選抜が常態化し、AI Singaporeはすでにオリンピアードを青年から中年までの継続的な人材パイプラインに変えており、ワンタイムの栄誉ではなくなりました。',
    whyItMattersKo:
      '두 개의 금메달을 획득한 후 NAI 선발이 정상화되었으며, AI Singapore가 올림피아드를 청소년부터 중년까지의 지속적인 인재 파이프라인으로 변환했으며, 일회성 영예가 아님을 보여줍니다.',
    summaryJa:
      'シンガポールが国家 AI オリンピックの確立から国際 AI オリンピックでの歴史的成果達成への道を記録し、AI 人材育成の成果を展示した。',
    summaryEn:
      'Tracks Singapore from setting up the National AI Olympiad to landing historic results at the International AI Olympiad — and what it shows about AI talent development.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=apkbbEdI4Co',
    channel: 'AI Singapore',
  },
  {
    id: 'v044',
    title: 'AIAP 人工智能学徒计划: 传承与未来',
    titleKo: 'AIAP 인공지능 도제 계획: 계승과 미래',
    titleJa: 'AIAP 人工知能学徒計画：継承と将来',
    titleEn: 'AIAP AI Apprenticeship Programme: legacy and future',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-06-17',
    duration: '05:00',
    summary: 'AI Singapore 的 AIAP 自 2018 年以来已培养超过 400 名 AI 工程师,面向各背景开放,推动新加坡 AI 人才发展。',
    summaryKo:
      'AI Singapore의 AIAP은 2018년 이래로 400명 이상의 AI 엔지니어를 양성했으며, 다양한 배경의 사람들을 대상으로 개방되어 싱가포르 AI 인재 발전을 추진하고 있습니다.',
    whyItMatters: 'AIAP 自 2018 年运行至今仅产出 400 余名工程师 反映新加坡人才供给规模仍远小于全球 AI 人才争夺战量级',
    whyItMattersEn:
      "AIAP has produced only over 400 engineers since its launch in 2018, reflecting that Singapore's talent supply scale remains far below the scale of the global AI talent competition",
    whyItMattersJa:
      'AIAPは2018年の運営開始から現在まで400人以上のエンジニアを輩出しているだけで、シンガポール人材供給規模がグローバルAI人材競争戦のスケールからはるかに小さいことを反映しています。',
    whyItMattersKo:
      'AIAP가 2018년부터 운영되어 현재까지 400여 명의 엔지니어만 배출했으며, 싱가포르의 인재 공급 규모가 여전히 전 지구적 AI 인재 경쟁 규모보다 훨씬 작음을 반영합니다.',
    summaryJa:
      'AI Singapore の AIAP は 2018 年以来 400 名を超える AI エンジニアを育成し、様々な背景に対して開放し、シンガポール AI 人材発展を推進している。',
    summaryEn:
      "Since 2018, AI Singapore's AIAP has trained more than 400 AI engineers; open to applicants of all backgrounds and a major channel for Singapore's AI talent pipeline.",
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=wuNXn3aF5Js',
    channel: 'AI Singapore',
  },
  {
    id: 'v045',
    title: '2025 全国 AI 学生挑战赛精彩回顾',
    titleKo: '2025 전국 AI 학생 챌린지 대회 하이라이트 회고',
    titleJa: '2025 全国 AI 学生チャレンジ大会の素晴らしい振り返り',
    titleEn: '2025 National AI Student Challenge highlights',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-06-12',
    duration: '04:00',
    summary: '由 AISG 主办、IMDA 支持的全国 AI 学生挑战赛已吸引超 2000 名参与者,培养下一代 AI 人才。',
    summaryKo:
      'AISG가 주최하고 IMDA가 지원하는 전국 AI 학생 챌린지 대회는 이미 2000명 이상의 참여자를 끌어들였으며 차세대 AI 인재를 양성하고 있습니다.',
    whyItMatters:
      'AISG 主办、IMDA 支持的挑战赛以七家企业真题吸引超 2000 名学生参赛，人才培养前移到校园阶段，AWS 借 Regional LLM 项目把这套模式复制到东盟',
    whyItMattersEn:
      'The challenge competition organized by AISG and supported by IMDA attracted over 2,000 students with real questions from seven enterprises, moving talent development forward to the campus stage, and AWS replicated this model across ASEAN through the Regional LLM project',
    whyItMattersJa:
      'AISG主催、IMDA支援のチャレンジ大会は7社の企業の実問題で2,000人以上の学生を引きつけ、人材育成をキャンパス段階に前倒しし、AWSはRegional LLMプロジェクトを通じてこのモデルをASEANに複製しました。',
    whyItMattersKo:
      'AISG가 주최하고 IMDA가 지원하는 챌린지 대회가 일곱 개 기업의 실제 문제로 2,000명 이상의 학생 참가자를 유치했으며, 인재 육성을 캠퍼스 단계로 전진시켰습니다. AWS가 Regional LLM 프로젝트를 통해 이 모델을 동남아시아에 복제했습니다.',
    summaryJa:
      'AISG が主催し、IMDA がサポートした全国 AI 学生チャレンジ大会は既に 2,000 名を超える参加者を吸引し、次世代 AI 人材を育成している。',
    summaryEn:
      'Hosted by AISG and supported by IMDA, the National AI Student Challenge has drawn over 2,000 participants — building the next generation of AI talent.',
    topic: 'AI 人才与教育',
    topicKo: 'AI 인재와 교육',
    topicJa: 'AI 人材と教育',
    topicEn: 'AI Talent & Education',
    youtubeUrl: 'https://www.youtube.com/watch?v=ObJJZqr-Py0',
    channel: 'AI Singapore',
  },
  {
    id: 'v046',
    title: 'LLM 应用开发者计划 (LADP) 介绍',
    titleKo: 'LLM 응용 개발자 계획 (LADP) 소개',
    titleJa: 'LLM アプリケーション開発者計画（LADP）紹介',
    titleEn: 'Introducing the LLM Application Developer Programme (LADP)',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-06-04',
    duration: '12:00',
    summary: 'AISG 与 SGTech 合作的 LADP 计划帮助企业加速 LLM 应用落地,涵盖 prompt engineering 等核心技能。',
    summaryKo:
      'AISG와 SGTech의 협력 LADP 계획은 기업이 LLM 응용 구현을 가속화하도록 돕으며 prompt engineering 등 핵심 기술을 포함합니다.',
    whyItMatters: '生成式 AI 采用率达 65%，但企业普遍缺内部能力，LADP 以 40+ 家企业验证 AISG 押注自建团队而非外包',
    whyItMattersEn:
      'Generative AI adoption has reached 65%, but enterprises commonly lack internal capability; LADP verified across 40+ enterprises that AISG is betting on building in-house teams rather than outsourcing',
    whyItMattersJa:
      '生成型AI採用率は65%に達していますが、企業は普遍的に内部能力に欠け、LADPが40社以上の企業で検証した結果、AIGSはアウトソーシングではなく自建チームに賭けていることが明らかになりました。',
    whyItMattersKo:
      '생성형 AI 채택률이 65%에 도달했으나, 기업들이 일반적으로 내부 역량이 부족하며, LADP가 40개 이상의 기업으로 검증하여 AISG가 아웃소싱이 아닌 자체 팀 구축에 베팅하고 있음을 보여줍니다.',
    summaryJa:
      'AISG と SGTech の協力の LADP 計画は企業が LLM アプリケーション配置を加速するのを支援し、プロンプトエンジニアリングなどの核心スキルを含む。',
    summaryEn:
      'The AISG-SGTech LADP programme helps enterprises accelerate LLM application deployment, covering core skills including prompt engineering.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업과 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=04MaF_DEqPg',
    channel: 'AI Singapore',
  },
  {
    id: 'v047',
    title: '#SGBudget2026: 扶持本地企业',
    titleKo: '#SGBudget2026: 현지 기업 지원',
    titleJa: '#SGBudget2026：地元企業をサポート',
    titleEn: '#SGBudget2026: supporting local enterprises',
    speaker: 'govsg',
    speakerTitle: '新加坡政府',
    speakerTitleKo: '싱가포르 정부',
    speakerTitleJa: 'シンガポール政府',
    speakerTitleEn: 'Government of Singapore',
    speakerType: 'government',
    date: '2026-03-13',
    duration: '01:00',
    summary:
      '2026 财政预算案三大企业扶持举措: 40% 公司税回扣、增强 MRA 国际化补助、通过 Champions of AI 计划与 EIS、PSG 支持企业采用 AI。',
    summaryKo:
      '2026 재정 예산안 3대 기업 지원 조치: 40% 기업세 환급, MRA 국제화 보조금 강화, Champions of AI 계획 및 EIS, PSG를 통한 기업 AI 채택 지원.',
    whyItMatters:
      '新加坡首次把 AI 采用计划命名为 Champions of AI，直接并入 EIS、PSG 常规补助而非新设专项基金，凸显 AI 政策已转向财政杠杆而非战略宣示',
    whyItMattersEn:
      'Singapore has named its AI adoption plan "Champions of AI" for the first time, directly incorporating it into regular EIS and PSG subsidies rather than establishing a new dedicated fund, highlighting that AI policy has shifted toward fiscal leverage rather than strategic announcements',
    whyItMattersJa:
      'シンガポール初となるAI採用計画は「Champions of AI」と命名され、新規基金ではなくEIS、PSG通常補助金に直接統合され、AI政策が戦略的宣言ではなく財政レバレッジにシフトしたことを浮き彫りにしています。',
    whyItMattersKo:
      '싱가포르가 처음으로 AI 채택 계획을 「Champions of AI」라고 명명하여, 새로운 특별 기금을 설립하지 않고 EIS, PSG 같은 정규 보조금으로 직접 통합했으며, AI 정책이 전략적 선언이 아닌 재정적 수단으로 전환했음을 강조합니다.',
    summaryJa:
      '2026 年財政予算案の 3 つの大きな企業サポート措置：40% 法人税リベート、MRA 国際化補助の強化、Champions of AI 計画、EIS、PSG を通じた企業 AI 採用サポート。',
    summaryEn:
      'Three enterprise support measures in Budget 2026: a 40% corporate tax rebate, an enhanced MRA internationalisation grant, and support for enterprise AI adoption via the Champions of AI programme together with EIS and PSG.',
    topic: 'AI 战略与愿景',
    topicKo: 'AI 전략과 비전',
    topicJa: 'AI 戦略とビジョン',
    topicEn: 'AI Strategy & Vision',
    youtubeUrl: 'https://www.youtube.com/watch?v=5jqp4Cw6sqM',
    channel: 'govsg',
  },
  {
    id: 'v048',
    title: '多光谱 AI 技术革新塑料垃圾回收分拣',
    titleKo: '플라스틱 폐기물 회수 분류의 다중분광 AI 기술 혁신',
    titleJa: 'マルチスペクトラム AI 技術が塑料廃棄物の分別回収を革新',
    titleEn: 'Multispectral AI transforms plastic waste recycling and sorting',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-07-01',
    duration: '03:00',
    summary: 'AISG 100E 项目应用多光谱 AI 技术,把塑料垃圾分拣从人工流程转为自动化,解决回收行业长期痛点。',
    summaryKo:
      'AISG 100E 프로젝트는 다중 스펙트럼 AI 기술을 적용하여 플라스틱 쓰레기 분류를 수작업 프로세스에서 자동화로 전환하고 재활용 산업의 장기 문제를 해결합니다.',
    whyItMatters: '2023 年回收率仅 5% 暴露循环经济短板，AISG 100E 项目为 AI Singapore 探出工业机器人部署路径',
    whyItMattersEn:
      'A recycling rate of only 5% in 2023 exposed shortfalls in the circular economy; the AISG 100E project explored deployment pathways for industrial robots for AI Singapore',
    whyItMattersJa:
      '2023年リサイクル率はわずか5%にとどまり、サーキュラーエコノミーの弱点を露呈させ、AISG 100EプロジェクトがAI Singaporeのための産業用ロボット配置経路を探り出しました。',
    whyItMattersKo:
      '2023년 회수율이 단 5%에 불과해 순환 경제의 약점을 드러냈으며, AISG 100E 프로젝트가 AI Singapore를 위한 산업용 로봇 배포 경로를 탐색했습니다.',
    summaryJa:
      'AISG 100E プロジェクトはマルチスペクトラム AI 技術を応用し、塑料廃棄物分別をマニュアルプロセスから自動化へと転換し、回収産業の長年の痛点を解決した。',
    summaryEn:
      'An AISG 100E project applies multispectral AI to convert plastic-waste sorting from a manual process to an automated one, addressing a long-standing pain point in the recycling industry.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=CCRKmYRFCKg',
    channel: 'AI Singapore',
  },
  {
    id: 'v049',
    title: 'RAPIER: 放射—病理影像信息交换资源',
    titleKo: 'RAPIER: 방사선-병리학 영상 정보 교환 자원',
    titleJa: 'RAPIER：放射線科・病理学画像情報交換リソース',
    titleEn: 'RAPIER: Radiology-Pathology Imaging Exchange Resource',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-07-01',
    duration: '03:00',
    summary: 'AISG 与 A*STAR、SGH、NCCS 合作开发 AI 算法,从放射与病理档案中自动检测、描述并诊断肝脏病变。',
    summaryKo:
      'AISG, A*STAR, SGH, NCCS가 협력하여 방사선 및 병리 기록에서 간 병변을 자동 탐지, 설명 및 진단하는 AI 알고리즘을 개발합니다.',
    whyItMatters:
      'STEATstat 从 AISG 项目走到 SGH 病理科实际部署，成为新加坡少有的 AI 研究转化临床工具先例，对 30% 受累的 MAFLD 人群尤为关键',
    whyItMattersEn:
      "STEATstat progressed from an AISG project to actual deployment in SGH's pathology department, becoming one of Singapore's rare examples of AI research converting to a clinical tool, particularly crucial for the 30% affected MAFLD population",
    whyItMattersJa:
      'STEATstatはAISGプロジェクトからSGH病理学科の実運用に到達し、シンガポール稀なAI研究の臨床ツール応用先例となり、30%の影響を受けたMAFLD患者群にとって特に重要です。',
    whyItMattersKo:
      'STEATstat이 AISG 프로젝트에서 SGH 병리학과의 실제 배포로 진행되었으며, 싱가포르의 드문 AI 연구의 임상 도구 전환 사례가 되었으며, 30% 영향을 받는 MAFLD 인구에 특히 중요합니다.',
    summaryJa:
      'AISG と A*STAR、SGH、NCCS の協力は AI アルゴリズムを開発し、放射線科および病理学ファイルから自動的に肝臓病変を検出、説明および診断した。',
    summaryEn:
      'AISG partners with A*STAR, SGH and NCCS to develop AI algorithms that automatically detect, describe and diagnose liver lesions from radiology and pathology archives.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=3gSNJhrRQt0',
    channel: 'AI Singapore',
  },
  {
    id: 'v050',
    title: '面向电商应用的语义感知多模态多语言深度学习系统',
    titleKo: '전자상거래 응용을 위한 의미 인식 다모달 다언어 딥러닝 시스템',
    titleJa: '電子商取引応用向けセマンティック対応マルチモーダルマルチ言語深層学習システム',
    titleEn: 'Semantic-aware multimodal multilingual deep learning systems for e-commerce',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-07-01',
    duration: '03:00',
    summary: 'AISG 100E 项目针对电商场景的多语言、多模态环境,解决低资源语言标注数据稀缺与复杂语义学习两大挑战。',
    summaryKo:
      'AISG 100E 프로젝트는 전자상거래 시나리오의 다언어, 다모달 환경을 대상으로 저자원 언어 주석 데이터 부족과 복잡한 의미 학습이라는 두 가지 과제를 해결합니다.',
    whyItMatters:
      'AISG 100E 项目将胜率从 18% 拉到 56% 的模型送进 Shopee 产线，证明新加坡应用型 AI 资助能补上全球大厂忽视的东南亚小语种缺口',
    whyItMattersEn:
      "The AISG 100E project deployed a model that improved the win rate from 18% to 56% into Shopee's production line, proving that Singapore's applied AI funding can fill the gap in Southeast Asian minority languages overlooked by global tech giants",
    whyItMattersJa:
      'AISG 100Eプロジェクトが成功率を18%から56%に引き上げたモデルをShopee生産ラインに導入し、シンガポール応用型AI資金がグローバル大手企業が無視する東南アジア少数言語ギャップを埋めることができることが証明されました。',
    whyItMattersKo:
      'AISG 100E 프로젝트가 승률을 18%에서 56%로 끌어올린 모델을 Shopee 생산 라인에 투입했으며, 싱가포르의 응용형 AI 자금이 글로벌 대형 기업이 간과하는 동남아시아 소수 언어 격차를 메울 수 있음을 증명합니다.',
    summaryJa:
      'AISG 100E プロジェクトは電子商取引シーン向けマルチ言語、マルチモーダル環境を対象とし、低資源言語アノテーションデータの稀少性と複雑なセマンティック学習の 2 つの大きなチャレンジを解決している。',
    summaryEn:
      'An AISG 100E project tackles multilingual, multimodal e-commerce settings, addressing two key challenges: scarcity of labelled data for low-resource languages and complex semantic learning.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=9ONmek-BRWE',
    channel: 'AI Singapore',
  },
  {
    id: 'v051',
    title: '面向电商平台的实时深度学习欺诈检测网络',
    titleKo: '전자상거래 플랫폼을 위한 실시간 딥러닝 사기 탐지 네트워크',
    titleJa: '電子商取引プラットフォーム向けリアルタイム深層学習詐欺検出ネットワーク',
    titleEn: 'Real-time deep learning fraud detection networks for e-commerce platforms',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-07-01',
    duration: '03:00',
    summary: 'AISG 100E 项目研发新型机器学习技术与网络架构,应对企业数字化过程中日益加剧的数字欺诈风险。',
    summaryKo:
      'AISG 100E 프로젝트는 기업 디지털화 과정에서 점점 증가하는 디지털 사기 위험에 대응하기 위해 새로운 기계 학습 기술과 네트워크 아키텍처를 개발합니다.',
    whyItMatters: 'AISG 100E 项目让 NUS 图神经网络研究直接对接 Grab 生产环境，证明新加坡产学研转化能真正走到部署这一步',
    whyItMattersEn:
      "The AISG 100E project connected NUS's graph neural network research directly with Grab's production environment, proving that Singapore's industry-academia-research conversion can truly reach the deployment stage",
    whyItMattersJa:
      'AISG 100EプロジェクトがNUSグラフニューラルネットワーク研究をGrab本番環境に直接接続させ、シンガポール産学研協働転換が本当にデプロイ段階に到達できることが証明されました。',
    whyItMattersKo:
      'AISG 100E 프로젝트가 NUS의 그래프 신경망 연구를 Grab의 생산 환경과 직접 연결했으며, 싱가포르의 산학연 전환이 실제로 배포 단계에 도달할 수 있음을 증명합니다.',
    summaryJa:
      'AISG 100E プロジェクトは新型機械学習技術とネットワークアーキテクチャを研究開発し、企業デジタル化プロセスにおいて加速する数字詐欺リスクに対応した。',
    summaryEn:
      'An AISG 100E project develops new machine-learning techniques and network architectures to address the growing risk of digital fraud as enterprises digitalise.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=vI8xWuxI974',
    channel: 'AI Singapore',
  },
  {
    id: 'v052',
    title: '地下交通基础设施监测的多变量时间序列建模',
    titleKo: '지하 교통 기반시설 모니터링의 다변량 시계열 모델링',
    titleJa: '地下交通基盤施設監視用多変量時間シリーズモデリング',
    titleEn: 'Multivariate time-series modelling for monitoring underground transport infrastructure',
    speaker: 'AI Singapore',
    speakerTitle: 'AI 研究与人才培养机构',
    speakerTitleKo: 'AI 연구 및 인재 양성 기관',
    speakerTitleJa: 'AI 研究と人材育成機関',
    speakerTitleEn: 'AI research and talent-development organisation',
    speakerType: 'academic',
    date: '2025-07-01',
    duration: '03:00',
    summary:
      'AISG 100E 项目把 AI 技术应用于智能传感系统,实现对高风险地下交通基础设施潜在故障的可扩展检测、诊断与预测。',
    summaryKo:
      'AISG 100E 프로젝트는 AI 기술을 지능형 센싱 시스템에 적용하여 고위험 지하 교통 기반시설의 잠재적 결함에 대한 확장 가능한 탐지, 진단 및 예측을 실현합니다.',
    whyItMatters:
      'AISG 100E 资助把 NTU 与 LTA、SBS Transit 的地铁传感器研究做成实战试点,能否推广全网是新加坡基建 AI 化的真正考验',
    whyItMattersEn:
      "AISG 100E funding turned NTU's metro sensor research with LTA and SBS Transit into a live pilot; whether it can scale across the entire network is the true test of Singapore's infrastructure AI transformation",
    whyItMattersJa:
      'AISG 100E資金がNTUとLTA、SBS Transitの地下鉄センサー研究を実戦パイロットに実現させ、全ネットワークへの展開が可能かどうかがシンガポールインフラAI化の本当のテストです。',
    whyItMattersKo:
      'AISG 100E 자금이 NTU와 LTA, SBS Transit의 지하철 센서 연구를 실전 시범으로 전환했으며, 전 네트워크로의 확대 가능 여부는 싱가포르의 기반시설 AI 화의 진정한 시험입니다.',
    summaryJa:
      'AISG 100E プロジェクトは AI 技術をインテリジェントセンシングシステムに応用し、高リスク地下交通基盤施設の潜在的故障のスケーラブルな検出、診断および予測を実現した。',
    summaryEn:
      'An AISG 100E project applies AI to smart sensing systems, enabling scalable detection, diagnosis and prediction of potential failures in high-risk underground transport infrastructure.',
    topic: 'AI 产业与应用',
    topicKo: 'AI 산업 및 응용',
    topicJa: 'AI 産業と応用',
    topicEn: 'AI Industry & Applications',
    youtubeUrl: 'https://www.youtube.com/watch?v=JCeHoMJLZMs',
    channel: 'AI Singapore',
  },
];
