const wordDatabase = [
  {
    "word": "confirm",
    "pos": "動詞",
    "meaning": "〜を確認する",
    "exEn": "Please confirm your reservation.",
    "exJa": "ご予約の確認をお願いいたします。"
  },
  {
    "word": "schedule",
    "pos": "名詞/動詞",
    "meaning": "予定、〜を予定する",
    "exEn": "The meeting is scheduled for 2 PM.",
    "exJa": "会議は午後2時に予定されています。"
  },
  {
    "word": "available",
    "pos": "形容詞",
    "meaning": "利用できる、空いている",
    "exEn": "This room is available now.",
    "exJa": "この部屋は現在利用可能です。"
  },
  {
    "word": "submit",
    "pos": "動詞",
    "meaning": "〜を提出する",
    "exEn": "You must submit the report by Friday.",
    "exJa": "金曜日までに報告書を提出しなければなりません。"
  },
  {
    "word": "department",
    "pos": "名詞",
    "meaning": "部署、部門",
    "exEn": "She works in the sales department.",
    "exJa": "彼女は営業部で働いています。"
  },
  {
    "word": "purchase",
    "pos": "動詞/名詞",
    "meaning": "〜を購入する、購入",
    "exEn": "Thank you for purchasing our product.",
    "exJa": "弊社製品をご購入いただきありがとうございます。"
  },
  {
    "word": "provide",
    "pos": "動詞",
    "meaning": "〜を提供する",
    "exEn": "We provide free Wi-Fi for guests.",
    "exJa": "宿泊客に無料Wi-Fiを提供しています。"
  },
  {
    "word": "require",
    "pos": "動詞",
    "meaning": "〜を必要とする、要求する",
    "exEn": "This job requires experience.",
    "exJa": "この仕事には経験が必要です。"
  },
  {
    "word": "increase",
    "pos": "動詞/名詞",
    "meaning": "増加する、増加",
    "exEn": "Sales increased by 10% last month.",
    "exJa": "先月、売上が10%増加しました。"
  },
  {
    "word": "announce",
    "pos": "動詞",
    "meaning": "〜を発表する",
    "exEn": "They announced a new plan today.",
    "exJa": "彼らは今日、新しい計画を発表しました。"
  },
  {
    "word": "attend",
    "pos": "動詞",
    "meaning": "〜に出席する",
    "exEn": "All staff must attend the training.",
    "exJa": "全スタッフが研修に出席しなければなりません。"
  },
  {
    "word": "delay",
    "pos": "名詞/動詞",
    "meaning": "遅れ、〜を遅らせる",
    "exEn": "We apologize for the delay.",
    "exJa": "遅れについてお詫び申し上げます。"
  },
  {
    "word": "equipment",
    "pos": "名詞",
    "meaning": "設備、機器",
    "exEn": "The office needs new equipment.",
    "exJa": "オフィスには新しい機器が必要です。"
  },
  {
    "word": "invoice",
    "pos": "名詞",
    "meaning": "請求書",
    "exEn": "Please pay the invoice within 30 days.",
    "exJa": "30日以内に請求書のお支払いをお願いします。"
  },
  {
    "word": "offer",
    "pos": "動詞/名詞",
    "meaning": "〜を提供する、申し出",
    "exEn": "They offered me a great job.",
    "exJa": "彼らは私に素晴らしい仕事を提示してくれました。"
  },
  {
    "word": "employee",
    "pos": "名詞",
    "meaning": "従業員、社員",
    "exEn": "The company has 500 employees.",
    "exJa": "その会社には500人の従業員がいます。"
  },
  {
    "word": "employer",
    "pos": "名詞",
    "meaning": "雇用主、雇い主",
    "exEn": "He is a very fair employer.",
    "exJa": "彼はとても公正な雇用主です。"
  },
  {
    "word": "client",
    "pos": "名詞",
    "meaning": "顧客、依頼人",
    "exEn": "We have a meeting with a client.",
    "exJa": "顧客との打ち合わせがあります。"
  },
  {
    "word": "customer",
    "pos": "名詞",
    "meaning": "客、消費者",
    "exEn": "Customer satisfaction is our priority.",
    "exJa": "顧客満足が私たちの最優先事項です。"
  },
  {
    "word": "colleague",
    "pos": "名詞",
    "meaning": "同僚",
    "exEn": "I had lunch with my colleague.",
    "exJa": "同僚と昼食をとりました。"
  },
  {
    "word": "manager",
    "pos": "名詞",
    "meaning": "部長、店長、管理者",
    "exEn": "Please ask the store manager.",
    "exJa": "店長にお尋ねください。"
  },
  {
    "word": "contract",
    "pos": "名詞/動詞",
    "meaning": "契約、契約する",
    "exEn": "Please sign the contract here.",
    "exJa": "こちらに契約書のサインをお願いします。"
  },
  {
    "word": "agreement",
    "pos": "名詞",
    "meaning": "合意、契約書",
    "exEn": "Both sides reached an agreement.",
    "exJa": "双方は合意に達しました。"
  },
  {
    "word": "document",
    "pos": "名詞/動詞",
    "meaning": "書類、文書",
    "exEn": "Keep these documents in a safe place.",
    "exJa": "これらの書類は安全な場所に保管してください。"
  },
  {
    "word": "application",
    "pos": "名詞",
    "meaning": "応募、申込書、アプリ",
    "exEn": "Fill out the application form.",
    "exJa": "申込書に記入してください。"
  },
  {
    "word": "apply",
    "pos": "動詞",
    "meaning": "応募する、申し込む、適用する",
    "exEn": "She applied for the position.",
    "exJa": "彼女はその職に応募しました。"
  },
  {
    "word": "resume",
    "pos": "名詞",
    "meaning": "履歴書",
    "exEn": "Send your resume by email.",
    "exJa": "メールで履歴書を送ってください。"
  },
  {
    "word": "hire",
    "pos": "動詞",
    "meaning": "〜を雇う",
    "exEn": "We plan to hire three new staff.",
    "exJa": "新しいスタッフを3名雇う予定です。"
  },
  {
    "word": "promote",
    "pos": "動詞",
    "meaning": "〜を昇進させる、促進する",
    "exEn": "He was promoted to sales manager.",
    "exJa": "彼は営業部長に昇進しました。"
  },
  {
    "word": "retire",
    "pos": "動詞",
    "meaning": "退職する、引退する",
    "exEn": "Mr. Sato will retire next month.",
    "exJa": "佐藤氏は来月退職します。"
  },
  {
    "word": "salary",
    "pos": "名詞",
    "meaning": "給料、給与",
    "exEn": "The job offers a good salary.",
    "exJa": "その仕事は良い給与を提示しています。"
  },
  {
    "word": "benefit",
    "pos": "名詞/動詞",
    "meaning": "利益、福利厚生、利益を得る",
    "exEn": "The company provides health benefits.",
    "exJa": "その会社は健康保険などの福利厚生を提供しています。"
  },
  {
    "word": "conference",
    "pos": "名詞",
    "meaning": "会議、カンファレンス",
    "exEn": "The annual conference is in Tokyo.",
    "exJa": "年次会議は東京で開かれます。"
  },
  {
    "word": "seminar",
    "pos": "名詞",
    "meaning": "セミナー、講習会",
    "exEn": "I attended a business seminar.",
    "exJa": "ビジネスセミナーに参加しました。"
  },
  {
    "word": "presentation",
    "pos": "名詞",
    "meaning": "発表、プレゼン",
    "exEn": "Her presentation was very clear.",
    "exJa": "彼女のプレゼンはとても分かりやすかったです。"
  },
  {
    "word": "participant",
    "pos": "名詞",
    "meaning": "参加者",
    "exEn": "Each participant received a booklet.",
    "exJa": "各参加者は小冊子を受け取りました。"
  },
  {
    "word": "register",
    "pos": "動詞",
    "meaning": "登録する",
    "exEn": "Please register online before May 1.",
    "exJa": "5月1日までにオンラインで登録してください。"
  },
  {
    "word": "cancel",
    "pos": "動詞",
    "meaning": "〜を取り消す、中止する",
    "exEn": "The flight was canceled due to snow.",
    "exJa": "雪のためその便は欠航になりました。"
  },
  {
    "word": "postpone",
    "pos": "動詞",
    "meaning": "〜を延期する",
    "exEn": "We had to postpone the event.",
    "exJa": "私たちはそのイベントを延期しなければなりませんでした。"
  },
  {
    "word": "reschedule",
    "pos": "動詞",
    "meaning": "〜の予定を変更する",
    "exEn": "Can we reschedule our meeting?",
    "exJa": "会議の予定を変更できますか？"
  },
  {
    "word": "arrange",
    "pos": "動詞",
    "meaning": "〜を手配する、並べる",
    "exEn": "I will arrange a taxi for you.",
    "exJa": "タクシーを手配いたします。"
  },
  {
    "word": "prepare",
    "pos": "動詞",
    "meaning": "〜を準備する",
    "exEn": "Please prepare the slides by tomorrow.",
    "exJa": "明日までにスライドを準備してください。"
  },
  {
    "word": "receive",
    "pos": "動詞",
    "meaning": "〜を受け取る",
    "exEn": "Did you receive my message?",
    "exJa": "私のメッセージを受け取りましたか？"
  },
  {
    "word": "accept",
    "pos": "動詞",
    "meaning": "〜を受け入れる、承諾する",
    "exEn": "We accept all major credit cards.",
    "exJa": "主要なクレジットカードはすべてご利用いただけます。"
  },
  {
    "word": "reject",
    "pos": "動詞",
    "meaning": "〜を断る、却下する",
    "exEn": "The committee rejected the proposal.",
    "exJa": "委員会はその提案を却下しました。"
  },
  {
    "word": "approve",
    "pos": "動詞",
    "meaning": "〜を承認する",
    "exEn": "The manager approved my vacation request.",
    "exJa": "部長は私の休暇申請を承認しました。"
  },
  {
    "word": "request",
    "pos": "名詞/動詞",
    "meaning": "要請、依頼、〜を要請する",
    "exEn": "We received a request for a catalog.",
    "exJa": "カタログの請求を受け取りました。"
  },
  {
    "word": "recommend",
    "pos": "動詞",
    "meaning": "〜を勧める",
    "exEn": "I highly recommend this hotel.",
    "exJa": "このホテルを強くお勧めします。"
  },
  {
    "word": "suggest",
    "pos": "動詞",
    "meaning": "〜を提案する",
    "exEn": "He suggested a new marketing idea.",
    "exJa": "彼は新しいマーケティング案を提案しました。"
  },
  {
    "word": "propose",
    "pos": "動詞",
    "meaning": "〜を提案する",
    "exEn": "She proposed cutting travel costs.",
    "exJa": "彼女は出張費を削減することを提案しました。"
  },
  {
    "word": "improve",
    "pos": "動詞",
    "meaning": "〜を改善する、向上する",
    "exEn": "We want to improve customer service.",
    "exJa": "顧客サービスを向上させたいです。"
  },
  {
    "word": "reduce",
    "pos": "動詞",
    "meaning": "〜を減らす、削減する",
    "exEn": "This machine reduces energy use.",
    "exJa": "この機械はエネルギー使用量を減らします。"
  },
  {
    "word": "decrease",
    "pos": "動詞/名詞",
    "meaning": "減少する、減少",
    "exEn": "Production costs decreased this year.",
    "exJa": "今年は製造コストが減少しました。"
  },
  {
    "word": "expand",
    "pos": "動詞",
    "meaning": "〜を拡大する、広がる",
    "exEn": "The company plans to expand into Asia.",
    "exJa": "その会社はアジアへの事業拡大を計画しています。"
  },
  {
    "word": "deliver",
    "pos": "動詞",
    "meaning": "〜を配達する",
    "exEn": "The package will be delivered today.",
    "exJa": "荷物は本日配達されます。"
  },
  {
    "word": "shipment",
    "pos": "名詞",
    "meaning": "発送、積み荷",
    "exEn": "Your shipment is on the way.",
    "exJa": "ご注文の品は発送済みで配送中です。"
  },
  {
    "word": "warehouse",
    "pos": "名詞",
    "meaning": "倉庫",
    "exEn": "The goods are stored in a warehouse.",
    "exJa": "商品は倉庫に保管されています。"
  },
  {
    "word": "inventory",
    "pos": "名詞",
    "meaning": "在庫、棚卸し",
    "exEn": "We check our inventory every month.",
    "exJa": "毎月在庫を確認しています。"
  },
  {
    "word": "merchandise",
    "pos": "名詞",
    "meaning": "商品（数えない名詞）",
    "exEn": "All merchandise is on sale today.",
    "exJa": "本日すべての商品がセール中です。"
  },
  {
    "word": "discount",
    "pos": "名詞/動詞",
    "meaning": "割引、〜を割引く",
    "exEn": "Members get a 20% discount.",
    "exJa": "会員は20%の割引を受けられます。"
  },
  {
    "word": "refund",
    "pos": "名詞/動詞",
    "meaning": "返金、〜を返金する",
    "exEn": "You can ask for a full refund.",
    "exJa": "全額返金を求めることができます。"
  },
  {
    "word": "receipt",
    "pos": "名詞",
    "meaning": "レシート、領収書",
    "exEn": "Please keep your receipt.",
    "exJa": "レシートを保管しておいてください。"
  },
  {
    "word": "charge",
    "pos": "名詞/動詞",
    "meaning": "料金、〜を請求する",
    "exEn": "There is no charge for parking.",
    "exJa": "駐車料金は無料です。"
  },
  {
    "word": "fee",
    "pos": "名詞",
    "meaning": "料金、手数料",
    "exEn": "The admission fee is 10 dollars.",
    "exJa": "入場料は10ドルです。"
  },
  {
    "word": "budget",
    "pos": "名詞",
    "meaning": "予算",
    "exEn": "We must stay within our budget.",
    "exJa": "予算内に収めなければなりません。"
  },
  {
    "word": "expense",
    "pos": "名詞",
    "meaning": "費用、経費",
    "exEn": "The company covers travel expenses.",
    "exJa": "会社が出張経費を負担します。"
  },
  {
    "word": "profit",
    "pos": "名詞",
    "meaning": "利益",
    "exEn": "The firm made a huge profit.",
    "exJa": "その企業は巨額の利益を上げました。"
  },
  {
    "word": "revenue",
    "pos": "名詞",
    "meaning": "収入、歳入、売上高",
    "exEn": "Ad revenue grew by 15%.",
    "exJa": "広告収入が15%増加しました。"
  },
  {
    "word": "account",
    "pos": "名詞",
    "meaning": "口座、アカウント、取引先",
    "exEn": "I opened a new bank account.",
    "exJa": "新しい銀行口座を開設しました。"
  },
  {
    "word": "branch",
    "pos": "名詞",
    "meaning": "支店、支部、枝",
    "exEn": "Our Osaka branch opened last week.",
    "exJa": "大阪支店が先週オープンしました。"
  },
  {
    "word": "headquarters",
    "pos": "名詞",
    "meaning": "本社、本部",
    "exEn": "The headquarters is located in London.",
    "exJa": "本社はロンドンにあります。"
  },
  {
    "word": "facility",
    "pos": "名詞",
    "meaning": "施設、設備",
    "exEn": "The hotel has great fitness facilities.",
    "exJa": "そのホテルには素晴らしいフィットネス施設があります。"
  },
  {
    "word": "location",
    "pos": "名詞",
    "meaning": "場所、立地",
    "exEn": "The store is in a convenient location.",
    "exJa": "その店は便利な立地にあります。"
  },
  {
    "word": "renovate",
    "pos": "動詞",
    "meaning": "〜を改装する、修復する",
    "exEn": "They are renovating the lobby.",
    "exJa": "彼らはロビーを改装中です。"
  },
  {
    "word": "maintain",
    "pos": "動詞",
    "meaning": "〜を維持する、整備する",
    "exEn": "We must maintain high quality.",
    "exJa": "高い品質を維持しなければなりません。"
  },
  {
    "word": "repair",
    "pos": "動詞/名詞",
    "meaning": "〜を修理する、修理",
    "exEn": "The printer needs to be repaired.",
    "exJa": "そのプリンターは修理が必要です。"
  },
  {
    "word": "replace",
    "pos": "動詞",
    "meaning": "〜を取り替える、後任になる",
    "exEn": "We need to replace the old batteries.",
    "exJa": "古い電池を取り替える必要があります。"
  },
  {
    "word": "install",
    "pos": "動詞",
    "meaning": "〜を設置する、インストールする",
    "exEn": "A technician installed the software.",
    "exJa": "技術者がそのソフトをインストールしました。"
  },
  {
    "word": "operate",
    "pos": "動詞",
    "meaning": "〜を操作する、運営する",
    "exEn": "How do you operate this machine?",
    "exJa": "この機械はどのように操作しますか？"
  },
  {
    "word": "instruction",
    "pos": "名詞",
    "meaning": "指示、説明書",
    "exEn": "Read the instructions carefully.",
    "exJa": "説明書をよく読んでください。"
  },
  {
    "word": "manual",
    "pos": "名詞/形容詞",
    "meaning": "取扱説明書、手動の",
    "exEn": "Check the user manual for details.",
    "exJa": "詳細は取扱説明書を確認してください。"
  },
  {
    "word": "policy",
    "pos": "名詞",
    "meaning": "方針、規定、保険証券",
    "exEn": "What is your return policy?",
    "exJa": "返品規定はどうなっていますか？"
  },
  {
    "word": "regulation",
    "pos": "名詞",
    "meaning": "規則、規制",
    "exEn": "Follow all safety regulations.",
    "exJa": "すべての安全規則に従ってください。"
  },
  {
    "word": "procedure",
    "pos": "名詞",
    "meaning": "手順、手続き",
    "exEn": "Please follow the standard procedure.",
    "exJa": "標準的な手順に従ってください。"
  },
  {
    "word": "deadline",
    "pos": "名詞",
    "meaning": "締め切り、期限",
    "exEn": "The deadline for the project is Friday.",
    "exJa": "プロジェクトの締め切りは金曜日です。"
  },
  {
    "word": "due",
    "pos": "形容詞",
    "meaning": "期限が来て、〜の予定で",
    "exEn": "The payment is due tomorrow.",
    "exJa": "支払いの期限は明日です。"
  },
  {
    "word": "urgent",
    "pos": "形容詞",
    "meaning": "緊急の",
    "exEn": "I have an urgent message for you.",
    "exJa": "緊急の伝言があります。"
  },
  {
    "word": "immediately",
    "pos": "副詞",
    "meaning": "すぐに、直ちに",
    "exEn": "Please call me back immediately.",
    "exJa": "すぐに折り返しお電話ください。"
  },
  {
    "word": "recently",
    "pos": "副詞",
    "meaning": "最近",
    "exEn": "We recently updated our website.",
    "exJa": "最近ウェブサイトを更新しました。"
  },
  {
    "word": "currently",
    "pos": "副詞",
    "meaning": "現在、今のところ",
    "exEn": "Mr. Lee is currently out of the office.",
    "exJa": "リー氏は現在外出中です。"
  },
  {
    "word": "approximately",
    "pos": "副詞",
    "meaning": "およそ、約",
    "exEn": "The trip takes approximately two hours.",
    "exJa": "その移動にはおよそ2時間かかります。"
  },
  {
    "word": "extremely",
    "pos": "副詞",
    "meaning": "非常に、極めて",
    "exEn": "The new software is extremely useful.",
    "exJa": "新しいソフトは非常に便利です。"
  },
  {
    "word": "efficient",
    "pos": "形容詞",
    "meaning": "効率的な",
    "exEn": "This is a more efficient way to work.",
    "exJa": "これはより効率的な働き方です。"
  },
  {
    "word": "effective",
    "pos": "形容詞",
    "meaning": "効果的な",
    "exEn": "The ad campaign was very effective.",
    "exJa": "その広告キャンペーンはとても効果的でした。"
  },
  {
    "word": "reliable",
    "pos": "形容詞",
    "meaning": "信頼できる",
    "exEn": "She is a very reliable employee.",
    "exJa": "彼女はとても信頼できる社員です。"
  },
  {
    "word": "responsible",
    "pos": "形容詞",
    "meaning": "責任がある、担当している",
    "exEn": "He is responsible for customer support.",
    "exJa": "彼はカスタマーサポートを担当しています。"
  },
  {
    "word": "familiar",
    "pos": "形容詞",
    "meaning": "よく知っている、精通している",
    "exEn": "Are you familiar with this program?",
    "exJa": "このプログラムに精通していますか？"
  },
  {
    "word": "convenient",
    "pos": "形容詞",
    "meaning": "便利な、都合の良い",
    "exEn": "Let me know a convenient time for you.",
    "exJa": "ご都合の良い時間を教えてください。"
  },
  {
    "word": "temporary",
    "pos": "形容詞",
    "meaning": "一時的な、臨時の",
    "exEn": "This is just a temporary solution.",
    "exJa": "これは一時的な解決策にすぎません。"
  },
  {
    "word": "annual",
    "pos": "形容詞",
    "meaning": "年に一度の、年間の",
    "exEn": "We hold an annual company picnic.",
    "exJa": "毎年恒例の社内ピクニックを開催します。"
  },
  {
    "word": "attach",
    "pos": "動詞",
    "meaning": "〜を添付する、取り付ける",
    "exEn": "I attached the file to my email.",
    "exJa": "メールにファイルを添付しました。"
  },
  {
    "word": "enclose",
    "pos": "動詞",
    "meaning": "〜を同封する、囲む",
    "exEn": "Please find the receipt enclosed.",
    "exJa": "同封の領収書をご確認ください。"
  },
  {
    "word": "appreciate",
    "pos": "動詞",
    "meaning": "〜に感謝する、高く評価する",
    "exEn": "We appreciate your prompt reply.",
    "exJa": "迅速なお返事に感謝いたします。"
  },
  {
    "word": "apologize",
    "pos": "動詞",
    "meaning": "謝罪する",
    "exEn": "I apologize for the inconvenience.",
    "exJa": "ご不便をおかけして申し訳ございません。"
  },
  {
    "word": "inconvenience",
    "pos": "名詞",
    "meaning": "不便、迷惑",
    "exEn": "Sorry for any inconvenience caused.",
    "exJa": "ご迷惑をおかけして申し訳ありません。"
  },
  {
    "word": "inquiry",
    "pos": "名詞",
    "meaning": "問い合わせ、調査",
    "exEn": "Thank you for your inquiry.",
    "exJa": "お問い合わせありがとうございます。"
  },
  {
    "word": "respond",
    "pos": "動詞",
    "meaning": "返答する、対応する",
    "exEn": "Please respond by tomorrow morning.",
    "exJa": "明日の朝までにお返事ください。"
  },
  {
    "word": "notify",
    "pos": "動詞",
    "meaning": "〜に通知する、知らせる",
    "exEn": "We will notify you of the results.",
    "exJa": "結果についてお知らせいたします。"
  },
  {
    "word": "inform",
    "pos": "動詞",
    "meaning": "〜に知らせる、報告する",
    "exEn": "Please inform us of any changes.",
    "exJa": "変更があればお知らせください。"
  },
  {
    "word": "remind",
    "pos": "動詞",
    "meaning": "〜に思い出させる、念を押す",
    "exEn": "Remind me to call Mr. Brown.",
    "exJa": "ブラウン氏に電話するよう私に念押ししてください。"
  },
  {
    "word": "agenda",
    "pos": "名詞",
    "meaning": "議題、予定表",
    "exEn": "Here is the agenda for today's meeting.",
    "exJa": "こちらが本日の会議の議題です。"
  },
  {
    "word": "candidate",
    "pos": "名詞",
    "meaning": "候補者、志願者",
    "exEn": "We interviewed five candidates.",
    "exJa": "5人の候補者と面接しました。"
  },
  {
    "word": "committee",
    "pos": "名詞",
    "meaning": "委員会",
    "exEn": "The committee will meet next week.",
    "exJa": "委員会は来週開かれます。"
  },
  {
    "word": "comply",
    "pos": "動詞",
    "meaning": "従う、遵守する",
    "exEn": "All staff must comply with the rules.",
    "exJa": "全スタッフは規則に従わなければなりません。"
  },
  {
    "word": "negotiate",
    "pos": "動詞",
    "meaning": "交渉する",
    "exEn": "They are negotiating a new contract.",
    "exJa": "彼らは新しい契約について交渉中です。"
  },
  {
    "word": "authorize",
    "pos": "動詞",
    "meaning": "〜を許可する、権限を与える",
    "exEn": "Only managers can authorize refunds.",
    "exJa": "管理者のみが返金を許可できます。"
  },
  {
    "word": "prohibit",
    "pos": "動詞",
    "meaning": "〜を禁止する",
    "exEn": "Smoking is strictly prohibited here.",
    "exJa": "ここでは喫煙が厳しく禁止されています。"
  },
  {
    "word": "permit",
    "pos": "動詞/名詞",
    "meaning": "〜を許可する、許可証",
    "exEn": "You need a parking permit.",
    "exJa": "駐車許可証が必要です。"
  },
  {
    "word": "beverage",
    "pos": "名詞",
    "meaning": "飲み物、飲料",
    "exEn": "Food and beverages are not allowed.",
    "exJa": "食べ物と飲み物は持ち込み禁止です。"
  },
  {
    "word": "complimentary",
    "pos": "形容詞",
    "meaning": "無料の、優待の",
    "exEn": "Guests receive a complimentary drink.",
    "exJa": "宿泊客は無料のドリンクを受け取れます。"
  },
  {
    "word": "complaint",
    "pos": "名詞",
    "meaning": "苦情、不満",
    "exEn": "We received a complaint about noise.",
    "exJa": "騒音に関する苦情を受け取りました。"
  },
  {
    "word": "brochure",
    "pos": "名詞",
    "meaning": "パンフレット、小冊子",
    "exEn": "Take a travel brochure from the rack.",
    "exJa": "ラックから旅行パンフレットをお取りください。"
  },
  {
    "word": "catalog",
    "pos": "名詞",
    "meaning": "カタログ",
    "exEn": "Our spring catalog is now available.",
    "exJa": "春号のカタログが配布中です。"
  },
  {
    "word": "directory",
    "pos": "名詞",
    "meaning": "名簿、案内板、住所録",
    "exEn": "Check the building directory in the lobby.",
    "exJa": "ロビーにあるビル案内板を確認してください。"
  },
  {
    "word": "subscribe",
    "pos": "動詞",
    "meaning": "定期購読する、登録する",
    "exEn": "Subscribe to our weekly newsletter.",
    "exJa": "週刊ニュースレターに登録してください。"
  },
  {
    "word": "subscription",
    "pos": "名詞",
    "meaning": "定期購読、サブスクリプション",
    "exEn": "My magazine subscription expired.",
    "exJa": "雑誌の定期購読の期限が切れました。"
  },
  {
    "word": "expire",
    "pos": "動詞",
    "meaning": "期限が切れる",
    "exEn": "Your coupon expires at the end of May.",
    "exJa": "クーポンの有効期限は5月末です。"
  },
  {
    "word": "renew",
    "pos": "動詞",
    "meaning": "〜を更新する、再開する",
    "exEn": "I need to renew my passport.",
    "exJa": "パスポートを更新する必要があります。"
  },
  {
    "word": "guarantee",
    "pos": "名詞/動詞",
    "meaning": "保証、保証書、〜を保証する",
    "exEn": "The TV comes with a two-year guarantee.",
    "exJa": "そのテレビには2年間の保証が付いています。"
  },
  {
    "word": "warranty",
    "pos": "名詞",
    "meaning": "品質保証（書）",
    "exEn": "The repair is covered under warranty.",
    "exJa": "その修理は保証の対象内です。"
  },
  {
    "word": "defective",
    "pos": "形容詞",
    "meaning": "欠陥のある、不良の",
    "exEn": "Please return any defective items.",
    "exJa": "不良品は返品してください。"
  },
  {
    "word": "exchange",
    "pos": "動詞/名詞",
    "meaning": "〜を交換する、交換",
    "exEn": "Can I exchange this shirt for a larger size?",
    "exJa": "このシャツを大きいサイズに交換できますか？"
  },
  {
    "word": "estimate",
    "pos": "名詞/動詞",
    "meaning": "見積もり、〜を見積もる",
    "exEn": "We can give you a free estimate.",
    "exJa": "無料でお見積もりいたします。"
  },
  {
    "word": "quote",
    "pos": "名詞/動詞",
    "meaning": "見積もり（額）、引用する",
    "exEn": "They sent us a price quote.",
    "exJa": "彼らは価格の見積書を送ってきました。"
  },
  {
    "word": "supplier",
    "pos": "名詞",
    "meaning": "供給業者、仕入先",
    "exEn": "We found a new parts supplier.",
    "exJa": "新しい部品の仕入先を見つけました。"
  },
  {
    "word": "manufacturer",
    "pos": "名詞",
    "meaning": "製造業者、メーカー",
    "exEn": "Contact the manufacturer directly.",
    "exJa": "メーカーに直接お問い合わせください。"
  },
  {
    "word": "distribute",
    "pos": "動詞",
    "meaning": "〜を配布する、流通させる",
    "exEn": "Staff distributed flyers at the station.",
    "exJa": "スタッフが駅でチラシを配布しました。"
  },
  {
    "word": "retail",
    "pos": "名詞/形容詞",
    "meaning": "小売、小売りの",
    "exEn": "She has ten years of retail experience.",
    "exJa": "彼女には10年間の小売業の経験があります。"
  },
  {
    "word": "wholesale",
    "pos": "名詞/形容詞",
    "meaning": "卸売、卸売りの",
    "exEn": "We buy goods at wholesale prices.",
    "exJa": "私たちは卸売価格で商品を仕入れています。"
  },
  {
    "word": "transfer",
    "pos": "動詞/名詞",
    "meaning": "転勤する、乗り換える、移動",
    "exEn": "He was transferred to the Nagoya office.",
    "exJa": "彼は名古屋支社に転勤になりました。"
  },
  {
    "word": "relocate",
    "pos": "動詞",
    "meaning": "移転する、引っ越す",
    "exEn": "Our head office will relocate next year.",
    "exJa": "本社は来年移転します。"
  },
  {
    "word": "commute",
    "pos": "動詞/名詞",
    "meaning": "通勤する、通勤",
    "exEn": "She commutes to Tokyo by train.",
    "exJa": "彼女は電車で東京へ通勤しています。"
  },
  {
    "word": "transportation",
    "pos": "名詞",
    "meaning": "交通機関、輸送",
    "exEn": "Public transportation is very good here.",
    "exJa": "ここは公共交通機関がとても充実しています。"
  },
  {
    "word": "departure",
    "pos": "名詞",
    "meaning": "出発",
    "exEn": "Check the departure time on your ticket.",
    "exJa": "チケットの出発時刻を確認してください。"
  },
  {
    "word": "arrival",
    "pos": "名詞",
    "meaning": "到着",
    "exEn": "Upon arrival, please check in at the desk.",
    "exJa": "到着次第、受付でチェックインしてください。"
  },
  {
    "word": "destination",
    "pos": "名詞",
    "meaning": "目的地、行き先",
    "exEn": "Paris is a popular tourist destination.",
    "exJa": "パリは人気の観光地です。"
  },
  {
    "word": "passenger",
    "pos": "名詞",
    "meaning": "乗客",
    "exEn": "All passengers must wear seat belts.",
    "exJa": "すべての乗客はシートベルトを着用しなければなりません。"
  },
  {
    "word": "luggage",
    "pos": "名詞",
    "meaning": "手荷物、旅行かばん",
    "exEn": "Do not leave your luggage unattended.",
    "exJa": "手荷物から目を離さないでください。"
  },
  {
    "word": "accommodation",
    "pos": "名詞",
    "meaning": "宿泊施設",
    "exEn": "Hotel accommodation is included.",
    "exJa": "ホテルの宿泊が含まれています。"
  },
  {
    "word": "itinerary",
    "pos": "名詞",
    "meaning": "旅程表、旅行計画",
    "exEn": "I emailed you my flight itinerary.",
    "exJa": "フライトの旅程表をメールで送りました。"
  },
  {
    "word": "exhibition",
    "pos": "名詞",
    "meaning": "展示会、展覧会",
    "exEn": "We visited an art exhibition.",
    "exJa": "美術展を訪れました。"
  },
  {
    "word": "audience",
    "pos": "名詞",
    "meaning": "観客、聴衆",
    "exEn": "The audience applauded loudly.",
    "exJa": "観客は大きな拍手を送りました。"
  },
  {
    "word": "venue",
    "pos": "名詞",
    "meaning": "会場、開催地",
    "exEn": "The concert venue is near the station.",
    "exJa": "コンサート会場は駅の近くです。"
  },
  {
    "word": "celebrate",
    "pos": "動詞",
    "meaning": "〜を祝う",
    "exEn": "We celebrated our 10th anniversary.",
    "exJa": "創立10周年を祝いました。"
  },
  {
    "word": "anniversary",
    "pos": "名詞",
    "meaning": "記念日、周年",
    "exEn": "Today is our company's anniversary.",
    "exJa": "今日は当社の創立記念日です。"
  },
  {
    "word": "donation",
    "pos": "名詞",
    "meaning": "寄付、寄贈",
    "exEn": "Thank you for your generous donation.",
    "exJa": "寛大なご寄付に感謝いたします。"
  },
  {
    "word": "volunteer",
    "pos": "名詞/動詞",
    "meaning": "ボランティア、志願する",
    "exEn": "Many local residents volunteered to help.",
    "exJa": "多くの地元住民がボランティアで手伝いました。"
  },
  {
    "word": "environment",
    "pos": "名詞",
    "meaning": "環境",
    "exEn": "We care about protecting the environment.",
    "exJa": "私たちは環境保護に関心を持っています。"
  },
  {
    "word": "recycle",
    "pos": "動詞",
    "meaning": "〜をリサイクルする",
    "exEn": "Please recycle paper and plastic.",
    "exJa": "紙とプラスチックをリサイクルしてください。"
  },
  {
    "word": "pollution",
    "pos": "名詞",
    "meaning": "汚染、公害",
    "exEn": "The city is trying to reduce air pollution.",
    "exJa": "その市は大気汚染を減らそうとしています。"
  },
  {
    "word": "agriculture",
    "pos": "名詞",
    "meaning": "農業",
    "exEn": "Agriculture is important in this region.",
    "exJa": "この地域では農業が重要です。"
  },
  {
    "word": "construction",
    "pos": "名詞",
    "meaning": "建設、工事",
    "exEn": "The bridge is still under construction.",
    "exJa": "その橋はまだ建設中です。"
  },
  {
    "word": "architect",
    "pos": "名詞",
    "meaning": "建築家",
    "exEn": "A famous architect designed this building.",
    "exJa": "有名な建築家がこのビルを設計しました。"
  },
  {
    "word": "property",
    "pos": "名詞",
    "meaning": "不動産、財産、所有物",
    "exEn": "This land is private property.",
    "exJa": "この土地は私有地です。"
  },
  {
    "word": "lease",
    "pos": "名詞/動詞",
    "meaning": "賃貸借契約、〜を賃貸する",
    "exEn": "We signed a two-year office lease.",
    "exJa": "2年間のオフィス賃貸契約を結びました。"
  },
  {
    "word": "tenant",
    "pos": "名詞",
    "meaning": "賃借人、入居者、テナント",
    "exEn": "New tenants moved in last week.",
    "exJa": "先週新しい入居者が引っ越してきました。"
  },
  {
    "word": "landlord",
    "pos": "名詞",
    "meaning": "家主、大家",
    "exEn": "Ask the landlord before painting the wall.",
    "exJa": "壁を塗る前に大家さんに確認してください。"
  },
  {
    "word": "utility",
    "pos": "名詞",
    "meaning": "公共料金、公共事業（水道・光熱）",
    "exEn": "Rent does not include utility bills.",
    "exJa": "家賃には光熱費は含まれていません。"
  },
  {
    "word": "inspect",
    "pos": "動詞",
    "meaning": "〜を検査する、点検する",
    "exEn": "An engineer will inspect the building.",
    "exJa": "技師がその建物を点検します。"
  },
  {
    "word": "investigate",
    "pos": "動詞",
    "meaning": "〜を調査する",
    "exEn": "We are investigating the cause of the error.",
    "exJa": "エラーの原因を調査しています。"
  },
  {
    "word": "analyze",
    "pos": "動詞",
    "meaning": "〜を分析する",
    "exEn": "We need to analyze the sales data.",
    "exJa": "売上データを分析する必要があります。"
  },
  {
    "word": "survey",
    "pos": "名詞/動詞",
    "meaning": "アンケート調査、〜を調査する",
    "exEn": "Please fill out this short survey.",
    "exJa": "この簡単なアンケートにご記入ください。"
  },
  {
    "word": "statistics",
    "pos": "名詞",
    "meaning": "統計、統計学",
    "exEn": "The statistics show a clear trend.",
    "exJa": "その統計は明確な傾向を示しています。"
  },
  {
    "word": "strategy",
    "pos": "名詞",
    "meaning": "戦略",
    "exEn": "We need a new business strategy.",
    "exJa": "新しいビジネス戦略が必要です。"
  },
  {
    "word": "objective",
    "pos": "名詞/形容詞",
    "meaning": "目標、目的、客観的な",
    "exEn": "Our main objective is to cut costs.",
    "exJa": "私たちの主な目標はコスト削減です。"
  },
  {
    "word": "achieve",
    "pos": "動詞",
    "meaning": "〜を達成する",
    "exEn": "The team achieved its sales goal.",
    "exJa": "チームは売上目標を達成しました。"
  },
  {
    "word": "accomplish",
    "pos": "動詞",
    "meaning": "〜を成し遂げる、達成する",
    "exEn": "We accomplished a lot this year.",
    "exJa": "今年は多くのことを成し遂げました。"
  },
  {
    "word": "compete",
    "pos": "動詞",
    "meaning": "競争する",
    "exEn": "Small shops compete with big chains.",
    "exJa": "小さな店は大型チェーン店と競争しています。"
  },
  {
    "word": "competitor",
    "pos": "名詞",
    "meaning": "競争相手、ライバル企業",
    "exEn": "Our prices are lower than our competitors'.",
    "exJa": "当社の価格は競合他社よりも安いです。"
  },
  {
    "word": "advantage",
    "pos": "名詞",
    "meaning": "利点、強み、有利",
    "exEn": "Location is our biggest advantage.",
    "exJa": "立地が私たちの最大の強みです。"
  },
  {
    "word": "opportunity",
    "pos": "名詞",
    "meaning": "機会、チャンス",
    "exEn": "This is a great opportunity to learn.",
    "exJa": "これは学ぶための絶好の機会です。"
  },
  {
    "word": "challenge",
    "pos": "名詞/動詞",
    "meaning": "課題、挑戦、〜に異議を唱える",
    "exEn": "Starting a business is a big challenge.",
    "exJa": "起業することは大きな挑戦です。"
  },
  {
    "word": "solution",
    "pos": "名詞",
    "meaning": "解決策",
    "exEn": "We found a simple solution to the issue.",
    "exJa": "その問題に対する簡単な解決策を見つけました。"
  },
  {
    "word": "resolve",
    "pos": "動詞",
    "meaning": "〜を解決する、決意する",
    "exEn": "Support quickly resolved my problem.",
    "exJa": "サポートがすぐに私の問題を解決してくれました。"
  },
  {
    "word": "issue",
    "pos": "名詞/動詞",
    "meaning": "問題、課題、〜を発行する",
    "exEn": "We are fixing a technical issue.",
    "exJa": "技術的な問題を修正中です。"
  },
  {
    "word": "concern",
    "pos": "名詞/動詞",
    "meaning": "懸念、心配、〜に関係する",
    "exEn": "Safety is our primary concern.",
    "exJa": "安全が私たちの第一の懸念事項です。"
  },
  {
    "word": "prevent",
    "pos": "動詞",
    "meaning": "〜を防ぐ、妨げる",
    "exEn": "Regular checks prevent accidents.",
    "exJa": "定期点検が事故を防ぎます。"
  },
  {
    "word": "protect",
    "pos": "動詞",
    "meaning": "〜を守る、保護する",
    "exEn": "Use a password to protect your data.",
    "exJa": "データを守るためにパスワードを使ってください。"
  },
  {
    "word": "ensure",
    "pos": "動詞",
    "meaning": "〜を確実にする、保証する",
    "exEn": "Please ensure that all doors are locked.",
    "exJa": "すべてのドアに鍵がかかっているか確認してください。"
  },
  {
    "word": "verify",
    "pos": "動詞",
    "meaning": "〜を検証する、確認する",
    "exEn": "Please verify your email address.",
    "exJa": "メールアドレスを確認（認証）してください。"
  },
  {
    "word": "accurate",
    "pos": "形容詞",
    "meaning": "正確な",
    "exEn": "Make sure the figures are accurate.",
    "exJa": "数値が正確であることを確認してください。"
  },
  {
    "word": "precise",
    "pos": "形容詞",
    "meaning": "正確な、精密な",
    "exEn": "Give me the precise measurements.",
    "exJa": "正確な寸法を教えてください。"
  },
  {
    "word": "significant",
    "pos": "形容詞",
    "meaning": "重要な、かなりの、大幅な",
    "exEn": "There was a significant drop in sales.",
    "exJa": "売上に大幅な減少がありました。"
  },
  {
    "word": "substantial",
    "pos": "形容詞",
    "meaning": "かなりの、相当な、実質的な",
    "exEn": "We made substantial progress today.",
    "exJa": "今日、私たちはかなりの前進を遂げました。"
  },
  {
    "word": "frequent",
    "pos": "形容詞",
    "meaning": "頻繁な",
    "exEn": "He is a frequent flyer on this airline.",
    "exJa": "彼はこの航空会社の頻繁な利用者です。"
  },
  {
    "word": "prompt",
    "pos": "形容詞/動詞",
    "meaning": "迅速な、即座の、〜を促す",
    "exEn": "Thank you for your prompt payment.",
    "exJa": "迅速なお支払いに感謝いたします。"
  },
  {
    "word": "previous",
    "pos": "形容詞",
    "meaning": "前の、以前の",
    "exEn": "I met him at the previous meeting.",
    "exJa": "前回の会議で彼に会いました。"
  },
  {
    "word": "subsequent",
    "pos": "形容詞",
    "meaning": "その後の、次の",
    "exEn": "Details will follow in a subsequent email.",
    "exJa": "詳細はその後のメールでお知らせします。"
  },
  {
    "word": "domestic",
    "pos": "形容詞",
    "meaning": "国内の、家庭の",
    "exEn": "Domestic flights leave from Terminal 1.",
    "exJa": "国内線は第1ターミナルから出発します。"
  },
  {
    "word": "international",
    "pos": "形容詞",
    "meaning": "国際的な",
    "exEn": "She works for an international bank.",
    "exJa": "彼女は国際銀行で働いています。"
  }
];
