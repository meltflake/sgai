// 新加坡 AI 法律框架 — "训练宽松 + 输出严管"双轨
// 这个组合让新加坡成为目前世界上对 AI 公司最清晰可预测的法域之一。

export interface LegalItem {
  title: string;
  titleEn: string;
  titleJa?: string;
  titleKo?: string;
  date: string;
  /** English sibling of `date`. Required if `date` contains CJK
   *  (e.g. "2012 / 2020 修订" → dateEn: "2012 / 2020 (amended)"). */
  dateEn?: string;
  dateJa?: string;
  dateKo?: string;
  authority: string; // 主管机构
  authorityEn?: string; // English sibling of authority
  authorityJa?: string; // English sibling of authority
  authorityKo?: string; // English sibling of authority
  authorityUrl?: string;
  scope: 'training' | 'output' | 'liability' | 'governance'; // 训练侧 / 输出侧 / 责任 / 治理
  status: '已生效' | '已颁布' | '咨询中' | '提案';
  statusEn?: string; // English sibling of status
  statusJa?: string; // English sibling of status
  statusKo?: string; // English sibling of status
  summary: string;
  summaryEn?: string; // English sibling of summary
  summaryJa?: string; // English sibling of summary
  summaryKo?: string; // English sibling of summary
  body: string;
  bodyEn?: string; // English sibling of body
  bodyJa?: string; // English sibling of body
  bodyKo?: string; // English sibling of body
  sourceUrl?: string;
  /** YYYY-MM-DD; the date this item was first added to the repo. Used by
   *  src/utils/derived-updates.ts to surface a homepage "Recent updates" entry.
   *  Set automatically by emit pipelines; manual additions must set it too.
   *  Old records may be undefined → not surfaced. */
  addedAt?: string;
  /** YYYY-MM: the month Parliament passed the Act. Set it only on a statute
   *  that has no entry in src/data/policies.ts. The item then shows in the
   *  record's "done" layer (src/utils/record.ts) and on the year pages. */
  recordDate?: string;
  topicIds?: string[]; // controlled topic ids (src/data/topics.ts); explicit values override topic-mappings
}

export interface LegalSection {
  title: string;
  titleEn?: string; // English sibling of title
  titleJa?: string; // English sibling of title
  titleKo?: string; // English sibling of title
  philosophy: string; // 该侧的整体哲学
  philosophyEn?: string; // English sibling of philosophy
  philosophyJa?: string; // English sibling of philosophy
  philosophyKo?: string; // English sibling of philosophy
  items: LegalItem[];
}

export const dataDate = '2026-12-19';

export const introBody = `新加坡的 AI 法律框架可以用一句话概括：**训练宽松 + 输出严管**。

- **训练侧**：合法获取的内容（不论是否有版权）可用于 AI 训练——与日本并列全球最宽松。
- **输出侧**：深伪、AI 私密图像、AI 生成的虚假信息、选举操纵——四件套立法严管。

这个组合让新加坡成为目前世界上**对 AI 公司最清晰可预测的法域之一**：你能做什么、不能做什么，边界清晰。这是 EDB 能引进 OpenAI、Anthropic、DeepMind、Mistral 等机构的关键背景之一。`;

export const introBodyEn = `Singapore's AI legal framework, in one line: **permissive on training, strict on output**.

- **Training side**: lawfully accessed content (copyrighted or not) may be used to train AI — among the most permissive regimes globally, alongside Japan.
- **Output side**: deepfakes, AI-generated intimate imagery, AI-generated misinformation, and election manipulation are tightly governed by a four-part legislative package.

This combination makes Singapore **one of the most predictable jurisdictions in the world for AI companies**: what you can and cannot do is sharply defined. It is one of the key reasons EDB has been able to attract OpenAI, Anthropic, DeepMind, Mistral and others.`;

export const sections: LegalSection[] = [
  {
    title: '训练侧 — 全球最宽松',
    titleKo: '훈련 측면 — 글로벌 최광대',
    titleJa: '訓練側 — グローバルで最も寛容',
    titleEn: "Training side — among the world's most permissive",
    philosophy:
      '"Computational Data Analysis" 例外让 AI 训练数据使用免责。与日本《著作权法》第 30-4 条并列。美国仍在 fair use 案例法争议中、欧盟需依赖 TDM Exception 的 opt-out 机制——新加坡和日本是世界上目前唯二明确写入法律的国家。',
    philosophyKo:
      '「Computational Data Analysis」예외는 AI 훈련 데이터 사용에 면책을 제공합니다. 일본의 《저작권법》 제30-4조와 병렬합니다. 미국은 여전히 fair use 판례법 논쟁 중이고, 유럽연합은 TDM Exception의 opt-out 메커니즘에 의존해야 합니다. 싱가포르와 일본은 현재 법령에 명시적으로 규정한 유일한 두 국가입니다.',
    philosophyJa:
      '「Computational Data Analysis」例外により、AI訓練データの使用が免責となります。日本の《著作権法》第30-4条と並列します。米国はfair useの判例法紛争の中にあり、欧州はTDM Exceptionのopt-outメカニズムに依存する必要があります——シンガポールと日本は現在、世界で法律に明確に記載している唯二の国です。',
    philosophyEn:
      'The "Computational Data Analysis" exception immunises the use of training data for AI, on par with Article 30-4 of Japan\'s Copyright Act. The United States is still litigating fair use case-by-case and the EU relies on an opt-out TDM exception — Singapore and Japan are currently the only two jurisdictions to write this carve-out explicitly into statute.',
    items: [
      {
        title: '版权法 §244（AI 训练例外）',
        topicIds: ['governance-regulation'],
        titleKo: '저작권법 §244(AI 훈련 예외)',
        titleJa: '著作権法 §244（AI 訓練例外）',
        titleEn: 'Copyright Act 2021 — Section 244 (Computational Data Analysis Exception)',
        date: '2021-11',
        authority: 'MINLAW',
        authorityEn: 'Ministry of Law (MINLAW)',
        authorityUrl: 'https://www.mlaw.gov.sg/',
        scope: 'training',
        status: '已生效',
        statusKo: '이미 발효됨',
        statusJa: '既に発効しています。',
        statusEn: 'In force',
        summary: 'AI 训练免责条款——合法获取的内容可用于 AI 模型训练、文本与数据挖掘等用途，不构成版权侵权。',
        summaryKo:
          'AI 훈련 면책 조항 — 합법 획득 콘텐츠는 AI 모델 훈련, 텍스트 및 데이터 마이닝 등의 용도로 사용할 수 있으며 저작권 침해를 구성하지 않습니다.',
        summaryJa:
          'AI 訓練免責条項――合法に取得されたコンテンツは、AI モデル訓練、テキストおよびデータマイニングなどの目的に使用でき、著作権侵害を構成しません。',
        summaryEn:
          'AI training safe harbour: lawfully accessed content may be used for AI model training, text and data mining and similar purposes without constituting copyright infringement.',
        body: 'Copyright Act 2021 第 244 条 "Computational Data Analysis" 给 AI 训练数据使用提供明确的免责条款。"合法获取" 意指通过订阅、购买、合法 API、公开网页等正常渠道获取的内容。这条规定使新加坡成为全球 AI 训练版权立场最清晰的法域之一，也是 EDB 引进 OpenAI / Anthropic / DeepMind 等机构的关键背景。',
        bodyKo:
          'Copyright Act 2021 제 244 조의 「Computational Data Analysis」는 AI 훈련 데이터 사용을 위한 명확한 면책 조항을 제공합니다. 「합법 획득」은 구독, 구매, 합법적 API, 공개 웹페이지 등 정상적인 채널을 통해 획득한 콘텐츠를 의미합니다. 이 규정은 싱가포르를 글로벌 AI 훈련 저작권 입장이 가장 명확한 관할권 중 하나로 만들었으며, EDB가 OpenAI, Anthropic, DeepMind 등 기관을 유치하는 핵심 배경이기도 합니다.',
        bodyJa:
          'Copyright Act 2021第244条の「Computational Data Analysis」は、AI訓練データの使用に対して明確な免責条項を提供します。「合法的な取得」とは、購読、購入、合法的なAPI、公開ウェブページなどの正規チャネルを通じて取得されたコンテンツを意味します。この規定により、シンガポールはグローバルなAI訓練著作権の立場が最も明確な法域の一つになり、EDBがOpenAI、Anthropic、DeepMindなどの機関を引き入れるための重要な背景となっています。',
        bodyEn:
          'Section 244 of the Copyright Act 2021 ("Computational Data Analysis") provides an explicit safe harbour for the use of training data for AI. "Lawfully accessed" means content obtained through normal channels — subscriptions, purchases, legitimate APIs, public web pages and so on. This makes Singapore one of the jurisdictions with the clearest stated position on AI training and copyright globally, and is a core reason EDB has been able to attract OpenAI, Anthropic, DeepMind and similar institutions.',
        sourceUrl: 'https://sso.agc.gov.sg/Act/CA2021?ProvIds=P14-#pr244-',
      },
      {
        title: 'IPOS "When Code Creates" 报告',
        topicIds: ['governance-regulation'],
        titleKo: 'IPOS 「When Code Creates」 보고서',
        titleJa: 'IPOS 「When Code Creates」報告',
        titleEn: 'IPOS — When Code Creates: AI Authorship Position Paper',
        date: '2024',
        authority: 'IPOS（知识产权局）',
        authorityKo: 'IPOS (지식재산청)',
        authorityJa: 'IPOS（知識産権局）',
        authorityEn: 'IPOS (Intellectual Property Office of Singapore)',
        authorityUrl: 'https://www.ipos.gov.sg/',
        scope: 'training',
        status: '已颁布',
        statusKo: '이미 발포됨',
        statusJa: '既に公布されています。',
        statusEn: 'Issued',
        summary: '明确 AI 生成内容的 Authorship 立场：人类有实质创作贡献时方可主张著作权。',
        summaryKo:
          'AI 생성 콘텐츠의 저작권 입장 명확화: 인간이 실질적인 창작 기여를 할 때만 저작권을 주장할 수 있습니다.',
        summaryJa:
          'AI 生成コンテンツの Authorship 立場を明確化：人が実質的な創作貢献をした場合に限り、著作権を主張できます。',
        summaryEn:
          "Clarifies IPOS's position on authorship of AI-generated content: copyright can be asserted only where a human has made a substantive creative contribution.",
        body: '"When Code Creates" 是 IPOS 2024 年发布的官方立场文件，回应 GenAI 时代著作权归属问题。核心立场：完全 AI 生成、无人类实质创作贡献的输出不构成著作权法意义上的"作品"；但如果人类做了实质性的创作选择（prompt 设计、输出筛选、迭代修改），则人类可主张为作者。这与英国 1988 法案"无作者计算机生成作品"模式不同，更接近美国 USCO 立场。',
        bodyKo:
          '「When Code Creates」는 IPOS가 2024년 발표한 공식 입장 문서로, GenAI 시대의 저작권 귀속 문제에 대응합니다. 핵심 입장: 완전히 AI 생성되고 인간의 실질적인 창작 기여가 없는 출력물은 저작권법의 의미에서 「작품」을 구성하지 않습니다. 그러나 인간이 실질적인 창작 선택(프롬프트 설계, 출력 필터링, 반복 수정)을 한 경우, 인간은 저자임을 주장할 수 있습니다. 이는 영국의 1988년 법안의 「저자 없는 컴퓨터 생성 작품」모델과 다르며, 미국 USCO 입장에 더 가깝습니다.',
        bodyJa:
          '「When Code Creates」はIPOS 2024年に発布された公式的な立場文書であり、GenAI時代における著作権帰属の問題に応答しています。核心的な立場：完全なAI生成、人間の実質的な創作貢献がないアウトプットは著作権法の意味での「作品」を構成しません；しかし、人間が実質的な創作上の選択（プロンプト設計、アウトプット選別、反復修正）を行った場合、人間は著者として主張できます。これは英国1988法案の「著者のないコンピュータ生成作品」モデルと異なり、米国USCOの立場により近いものです。',
        bodyEn:
          '"When Code Creates" is IPOS\'s 2024 official position paper on copyright authorship in the era of generative AI. Core position: fully AI-generated output with no substantive human creative input does not qualify as a "work" under copyright law; but where a human makes substantive creative choices (prompt design, output curation, iterative refinement), that human can claim authorship. This diverges from the UK\'s 1988 "computer-generated works without an author" model and aligns more closely with the US Copyright Office position.',
      },
    ],
  },
  {
    title: '输出侧 — 四件套严管',
    titleKo: '출력 측면 — 4개 항목 엄격 관리',
    titleJa: '出力側 — 4 点セット厳格管理',
    titleEn: 'Output side — a tight four-part regime',
    philosophy:
      '训练宽松不等于输出宽松。深伪、AI 私密图像、AI 生成虚假信息、选举操纵——四件套立法严管。这是新加坡防止"AI 自由"被滥用的政策对冲。',
    philosophyKo:
      '훈련 완화가 출력 완화를 의미하지는 않습니다. 딥페이크, AI 비밀 이미지, AI 생성 허위 정보, 선거 조작 — 4개 항목 입법이 엄격히 관리합니다. 이는 싱가포르가 「AI 자유」의 오용을 방지하기 위한 정책적 대응입니다.',
    philosophyJa:
      '訓練の緩和は出力の緩和と同等ではありません。ディープフェイク、AI私密画像、AI生成虚偽情報、選挙操作——四つのセット立法厳格管理。これはシンガポールが「AI自由」の悪用を防ぐための政策ヘッジです。',
    philosophyEn:
      'Permissive on training does not mean permissive on output. Deepfakes, AI-generated intimate imagery, AI-generated disinformation and election manipulation are all governed by a tight four-part legislative package — Singapore\'s policy hedge against "AI freedom" being abused.',
    items: [
      {
        title: '网络犯罪危害法令（OCHA）',
        topicIds: ['governance-regulation', 'deepfakes-disinformation'],
        titleKo: '온라인 범죄 피해 법령(OCHA)',
        titleJa: 'オンライン犯罪危害法令（OCHA）',
        titleEn: 'Online Criminal Harms Act (OCHA)',
        date: '2023-07',
        recordDate: '2023-07',
        authority: 'MHA',
        authorityEn: 'Ministry of Home Affairs (MHA)',
        authorityUrl: 'https://www.mha.gov.sg/',
        scope: 'output',
        status: '已生效',
        statusKo: '이미 발효됨',
        statusJa: '既に発効しています。',
        statusEn: 'In force',
        summary: '统一治理网络刑事伤害——AI 生成的诈骗、勒索、恐吓内容均覆盖。',
        summaryKo: '온라인 형사 피해 통합 치리 — AI 생성 사기, 갈취, 협박 콘텐츠 모두 포함됩니다.',
        summaryJa: 'オンライン犯罪害の統一的治理――AI 生成による詐欺、恐喝、脅迫コンテンツがすべてカバーされます。',
        summaryEn:
          'A unified toolkit for online criminal harms — covers AI-generated scams, extortion and intimidation.',
        body: 'OCHA 2023 年通过，给警察、检察官提供统一的网络刑事伤害治理工具。AI 时代特别相关：AI 生成的诈骗信息、深伪勒索内容、自动化骚扰——都可以依据 OCHA 进行治理性命令、内容下架、限制访问、阻止支付等。OCHA 是新加坡 AI 输出侧治理的"基础底座"，不专门针对 AI，但 AI 触发的行为大多可以按 OCHA 处理。',
        bodyKo:
          'OCHA는 2023년 통과되어 경찰과 검사에게 통합된 온라인 형사 피해 치리 도구를 제공합니다. AI 시대에 특히 관련성이 있습니다: AI 생성 사기 정보, 딥페이크 갈취 콘텐츠, 자동화된 괴롭힘 — 모두 OCHA에 따라 치리 명령, 콘텐츠 제거, 접근 제한, 결제 차단 등을 수행할 수 있습니다. OCHA는 싱가포르 AI 출력 측면 치리의 「기초 토대」이며, AI 전용이 아니지만 AI가 촉발한 행위는 대부분 OCHA에 따라 처리할 수 있습니다.',
        bodyJa:
          'OCHA 2023年に可決され、警察、検察官に統一されたオンライン刑事傷害治理ツールを提供します。AI時代に特に関連します：AI生成された詐欺情報、ディープフェイク恐喝内容、自動化嫌がらせ——すべてOCHAに基づいて治理命令、コンテンツ削除、アクセス制限、支払い防止などを実施できます。OCHAはシンガポールのAI出力側治理の「基礎的基盤」であり、AI専用ではありませんが、AIが引き起こす行動のほとんどはOCHAに従って処理できます。',
        bodyEn:
          "Passed in 2023, OCHA gives police and prosecutors a unified toolkit for governing online criminal harms. It is particularly relevant in the AI era: AI-generated scam messages, deepfake extortion content and automated harassment can all be addressed through governance orders, takedowns, access restrictions and payment-blocking under OCHA. The Act is the foundational layer of Singapore's output-side AI governance — not AI-specific, but most AI-enabled criminal conduct falls within its scope.",
        sourceUrl: 'https://sso.agc.gov.sg/Acts-Supp/22-2023/',
      },
      {
        title: '选举（网络广告诚信）（修正）法案',
        topicIds: ['deepfakes-disinformation', 'governance-regulation'],
        titleKo: '선거(온라인 광고 무결성)(개정) 법안',
        titleJa: '選挙（オンライン広告の完全性）（改正）法案',
        titleEn: 'Elections (Integrity of Online Advertising) (Amendment) Bill',
        date: '2024-09',
        recordDate: '2024-09',
        authority: 'MDDI / Elections Department',
        authorityEn: 'MDDI / Elections Department',
        authorityUrl: 'https://www.mddi.gov.sg/',
        scope: 'output',
        status: '已生效',
        statusKo: '이미 발효됨',
        statusJa: '既に発効しています。',
        statusEn: 'In force',
        summary: '选举期间禁止深伪：禁止发布"误导性、AI 生成的、声称是候选人发言或行为"的内容。',
        summaryKo:
          '선거 기간 중 딥페이크 금지: 「오도적, AI 생성, 후보자의 발언 또는 행동이라고 주장하는」콘텐츠를 발행하는 것을 금지합니다.',
        summaryJa:
          '選挙期間中のディープフェイク禁止：「誤解を招く、AI 生成、候補者の発言または行動と主張される」コンテンツの発布を禁止します。',
        summaryEn:
          'Bans deepfakes during elections: prohibits publishing "misleading, AI-generated content that purports to depict candidates\' statements or conduct".',
        body: '2024 年通过的选举法修正案，针对深伪进行专项立法。核心条款：在选举期间（writ of election 颁布到投票日）禁止发布"误导性、AI 生成、深度伪造的、声称表示候选人发言或行为"的内容。任何人发布、转发、出资制作此类内容均属犯罪。竞选期内可发出"corrective directions"要求平台移除内容、阻止访问、显示更正声明。这是世界上较早的针对选举深伪的专项立法，比欧盟 AI Act 选举条款落地更早。',
        bodyKo:
          '2024년 통과된 선거법 수정안은 딥페이크에 대한 전담 입법입니다. 핵심 조항: 선거 기간(선거 령 발포부터 투표일까지) 동안 「오도적, AI 생성, 깊은 위조, 후보자의 발언이나 행동을 표현한다고 주장하는」콘텐츠를 발행하는 것을 금지합니다. 누구든 이러한 콘텐츠를 발행, 전달, 자금 지원하여 제작하는 것은 범죄입니다. 선거 기간 동안 플랫폼에 콘텐츠 제거, 접근 차단, 수정 성명 표시를 요청하는 「수정 지시」를 발송할 수 있습니다. 이는 선거 딥페이크에 대한 세계 최초의 전담 입법 중 하나이며, EU AI Act 선거 조항보다 시행이 더 빍니다.',
        bodyJa:
          '2024年に可決された選挙法修正案は、ディープフェイクに対する特別立法です。核心的な条項：選挙期間中（選挙令状の公示から投票日まで）「誤導的な、AI生成、深度偽造された、候補者の発言または行動を表すと称する」コンテンツの発布を禁止します。誰もがこのようなコンテンツを発布、転送、製作資金を提供した場合、犯罪です。選挙期間内に「corrective directions」を発行して、プラットフォームにコンテンツの削除、アクセスブロック、修正声明の表示を要求できます。これは選挙ディープフェイクに対する世界で比較的早期の特別立法であり、欧州AI Actの選挙条項の実装より早いです。',
        bodyEn:
          'A 2024 amendment to the Elections Act targeting deepfakes specifically. Core clause: during the campaign period (from issuance of the writ of election to polling day) it is unlawful to publish "misleading, AI-generated, deepfake content purporting to represent statements or conduct of candidates". Anyone who publishes, shares or funds such content commits an offence. During the campaign window the authorities may issue corrective directions requiring platforms to take down content, block access or display correction statements. This is among the earliest targeted election-deepfake laws in the world, ahead of the corresponding provisions in the EU AI Act.',
      },
      {
        title: '刑事法（杂项修正）法 2025',
        topicIds: ['governance-regulation', 'deepfakes-disinformation'],
        titleKo: '형사법(잡항 개정) 법 2025',
        titleJa: '刑事法（雑則改正）法 2025',
        titleEn: 'Criminal Law (Miscellaneous Amendments) Act 2025',
        date: '2025-11 通过，AI 相关条款 2026-08-17 生效',
        recordDate: '2025-11',
        dateEn: 'Passed 2025-11; AI provisions in force 2026-08-17',
        dateJa: '2025-11 可決、AI 関連条項は 2026-08-17 施行',
        dateKo: '2025-11 통과, AI 관련 조항 2026-08-17 시행',
        authority: 'MHA',
        authorityEn: 'Ministry of Home Affairs (MHA)',
        authorityUrl: 'https://www.mha.gov.sg/',
        scope: 'output',
        status: '已生效',
        statusKo: '이미 발효됨',
        statusJa: '既に発効しています。',
        statusEn: 'In force',
        summary: 'AI 生成的私密图像与儿童性剥削图像入刑——制作、持有、传播均可起诉。',
        summaryKo: 'AI 생성 비밀 이미지와 아동 성적 착취 이미지 형사 처벌 — 제작, 소유, 전파 모두 기소 가능합니다.',
        summaryJa: 'AI 生成の私密画像および児童虐待画像の犯罪化――製作、所有、配布はすべて起訴の対象となります。',
        summaryEn:
          'Criminalises AI-generated intimate imagery and child sexual exploitation material — production, possession and distribution are all prosecutable.',
        body: '2025 年的 Criminal Law 修正案明确把 AI 生成的私密图像（裸露、性图像）和儿童性剥削图像纳入刑法。创新点：(1) 即便图像中的"人"是虚构的（AI 生成而非真实人物），如果看起来像未成年人，依然入刑；(2) 制作、持有、传播均构成犯罪；(3) 加重刑罚针对针对实名个人的深伪私密图像。这填补了"AI 生成不存在的人"这种新型情形的法律空白。法案 2025 年 11 月 4 日国会三读通过，分阶段生效：诈骗类刑罚条款 2025 年 12 月 30 日先行，私密图像与 AI 相关条款 2026 年 8 月 17 日起生效；未经同意制作私密图像（含 AI 生成）最高监禁两年、罚款或两者并罚，对象是 14 岁以下未成年人时监禁为强制刑。',
        sourceUrl:
          'https://www.mha.gov.sg/media-room/newsroom/commencement-of-the-criminal-law-miscellaneous-amendments-act-2025/',
        bodyKo:
          '2025년의 형법 수정안은 AI 생성 비밀 이미지(나신, 성 이미지)와 아동 성적 착취 이미지를 형법에 포함시킵니다. 혁신 포인트: (1) 이미지 내 「사람」이 가상이라도(AI 생성이며 실제 인물 아님), 미성년자처럼 보이면 여전히 형벌의 대상입니다. (2) 제작, 소유, 전파 모두 범죄를 구성합니다. (3) 실명 개인을 겨냥한 딥페이크 비밀 이미지에 대해 강화된 형벌을 적용합니다. 이는 「AI 생성 존재하지 않는 사람」이라는 새로운 상황의 법적 공백을 채웁니다. 법안은 2025년 11월 4일 국회를 통과했고 단계적으로 시행됩니다. 사기 관련 형벌 조항은 2025년 12월 30일에 먼저, 사적 이미지와 AI 관련 조항은 2026년 8월 17일부터 시행됩니다. 동의 없이 사적 이미지(AI 생성 포함)를 제작하면 최대 2년 징역, 벌금 또는 병과이며, 대상이 14세 미만이면 징역이 필수형입니다.',
        bodyJa:
          '2025年の刑法修正案は、AI生成の私密画像（裸露、性画像）と児童性搾取画像を刑法に明確に組み込みます。革新的なポイント：(1) 画像の「人」が虚構の（AI生成で実在しない人物）である場合でも、未成年者に見える場合、依然として犯罪です；(2) 製作、所持、配布はすべて犯罪を構成します；(3) 実名個人を対象とした深伪私密画像に対する刑罰を加重します。これは「AI生成で存在しない人」というこのような新しい状況の法律空白を埋めます。法案は 2025 年 11 月 4 日に国会で可決され、段階的に施行されます。詐欺関連の刑罰条項は 2025 年 12 月 30 日に先行し、私密画像と AI 関連条項は 2026 年 8 月 17 日に施行されました。同意なく私密画像（AI 生成を含む）を製作した場合、最長 2 年の禁錮、罰金、またはその両方が科され、対象が 14 歳未満の場合は禁錮が必須刑となります。',
        bodyEn:
          'The 2025 Criminal Law amendments expressly bring AI-generated intimate imagery (nudity, sexual imagery) and child sexual exploitation material into the criminal code. Notable innovations: (1) even where the "person" in the image is fictitious (AI-generated rather than a real individual), the offence still applies if the depicted person appears to be a minor; (2) production, possession and distribution all constitute offences; (3) aggravated penalties apply to deepfake intimate imagery targeting identifiable individuals. The amendment closes the legal gap for the new category of "AI-generated non-existent persons". Parliament passed the Bill on 4 November 2025 and the Act commenced in phases: the scam-penalty provisions on 30 December 2025, and the intimate-image and AI provisions on 17 August 2026. Producing an intimate image without consent (including AI-generated material) carries up to two years\' imprisonment, a fine, or both, with mandatory imprisonment where the subject is under 14.',
      },
      {
        title: '网络安全（救济与问责）法 2025',
        topicIds: ['governance-regulation', 'safety-ethics'],
        titleKo: '온라인 안전(구제 및 책임) 법 2025',
        titleJa: 'オンライン安全（救済と説明責任）法 2025',
        titleEn: 'Online Safety (Relief and Accountability) Act 2025',
        date: '2025-11 通过，2026-06-29 生效',
        recordDate: '2025-11',
        dateEn: 'Passed 2025-11, in force 2026-06-29',
        dateJa: '2025-11 可決、2026-06-29 施行',
        dateKo: '2025-11 통과, 2026-06-29 시행',
        authority: 'MDDI',
        authorityEn: 'Ministry of Digital Development and Information (MDDI)',
        authorityUrl: 'https://www.mddi.gov.sg/',
        scope: 'output',
        status: '已生效',
        statusKo: '이미 발효됨',
        statusJa: '既に発効しています。',
        statusEn: 'In force',
        summary: '受害者快速救济通道 + 平台问责机制——24 小时内须处理 AI 滥用投诉。',
        summaryKo: '피해자 신속 구제 채널 + 플랫폼 책임 메커니즘 — 24시간 내 AI 남용 불만 처리해야 합니다.',
        summaryJa:
          '被害者向け迅速救済チャネル + プラットフォーム説明責任メカニズム――24 時間以内に AI 乱用苦情を処理する必要があります。',
        summaryEn:
          'Fast-track victim relief plus platform accountability — AI-abuse complaints must be acted on within 24 hours.',
        body: '2025 年通过的 Online Safety 新法，重点是受害者救济与平台问责：(1) 受害者可向 Online Safety Commission（OSC）提交投诉，平台 24 小时内须处理；(2) 平台未履行义务可面临高额罚款；(3) AI 生成的诽谤、骚扰、性图像均覆盖。这是新加坡输出侧治理从"事后惩罚"转向"过程问责"的关键一步。法案 2025 年 11 月 5 日国会通过，网络安全委员会（OSC）与法定侵权条款 2026 年 6 月 29 日起生效，覆盖 13 类网络伤害。',
        sourceUrl:
          'https://www.mddi.gov.sg/newsroom/online-safety-commission-and-online-safety--relief-and-accountability--act-2025-to-start-on-29-june-2026/',
        bodyKo:
          '2025년 통과된 온라인 안전 신법은 피해자 구제와 플랫폼 책임에 중점을 두고 있습니다: (1) 피해자는 Online Safety Commission(OSC)에 불만을 제출할 수 있으며, 플랫폼은 24시간 내에 처리해야 합니다. (2) 플랫폼이 의무를 이행하지 않으면 높은 벌금에 직면할 수 있습니다. (3) AI 생성 명예 훼손, 괴롭힘, 성 이미지 모두 포함됩니다. 이는 싱가포르 출력 측면 치리가 「사후 처벌」에서 「과정 책임」으로 전환하는 핵심 단계입니다. 법안은 2025년 11월 5일 국회를 통과했고, Online Safety Commission(OSC)과 법정 불법행위 조항은 2026년 6월 29일부터 시행되어 13개 유형의 온라인 피해를 다룹니다.',
        bodyJa:
          '2025年に可決されたOnline Safety新法は、被害者救済とプラットフォーム問責に重点を置いています：(1) 被害者はOnline Safety Commission（OSC）に苦情を提出でき、プラットフォームは24時間以内に処理する必要があります；(2) プラットフォームが義務を果たさない場合、高額の罰金に直面する可能性があります；(3) AI生成の名誉毀損、嫌がらせ、性画像はすべて対象です。これはシンガポールの出力側治理が「事後的罰」から「プロセス問責」への転換の重要なステップです。法案は 2025 年 11 月 5 日に国会で可決され、Online Safety Commission（OSC）と法定不法行為条項は 2026 年 6 月 29 日に施行され、13 種類のオンライン被害を対象とします。',
        bodyEn:
          "The 2025 Online Safety Act focuses on victim relief and platform accountability: (1) victims may file complaints with the Online Safety Commission (OSC), which platforms must act on within 24 hours; (2) platforms that fail to comply face significant fines; (3) AI-generated defamation, harassment and sexual imagery all fall within scope. This marks a key step in Singapore's output-side governance shifting from after-the-fact punishment to in-process accountability. Parliament passed the Bill on 5 November 2025; the Online Safety Commission (OSC) and the statutory tort provisions commenced on 29 June 2026, covering 13 categories of online harms.",
      },
    ],
  },
  {
    title: '责任与治理',
    titleKo: '책임 및 치리',
    titleJa: '責任とガバナンス',
    titleEn: 'Liability and Governance',
    philosophy: '原则到工具到执法的渐进式路径——FEAT → Veritas → MindForge → AI Risk Management Guidelines。',
    philosophyKo:
      '원칙에서 도구에서 집행으로의 점진적 경로 — FEAT → Veritas → MindForge → AI Risk Management Guidelines',
    philosophyJa: '原則からツールから執行への漸進的パス——FEAT → Veritas → MindForge → AI Risk Management Guidelines。',
    philosophyEn:
      'A gradual path from principles to tools to enforcement — FEAT → Veritas → MindForge → AI Risk Management Guidelines.',
    items: [
      {
        title: '2026 年数字基础设施法',
        topicIds: ['governance-regulation', 'infrastructure-research'],
        titleKo: '디지털 인프라 법안(DIB, 초안)',
        titleJa: 'デジタルインフラ法案（DIB、草案）',
        titleEn: 'Digital Infrastructure Act 2026',
        date: '2026-10 通过，生效日期待公布',
        recordDate: '2026-10',
        dateEn: 'Passed 2026-10; commencement date not yet set',
        authority: '数码发展及新闻部 (MDDI) / 资讯通信媒体发展局 (IMDA)',
        authorityKo: '디지털 개발 및 정보부(MDDI) / 정보통신미디어개발청(IMDA)',
        authorityJa: 'デジタル発展・情報省 (MDDI) / 情報通信メディア開発庁 (IMDA)',
        authorityEn:
          'Ministry of Digital Development and Information (MDDI) / Infocomm Media Development Authority (IMDA)',
        authorityUrl: 'https://www.imda.gov.sg/',
        scope: 'governance',
        status: '已颁布',
        statusKo: '협의 중',
        statusJa: '協議中',
        statusEn: 'Enacted, not yet in force',
        summary: '给数据中心和云服务发牌照，把 AI 算力底座第一次纳入硬法监管；能效要求从自愿转强制。',
        summaryKo:
          '데이터 센터와 클라우드 서비스에 라이선스를 부여하여 AI 컴퓨팅 기반을 처음으로 강행법 규제에 편입시키며, 에너지 효율 요구 사항이 자발적에서 강제로 전환됩니다.',
        summaryJa:
          'データセンターとクラウドサービスにライセンスを付与し、AI コンピューティング基盤を初めて強行法規制に組み込む。エネルギー効率要件は任意から強制へ転換する。',
        summaryEn:
          'Licenses data centres and cloud services, bringing the AI compute layer under hard-law regulation for the first time; energy-efficiency requirements shift from voluntary to mandatory.',
        body: '**更新（2026-12-19）**：法案在 2026 年 10 月 7 日由国会通过，10 月 29 日获总统批准，成为《2026 年数字基础设施法》（2026 年第 25 号法）。生效日期由部长另行公布。下文是 2026 年 7 月咨询稿的内容。\n\n2026 年 7 月 1 日 MDDI 与 IMDA 就《数字基础设施法案》草案启动公众咨询，7 月 22 日截止。两套牌照：(1) **重大 FDI 牌照**——关键 IT 负载 ≥10 兆瓦且对外服务的数据中心设施服务，以及在新加坡年均收入 ≥1 亿新元的 IaaS/PaaS 云服务，须落实物理与网络安全措施、业务连续性与灾难恢复计划，并向 IMDA 报告安全事件与服务中断；(2) **数据中心牌照**——关键 IT 负载 ≥3 兆瓦的数据中心运营商全部纳管，须满足设施级 PUE 能效要求，IMDA 审批时还会考虑能源来源的可再生程度与温室气体排放。法案同步修订 2018 年《网络安全法》与 2024 年修正案，统一"基础性数字基础设施服务"与"数据中心设施服务"的定义。IMDA 获得发牌、吊销、发布实务守则与指令、罚款、执法调查的完整权力。对 AI 的意义：这是新加坡"不立横切 AI 法、用既有行业法纳管"方法论在算力层的落地——不谈模型不谈训练，但把 AI 基础设施的安全、韧性与能耗全部纳入监管视野。',
        bodyKo:
          '2026년 7월 1일 MDDI와 IMDA는 《디지털 인프라 법안》 초안에 대한 공개 협의를 시작했으며 7월 22일 마감되었습니다. 두 가지 라이선스: (1) **주요 FDI 라이선스**——핵심 IT 부하 ≥10메가와트이며 외부에 서비스를 제공하는 데이터 센터 시설 서비스, 그리고 싱가포르에서 연평균 수익 ≥1억 싱가포르 달러의 IaaS/PaaS 클라우드 서비스는 물리적 및 사이버 보안 조치, 비즈니스 연속성 및 재해 복구 계획을 실행하고 IMDA에 보안 사고와 서비스 중단을 보고해야 합니다. (2) **데이터 센터 라이선스**——핵심 IT 부하 ≥3메가와트의 데이터 센터 운영자가 모두 규제 대상이며, 시설 수준 PUE 에너지 효율 요구 사항을 충족해야 하고, IMDA는 심사 시 에너지원의 재생 가능 정도와 온실가스 배출도 고려합니다. 법안은 2018년 《사이버보안법》과 2024년 개정안을 동시에 수정하여 「기초 디지털 인프라 서비스」와 「데이터 센터 시설 서비스」의 정의를 통일합니다. IMDA는 라이선스 발급, 취소, 실무 규범 및 지침 발표, 벌금 부과, 집행 조사의 완전한 권한을 갖습니다. AI에 대한 의미: 이것은 싱가포르의 「횡단적 AI 법을 제정하지 않고 기존 산업법으로 규제한다」는 방법론이 컴퓨팅 계층에서 구현된 것입니다——모델이나 훈련을 논하지 않지만 AI 인프라의 보안, 회복력, 에너지 소비를 모두 규제 시야에 넣습니다.',
        bodyJa:
          '2026 年 7 月 1 日、MDDI と IMDA は《デジタルインフラ法案》草案についてパブリックコンサルテーションを開始し、7 月 22 日に締め切られた。2 種類のライセンス：(1) **主要 FDI ライセンス**——重要 IT 負荷 ≥10 メガワットで外部にサービスを提供するデータセンター施設サービス、およびシンガポールでの年間平均収益 ≥1 億シンガポールドルの IaaS/PaaS クラウドサービスは、物理的・サイバーセキュリティ対策、事業継続および災害復旧計画を実施し、IMDA にセキュリティインシデントとサービス中断を報告する必要がある。(2) **データセンターライセンス**——重要 IT 負荷 ≥3 メガワットのデータセンター運営者がすべて規制対象となり、施設レベルの PUE エネルギー効率要件を満たす必要があり、IMDA は審査時にエネルギー源の再生可能性と温室効果ガス排出も考慮する。法案は 2018 年《サイバーセキュリティ法》と 2024 年改正案を同時に修正し、「基礎デジタルインフラサービス」と「データセンター施設サービス」の定義を統一する。IMDA はライセンスの発行、取消、実務規範・指令の発出、罰金、執行調査の完全な権限を得る。AI にとっての意義：これはシンガポールの「横断的 AI 法を制定せず、既存の産業法で規制する」方法論のコンピューティング層での実装である——モデルも訓練も語らないが、AI インフラのセキュリティ、レジリエンス、エネルギー消費をすべて規制の視野に入れる。',
        bodyEn:
          '**Update (2026-12-19)**: Parliament passed the Bill on 7 October 2026 and the President assented on 29 October. It is now the Digital Infrastructure Act 2026 (No. 25 of 2026). It comes into operation on a date that the Minister appoints. The text below describes the July 2026 consultation draft.\n\nOn 1 July 2026, MDDI and IMDA opened public consultation on the draft Digital Infrastructure Bill, closing 22 July. Two licences: (1) **major FDI licence** — data centre facility services in DCs with a critical IT load of ≥10MW serving unrelated third parties, plus IaaS/PaaS cloud services earning ≥S$100m a year in Singapore, must implement physical and cybersecurity measures, business continuity and disaster recovery plans, and notify IMDA of security incidents and service disruptions; (2) **DC licence** — every data centre operator with a critical IT load of ≥3MW falls in scope and must meet facility-level PUE efficiency requirements, with IMDA also weighing the renewability of energy sources and greenhouse gas emissions when assessing applications. The Bill concurrently amends the Cybersecurity Act 2018 and its 2024 amendment to align the definitions of "foundational digital infrastructure service" and "data centre facility service". IMDA gains full powers to grant and revoke licences, issue codes of practice and directions, impose financial penalties, and conduct enforcement investigations. Why it matters for AI: this is Singapore\'s "no horizontal AI act, regulate through existing sector statutes" methodology applied at the compute layer — it says nothing about models or training, yet pulls the security, resilience and energy footprint of AI infrastructure into regulatory view.',
        sourceUrl: 'https://sso.agc.gov.sg/Acts-Supp/25-2026/Published',
        addedAt: '2026-07-28',
      },
      {
        title: '法院生成式 AI 使用指南',
        topicIds: ['governance-regulation', 'public-sector'],
        titleKo: '법원 생성형 AI 사용 지침',
        titleJa: '裁判所生成型 AI 使用ガイドライン',
        titleEn: 'Guide on Use of Generative AI Tools by Court Users',
        date: '2024-10',
        authority: '新加坡最高法院',
        authorityKo: '싱가포르 최고 법원',
        authorityJa: 'シンガポール最高裁判所',
        authorityEn: 'Supreme Court of Singapore',
        authorityUrl: 'https://www.judiciary.gov.sg/',
        scope: 'liability',
        status: '已颁布',
        statusKo: '이미 발포됨',
        statusJa: '既に公布されています。',
        statusEn: 'Issued',
        summary: '律师和当事人对使用 AI 准备的法律文件负最终责任，须披露 AI 使用情况。',
        summaryKo: '변호사와 당사자는 AI로 준비된 법률 문서에 대해 최종 책임을 지며, AI 사용 사실을 공개해야 합니다.',
        summaryJa:
          '弁護士と当事者は AI で準備された法律文書に対する最終的な責任を負い、AI の使用状況を開示する必要があります。',
        summaryEn:
          'Lawyers and litigants bear ultimate responsibility for legal documents prepared with AI assistance and must disclose any AI use.',
        body: "新加坡最高法院 2024 年发布的 Registrar's Circular No. 1 of 2024 适用于所有法院体系。三大原则：(1) 律师和当事人对提交法院的所有内容负最终责任，无论是否使用 AI 生成；(2) 使用 GenAI 辅助准备的法律文件须披露 AI 使用情况；(3) 引用的案例和法律条文须经人工核实（防止 AI 编造判例的风险）。这是司法系统对 AI 工具的务实态度——不禁止使用，但人类责任不可转移。",
        bodyKo:
          "싱가포르 최고 법원이 2024년 발표한 Registrar's Circular No. 1 of 2024는 모든 법원 체계에 적용됩니다. 세 가지 주요 원칙: (1) 변호사와 당사자는 AI 생성 여부에 관계없이 법원에 제출하는 모든 콘텐츠에 대해 최종 책임을 집니다. (2) GenAI 지원으로 준비된 법률 문서는 AI 사용 사실을 공개해야 합니다. (3) 인용된 사건과 법적 규정은 인간이 확인해야 합니다(AI가 판례를 조작하는 위험 방지). 이는 사법 체계의 AI 도구에 대한 실용적 태도입니다 — 사용을 금지하지는 않지만 인간의 책임은 이전할 수 없습니다.",
        bodyJa:
          "シンガポール最高裁判所2024年に発布されたRegistrar's Circular No. 1 of 2024は、すべての法廷体系に適用されます。三大原則：(1) 弁護士と当事者は、AI生成であるかどうかに関わらず、法廷に提出されたすべてのコンテンツについて最終的な責任を負います；(2) GenAIの支援を受けて準備された法律文書はAI使用状況を開示する必要があります；(3) 引用された事件および法律規定は、人工的に確認する必要があります（AI判例の捏造リスクを防ぐため）。これは司法制度のAIツールに対する実用的な態度です——使用を禁止しませんが、人間の責任は移譲できません。",
        bodyEn:
          "The Supreme Court of Singapore's Registrar's Circular No. 1 of 2024 applies across the entire court system. Three principles: (1) lawyers and litigants bear ultimate responsibility for all content submitted to court, whether or not AI was used; (2) legal documents prepared with the assistance of generative AI must disclose that AI was used; (3) cited cases and legal provisions must be verified by a human (to prevent the risk of AI fabricating precedent). This represents a pragmatic judicial posture toward AI tools — not banning use, but holding human responsibility non-transferable.",
        sourceUrl: 'https://www.judiciary.gov.sg/news-and-resources/news',
      },
      {
        title: 'MAS AI 模型风险管理信息文件',
        topicIds: ['finance', 'governance-regulation'],
        titleKo: 'MAS AI 위험 관리 지침',
        titleJa: 'MAS AI リスク管理ガイドライン',
        titleEn: 'MAS Information Paper on AI Model Risk Management',
        date: '2024-12',
        authority: 'MAS',
        authorityEn: 'Monetary Authority of Singapore (MAS)',
        authorityUrl: 'https://www.mas.gov.sg/',
        scope: 'governance',
        status: '已颁布',
        statusKo: '시행 중',
        statusJa: '既に発効しています。',
        statusEn: 'Issued',
        summary: 'MAS 检查银行的 AI 模型风险管理后，整理出良好实践，鼓励金融机构参考。不是强制规定。',
        summaryKo: '금융업 AI 모델 위험 관리를 위한 정식 규제 기대서—은행업 AI를 위한 세계 최초의 규제 문서입니다.',
        summaryJa: '金融業の AI モデルリスク管理に関する正式な規制期待書――世界初の銀行業 AI に特化した規制文書。',
        summaryEn:
          'Good practices for AI model risk management that MAS saw in its 2024 review of banks. Financial institutions are encouraged to use them. Not a binding rule.',
        body: 'MAS 于 2024 年中对银行的 AI（含生成式 AI）模型风险管理做了专题检查，2024 年 12 月 5 日发布信息文件。内容分三部分：治理与监督，关键风险管理系统与流程，AI 的开发与部署。MAS 鼓励所有金融机构参考这些做法。文件不是强制性的监管要求。',
        bodyKo:
          'MAS는 FEAT (2018) → Veritas (2021) → MindForge (2024)의 다년간 실무 경험을 정식 규제 기대서로 체계화했습니다. 모델 거버넌스, 제3자 AI 위험, 모델 모니터링, 인간-루프, 사건 대응 및 책임을 포함합니다. 함께 제공되는 BuildFin.ai 플랫폼을 통해 감시 기관들은 지속적으로 테스트 및 보고할 수 있습니다. 이는 은행업 AI를 위한 세계 최초의 규제 문서로, EU의 AI Act 금융 조항보다 더 빨리 시행됩니다.',
        bodyJa:
          'MASはFEAT (2018) → Veritas (2021) → MindForge (2024)の多年の実践蓄積経験を正式な規制期待書に固化させます。カバー範囲：モデル統治、第三者AIリスク、モデル監視、ループ内の人間、事件対応と責任。付属のBuildFin.aiプラットフォームにより、規制対象機関は継続的なテストと報告が可能になります。これはグローバル初の銀行業AI専門の規制文書であり、欧州AI Actの金融条項の実装より早いです。',
        bodyEn:
          'In mid-2024 MAS did a thematic review of how banks manage the risk of AI models, including generative AI. On 5 December 2024 it published an information paper with three parts: governance and oversight, key risk management systems and processes, and the development and deployment of AI. MAS encourages all financial institutions to use these practices. The paper is not a binding requirement.',
        sourceUrl:
          'https://www.mas.gov.sg/publications/monographs-or-information-paper/2024/artificial-intelligence-model-risk-management',
      },
      {
        title: 'CSA AI 系统安全指南',
        topicIds: ['safety-ethics', 'national-security'],
        titleKo: 'CSA AI 시스템 보안 지침',
        titleJa: 'CSA AI システムセキュリティガイドライン',
        titleEn: 'Guidelines and Companion Guide on Securing AI Systems',
        date: '2024-10',
        authority: 'CSA',
        authorityEn: 'Cyber Security Agency of Singapore (CSA)',
        authorityUrl: 'https://www.csa.gov.sg/',
        scope: 'governance',
        status: '已颁布',
        statusKo: '공표됨',
        statusJa: '既に公布されています。',
        statusEn: 'Issued',
        summary: 'AI 系统全生命周期安全最佳实践——填补 AI 安全治理空白。',
        summaryKo: 'AI 시스템 전 생명주기 보안 모범 사례—AI 보안 거버넌스 공백 채우기',
        summaryJa:
          'AI システムの全ライフサイクルセキュリティベストプラクティス――AI セキュリティガバナンスのギャップを埋める。',
        summaryEn:
          'Best practices for AI system security across the full lifecycle — filling a gap in AI security governance.',
        body: 'CSA 2024 年 10 月发布，覆盖 AI 系统全生命周期：规划与设计阶段的威胁建模、开发阶段的数据与模型安全、部署阶段的安全测试、运维阶段的监控与事件响应。重点关注对抗性攻击防御、数据投毒防范、模型窃取防护、供应链安全等 AI 特有风险。配套的 Securing Agentic AI 增补稿 2025 年 10 月 22 日发布草案公开征求意见（至 2025 年 12 月 31 日），定稿于 2026 年 6 月 17 日发布，把框架扩展到 Agentic AI 场景。',
        bodyKo:
          'CSA는 2024년 10월에 공표되었으며, AI 시스템의 전 생명주기를 다룹니다: 계획·설계 단계의 위협 모델링, 개발 단계의 데이터·모델 보안, 배포 단계의 보안 테스트, 운영 단계의 모니터링 및 사건 대응. 적대적 공격 방어, 데이터 오염 방지, 모델 도용 방지, 공급망 보안 등 AI 특유의 위험에 중점을 둡니다. 부속 문서인 Securing Agentic AI 보충 문서는 2025년 10월 22일 초안이 공개 협의용으로 발표되었고(2025년 12월 31일 마감), 최종본은 2026년 6월 17일 공개되어 프레임워크를 Agentic AI 시나리오까지 확장했습니다.',
        bodyJa:
          'CSA 2024年10月に発布され、AIシステムの全ライフサイクルをカバーします：計画および設計段階の脅威モデリング、開発段階のデータおよびモデル安全性、展開段階のセキュリティテスト、運用段階の監視およびインシデント対応。敵対的攻撃防御、データポイズニング防止、モデル盗難防御、サプライチェーンセキュリティなどのAI固有のリスクに重点を置きます。付属の Securing Agentic AI 補足文書は 2025 年 10 月 22 日に草案がパブリックコンサルテーション用に公開され（2025 年 12 月 31 日締切）、確定版は 2026 年 6 月 17 日に公表され、フレームワークを Agentic AI のシナリオへ拡張しています。',
        bodyEn:
          'Issued by CSA in October 2024, the guidelines cover the full AI system lifecycle: threat modelling at the planning and design stage, data and model security during development, security testing at deployment, and monitoring and incident response in operations. Particular focus is given to AI-specific risks such as adversarial attacks, data poisoning, model theft and supply-chain security. The companion addendum "Securing Agentic AI" was issued in draft for public consultation on 22 October 2025 (closing 31 December 2025), with the finalised version released on 17 June 2026, extending the framework to agentic AI use cases.',
      },
      {
        title: 'PDPA × AI 边界',
        topicIds: ['governance-regulation'],
        titleKo: 'PDPA × AI 경계',
        titleJa: 'PDPA × AI 境界',
        titleEn: 'Personal Data Protection Act (PDPA) — AI Application',
        date: '2012 / 2020 修订',
        dateEn: '2012 / 2020 (amended)',
        dateJa: '2012 / 2020 改正',
        dateKo: '2012 / 2020 개정',
        authority: 'PDPC',
        authorityEn: 'Personal Data Protection Commission (PDPC)',
        authorityUrl: 'https://www.pdpc.gov.sg/',
        scope: 'governance',
        status: '已生效',
        statusKo: '시행 중',
        statusJa: '既に発効しています。',
        statusEn: 'In force',
        summary: '为 AI 数据使用划定法律边界——合法利益例外（Business Improvement Exception）让 AI 训练有空间。',
        summaryKo:
          'AI 데이터 사용을 위한 법적 경계 설정—정당한 이익 예외(Business Improvement Exception)가 AI 훈련에 공간을 마련합니다.',
        summaryJa:
          'AI データ使用の法的境界を画定する――合法的利益例外（Business Improvement Exception）により AI 訓練に余地が生まれます。',
        summaryEn:
          'Sets the legal perimeter for personal data in AI — the Business Improvement Exception leaves room for AI training.',
        body: 'PDPA 2012 年通过，2020 年大幅修订加入 AI 相关条款。AI 时代特别重要的修改：(1) Business Improvement Exception——允许在不获取用户同意的情况下使用个人数据改进产品和服务（包括 AI 训练，需符合合理性测试）；(2) 数据可携带权；(3) 强化执法与处罚力度。配合 Copyright Act §244 形成新加坡 AI 训练数据使用的双重法律基础。',
        bodyKo:
          'PDPA는 2012년 통과되었으며, 2020년 AI 관련 조항을 추가하여 대폭 개정되었습니다. AI 시대에 특히 중요한 변경: (1) Business Improvement Exception—사용자 동의 없이 개인 데이터를 사용하여 제품과 서비스를 개선할 수 있음(AI 훈련 포함, 합리성 테스트 충족 필요); (2) 데이터 이동권; (3) 집행 강화 및 처벌 수준 강화. Copyright Act §244과 함께 싱가포르 AI 훈련 데이터 사용의 이중 법적 기초를 형성합니다.',
        bodyJa:
          'PDPA 2012年に可決され、2020年にAI関連条項を追加するために大幅に修正されました。AI時代に特に重要な修正：(1) Business Improvement Exception——ユーザーの同意を得ずに個人データを使用して製品およびサービスを改善することを許可します（AI訓練を含む、合理性テストに適合する必要があります）；(2) データポータビリティ権；(3) 執行および罰則力度の強化。Copyright Act §244と組み合わせて、シンガポールのAI訓練データ使用の二重の法的基盤を形成します。',
        bodyEn:
          'Enacted in 2012 and substantially amended in 2020 to add AI-relevant provisions. The most important changes for the AI era: (1) the Business Improvement Exception — allowing personal data to be used to improve products and services, including AI training, without user consent, subject to a reasonableness test; (2) the right to data portability; (3) strengthened enforcement and penalties. Together with Copyright Act §244, the PDPA forms the dual legal foundation for the use of training data for AI in Singapore.',
      },
    ],
  },
];

export const conclusion = `**为什么这套法律组合对 AI 公司有吸引力**：

1. **训练数据明确合法**——不像美国还在 fair use 法庭案例堆里挣扎
2. **输出端严但清晰**——你不能做什么写得很明白，而不是泛泛"风险"
3. **金融、医疗、法律分行业有规则**——而不是一个 EU AI Act 式的横切监管
4. **责任分配明确**——人在回路、披露义务、第三方 AI 责任都有书面规则

这是新加坡战略中"Trust 杠杆"（让企业敢部署）和"International 杠杆"（让外资把治理总部放新加坡）的法律支柱。`;

export const conclusionEn = `**Why this legal combination is attractive to AI companies**:

1. **Training data is unambiguously legal** — unlike the US, which is still working through fair-use case law.
2. **Output rules are strict but clear** — what you cannot do is spelled out plainly, not left as vague "risks".
3. **Sector-specific rules for finance, healthcare and law** — instead of one EU AI Act-style cross-cutting regime.
4. **Liability is explicit** — human-in-the-loop, disclosure duties and third-party AI responsibility are all codified.

This is the legal pillar of Singapore's "Trust" lever (giving enterprises the confidence to deploy) and "International" lever (drawing foreign firms to base governance functions in Singapore).`;
