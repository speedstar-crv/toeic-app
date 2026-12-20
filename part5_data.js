const part5Database = [
  {
    "id": "p5_01",
    "category": "品詞（副詞）",
    "sentence": "Please review the attached contract ------- before signing it.",
    "choices": [
      "care",
      "careful",
      "carefully",
      "carefulness"
    ],
    "answer": "carefully",
    "translation": "署名する前に、添付の契約書を注意深く確認してください。",
    "explanation": "動詞 review（確認する）を修飾するため、副詞 carefully が正解です。"
  },
  {
    "id": "p5_02",
    "category": "品詞（形容詞）",
    "sentence": "Ms. Sato gave a very ------- presentation at the annual conference.",
    "choices": [
      "impress",
      "impressed",
      "impressive",
      "impressively"
    ],
    "answer": "impressive",
    "translation": "佐藤氏は年次会議で非常に印象的なプレゼンを行いました。",
    "explanation": "名詞 presentation を修飾するため、形容詞 impressive が入ります。"
  },
  {
    "id": "p5_03",
    "category": "品詞（名詞）",
    "sentence": "All job ------- must submit their resumes by next Friday.",
    "choices": [
      "apply",
      "applicants",
      "applicable",
      "application"
    ],
    "answer": "applicants",
    "translation": "すべての求人応募者は来週の金曜日までに履歴書を提出しなければなりません。",
    "explanation": "後ろに their とあるため「応募者（人）」を表す複数名詞 applicants が正解です。"
  },
  {
    "id": "p5_04",
    "category": "代名詞（所有格）",
    "sentence": "Mr. Tanaka asked ------- assistant to reschedule tomorrow's meeting.",
    "choices": [
      "he",
      "him",
      "his",
      "himself"
    ],
    "answer": "his",
    "translation": "田中氏は自分のアシスタントに明日の会議の予定変更を頼みました。",
    "explanation": "直後に名詞 assistant があるため、所有格 his が入ります。"
  },
  {
    "id": "p5_05",
    "category": "代名詞（再帰代名詞）",
    "sentence": "The store manager ------- will inspect the new equipment tomorrow.",
    "choices": [
      "he",
      "him",
      "his",
      "himself"
    ],
    "answer": "himself",
    "translation": "店長自身が明日、新しい設備を点検します。",
    "explanation": "主語を強調する再帰代名詞 himself（〜自身）が正解です。"
  },
  {
    "id": "p5_06",
    "category": "前置詞と接続詞",
    "sentence": "------- the heavy rain, the outdoor concert started on time.",
    "choices": [
      "Although",
      "Despite",
      "Because",
      "Unless"
    ],
    "answer": "Despite",
    "translation": "激しい雨にもかかわらず、屋外コンサートは時間通りに始まりました。",
    "explanation": "後ろが名詞句なので前置詞 Despite（〜にもかかわらず）を選びます。"
  },
  {
    "id": "p5_07",
    "category": "前置詞と接続詞",
    "sentence": "------- you have any questions, please contact customer support.",
    "choices": [
      "During",
      "If",
      "Without",
      "Except"
    ],
    "answer": "If",
    "translation": "もしご質問があれば、カスタマーサポートまでご連絡ください。",
    "explanation": "後ろに「主語＋動詞」が続いているため、接続詞 If が正解です。"
  },
  {
    "id": "p5_08",
    "category": "動詞の時制",
    "sentence": "Our company ------- a new branch in Osaka last month.",
    "choices": [
      "opens",
      "opened",
      "will open",
      "has opened"
    ],
    "answer": "opened",
    "translation": "当社は先月、大阪に新しい支店をオープンしました。",
    "explanation": "last month（先月）という過去を表す語句があるため、過去形 opened を選びます。"
  },
  {
    "id": "p5_09",
    "category": "動詞の時制",
    "sentence": "The marketing team ------- the new ad campaign next week.",
    "choices": [
      "launched",
      "was launching",
      "will launch",
      "has launched"
    ],
    "answer": "will launch",
    "translation": "マーケティングチームは来週、新しい広告キャンペーンを開始します。",
    "explanation": "next week（来週）とあるため、未来を表す will launch が正解です。"
  },
  {
    "id": "p5_10",
    "category": "受動態",
    "sentence": "All invoices must ------- within 30 days of receipt.",
    "choices": [
      "pay",
      "paid",
      "be paid",
      "paying"
    ],
    "answer": "be paid",
    "translation": "すべての請求書は受領後30日以内に支払われなければなりません。",
    "explanation": "請求書は「支払われる」側で、助動詞 must の後ろなので be paid が正解です。"
  },
  {
    "id": "p5_11",
    "category": "品詞（副詞）",
    "sentence": "The renovations to the main lobby are ------- finished.",
    "choices": [
      "near",
      "nearly",
      "nearness",
      "neared"
    ],
    "answer": "nearly",
    "translation": "メインロビーの改装はほぼ完了しています。",
    "explanation": "過去分詞 finished を修飾する副詞 nearly（ほぼ）が正解です。"
  },
  {
    "id": "p5_12",
    "category": "品詞（名詞）",
    "sentence": "Customer ------- is the top priority for our hotel staff.",
    "choices": [
      "satisfy",
      "satisfied",
      "satisfactory",
      "satisfaction"
    ],
    "answer": "satisfaction",
    "translation": "顧客満足は当ホテルのスタッフにとって最優先事項です。",
    "explanation": "Customer satisfaction（顧客満足）という複合名詞を作るため名詞 satisfaction が入ります。"
  },
  {
    "id": "p5_13",
    "category": "前置詞（期限）",
    "sentence": "Please complete the online registration form ------- May 15.",
    "choices": [
      "by",
      "until",
      "since",
      "for"
    ],
    "answer": "by",
    "translation": "5月15日までにオンライン登録フォームの記入を完了してください。",
    "explanation": "完了の期限「〜までに」を表すときは前置詞 by を使います。"
  },
  {
    "id": "p5_14",
    "category": "比較級",
    "sentence": "The new software is much ------- than the previous version.",
    "choices": [
      "fast",
      "faster",
      "fastest",
      "fastly"
    ],
    "answer": "faster",
    "translation": "新しいソフトウェアは以前のバージョンよりもはるかに高速です。",
    "explanation": "後ろに than があるため比較級 faster を選びます。"
  },
  {
    "id": "p5_15",
    "category": "動名詞",
    "sentence": "Thank you for ------- our workshop on digital marketing.",
    "choices": [
      "attend",
      "attended",
      "attending",
      "attendance"
    ],
    "answer": "attending",
    "translation": "デジタルマーケティングに関するワークショップにご参加いただきありがとうございます。",
    "explanation": "前置詞 for の後ろで目的語をとるため、動名詞 attending が正解です。"
  },
  {
    "id": "p5_16",
    "category": "相関接続詞",
    "sentence": "The hotel provides ------- free breakfast and airport shuttle service.",
    "choices": [
      "either",
      "neither",
      "both",
      "not only"
    ],
    "answer": "both",
    "translation": "そのホテルは無料の朝食と空港シャトルサービスの両方を提供しています。",
    "explanation": "後ろに and があるため、both A and B の形を作る both が正解です。"
  },
  {
    "id": "p5_17",
    "category": "品詞（形容詞）",
    "sentence": "We are looking for a ------- candidate with five years of experience.",
    "choices": [
      "qualify",
      "qualified",
      "qualification",
      "qualifying"
    ],
    "answer": "qualified",
    "translation": "私たちは5年の経験を持つ資格のある候補者を探しています。",
    "explanation": "名詞 candidate を修飾する形容詞 qualified（資格のある）が入ります。"
  },
  {
    "id": "p5_18",
    "category": "不定詞（目的）",
    "sentence": "------- reduce electricity costs, please turn off lights when leaving.",
    "choices": [
      "In order to",
      "So that",
      "Because of",
      "In spite of"
    ],
    "answer": "In order to",
    "translation": "電気代を削減するために、退室時は照明を消してください。",
    "explanation": "後ろに動詞の原形 reduce が続いているため In order to が正解です。"
  },
  {
    "id": "p5_19",
    "category": "関係代名詞",
    "sentence": "Employees ------- wish to attend the seminar must register online.",
    "choices": [
      "who",
      "which",
      "whose",
      "whom"
    ],
    "answer": "who",
    "translation": "セミナーへの参加を希望する従業員はオンラインで登録しなければなりません。",
    "explanation": "先行詞が人（Employees）で後ろに動詞が続くため、主格の who が正解です。"
  },
  {
    "id": "p5_20",
    "category": "語彙（副詞）",
    "sentence": "The express train takes ------- 45 minutes to reach the airport.",
    "choices": [
      "approximately",
      "frequently",
      "recently",
      "temporarily"
    ],
    "answer": "approximately",
    "translation": "特急列車は空港に到着するまでにおよそ45分かかります。",
    "explanation": "数字の前で「およそ、約」を表す副詞 approximately が合います。"
  },
  {
    "id": "p5_21",
    "category": "品詞（副詞）",
    "sentence": "Our sales figures have grown ------- over the past two quarters.",
    "choices": [
      "steady",
      "steadily",
      "steadiness",
      "steadied"
    ],
    "answer": "steadily",
    "translation": "当社の売上高は過去2四半期にわたり着実に伸びています。",
    "explanation": "動詞 have grown を修飾する副詞 steadily（着実に）が正解です。"
  },
  {
    "id": "p5_22",
    "category": "品詞（形容詞）",
    "sentence": "The user manual provides ------- instructions for setting up the printer.",
    "choices": [
      "clear",
      "clearly",
      "clarity",
      "clearness"
    ],
    "answer": "clear",
    "translation": "取扱説明書にはプリンター設定のための分かりやすい指示が書かれています。",
    "explanation": "名詞 instructions を修飾する形容詞 clear が入ります。"
  },
  {
    "id": "p5_23",
    "category": "代名詞（所有代名詞）",
    "sentence": "Your office is on the third floor, and ------- is on the fourth.",
    "choices": [
      "I",
      "me",
      "my",
      "mine"
    ],
    "answer": "mine",
    "translation": "あなたのオフィスは3階で、私のは4階にあります。",
    "explanation": "「私のオフィス（my office）」を一語で受ける所有代名詞 mine が正解です。"
  },
  {
    "id": "p5_24",
    "category": "前置詞（期間）",
    "sentence": "The museum will remain closed ------- the entire month of August.",
    "choices": [
      "while",
      "during",
      "when",
      "since"
    ],
    "answer": "during",
    "translation": "その美術館は8月いっぱいの間、閉館となります。",
    "explanation": "後ろが名詞句（the entire month of August）なので前置詞 during を選びます。"
  },
  {
    "id": "p5_25",
    "category": "接続詞（理由）",
    "sentence": "------- the flight was delayed, Mr. Kim missed his connecting train.",
    "choices": [
      "Because",
      "Because of",
      "Due to",
      "Despite"
    ],
    "answer": "Because",
    "translation": "飛行機が遅れたため、キム氏は乗り継ぎの列車に乗り遅れました。",
    "explanation": "後ろに「主語＋動詞（the flight was delayed）」が続くため接続詞 Because が正解です。"
  },
  {
    "id": "p5_26",
    "category": "動詞の語法",
    "sentence": "We strongly recommend ------- your tickets at least two weeks in advance.",
    "choices": [
      "book",
      "to book",
      "booking",
      "booked"
    ],
    "answer": "booking",
    "translation": "少なくとも2週間前にチケットを予約することを強くお勧めします。",
    "explanation": "動詞 recommend は目的語に動名詞（-ing）をとるため booking が正解です。"
  },
  {
    "id": "p5_27",
    "category": "受動態・分詞",
    "sentence": "Please return the ------- form to the human resources department.",
    "choices": [
      "complete",
      "completed",
      "completing",
      "completely"
    ],
    "answer": "completed",
    "translation": "記入済みの用紙を人事部へ返送してください。",
    "explanation": "「記入された（完成した）」用紙という意味を表す過去分詞 completed が名詞 form を修飾します。"
  },
  {
    "id": "p5_28",
    "category": "品詞（名詞）",
    "sentence": "The ------- of the new community center is scheduled for next spring.",
    "choices": [
      "open",
      "opening",
      "openly",
      "opened"
    ],
    "answer": "opening",
    "translation": "新しいコミュニティセンターの開館は来春に予定されています。",
    "explanation": "定冠詞 The と前置詞 of の間には名詞が入るため opening（開館・開始）が正解です。"
  },
  {
    "id": "p5_29",
    "category": "関係代名詞",
    "sentence": "The laptop ------- I ordered online arrived yesterday morning.",
    "choices": [
      "who",
      "whose",
      "which",
      "where"
    ],
    "answer": "which",
    "translation": "私がオンラインで注文したノートパソコンは昨日の朝届きました。",
    "explanation": "先行詞が物（The laptop）なので関係代名詞 which が正解です。"
  },
  {
    "id": "p5_30",
    "category": "主語と動詞の一致",
    "sentence": "Every employee in this division ------- required to attend the safety workshop.",
    "choices": [
      "is",
      "are",
      "were",
      "have"
    ],
    "answer": "is",
    "translation": "この部門のすべての従業員は安全講習会への出席が義務付けられています。",
    "explanation": "Every ＋単数名詞が主語のときは単数扱いになるため、単数動詞 is が正解です。"
  },
  {
    "id": "p5_31",
    "category": "語彙（前置詞）",
    "sentence": "Refunds are available only ------- 14 days of the original purchase date.",
    "choices": [
      "within",
      "among",
      "between",
      "across"
    ],
    "answer": "within",
    "translation": "返金は元の購入日から14日以内に限り可能です。",
    "explanation": "期間「〜以内に」を表す前置詞 within が文脈に合います。"
  },
  {
    "id": "p5_32",
    "category": "品詞（副詞）",
    "sentence": "Tickets for the charity concert sold out ------- quickly.",
    "choices": [
      "extreme",
      "extremely",
      "extremity",
      "extremes"
    ],
    "answer": "extremely",
    "translation": "チャリティーコンサートのチケットは非常に早く売り切れました。",
    "explanation": "副詞 quickly を修飾する副詞 extremely（非常に）が正解です。"
  },
  {
    "id": "p5_33",
    "category": "不定詞（形容詞的用法）",
    "sentence": "Ms. Gomez has the ability ------- complex problems efficiently.",
    "choices": [
      "solve",
      "solves",
      "to solve",
      "solved"
    ],
    "answer": "to solve",
    "translation": "ゴメス氏には複雑な問題を効率的に解決する能力があります。",
    "explanation": "the ability to do（〜する能力）の形を作る不定詞 to solve が正解です。"
  },
  {
    "id": "p5_34",
    "category": "接続詞（条件）",
    "sentence": "You cannot enter the laboratory ------- you wear protective glasses.",
    "choices": [
      "unless",
      "if",
      "whether",
      "though"
    ],
    "answer": "unless",
    "translation": "保護メガネを着用しない限り、研究室に入ることはできません。",
    "explanation": "「〜しない限り（if ... not）」を表す接続詞 unless が文脈に合います。"
  },
  {
    "id": "p5_35",
    "category": "品詞（名詞）",
    "sentence": "We would appreciate your ------- in keeping the break room clean.",
    "choices": [
      "cooperate",
      "cooperative",
      "cooperatively",
      "cooperation"
    ],
    "answer": "cooperation",
    "translation": "休憩室を清潔に保つためのご協力に感謝いたします。",
    "explanation": "所有格 your の後ろには名詞が来るため cooperation（協力）が正解です。"
  },
  {
    "id": "p5_36",
    "category": "語彙（動詞）",
    "sentence": "The airline apologized for ------- the departure of Flight 204.",
    "choices": [
      "delaying",
      "attending",
      "purchasing",
      "maintaining"
    ],
    "answer": "delaying",
    "translation": "航空会社は204便の出発を遅らせたことについて謝罪しました。",
    "explanation": "apologize for 〜ing（〜したことを謝罪する）で文脈に合う delaying（遅らせること）を選びます。"
  },
  {
    "id": "p5_37",
    "category": "比較（最上級）",
    "sentence": "This is the ------- reliable delivery service we have ever used.",
    "choices": [
      "more",
      "most",
      "much",
      "many"
    ],
    "answer": "most",
    "translation": "これは私たちが今まで利用した中で最も信頼できる配送サービスです。",
    "explanation": "直前に定冠詞 the があり「今までで最も〜」を表す最上級を作る most が正解です。"
  },
  {
    "id": "p5_38",
    "category": "前置詞（原因）",
    "sentence": "The outdoor festival was canceled ------- severe weather conditions.",
    "choices": [
      "because",
      "although",
      "due to",
      "even if"
    ],
    "answer": "due to",
    "translation": "屋外フェスティバルは悪天候のため中止になりました。",
    "explanation": "後ろに名詞句（severe weather conditions）が続くため、「〜が原因で」を表す前置詞句 due to が正解です。"
  },
  {
    "id": "p5_39",
    "category": "代名詞（不定代名詞）",
    "sentence": "Some attendees preferred the morning session, while ------- liked the afternoon one.",
    "choices": [
      "other",
      "others",
      "another",
      "the other"
    ],
    "answer": "others",
    "translation": "午前のセッションを好む参加者もいれば、午後のセッションを好む人もいました。",
    "explanation": "Some 〜, while others ...（〜する人もいれば、他の人たちは…する）の対比表現です。"
  },
  {
    "id": "p5_40",
    "category": "品詞（形容詞）",
    "sentence": "All personal information will be kept strictly -------.",
    "choices": [
      "confide",
      "confident",
      "confidential",
      "confidentially"
    ],
    "answer": "confidential",
    "translation": "すべての個人情報は厳重に機密として保持されます。",
    "explanation": "keep O C（OをCの状態に保つ）の補語 C になるため、形容詞 confidential（機密の）が正解です。"
  },
  {
    "id": "p5_41",
    "category": "動詞の時制（現在完了）",
    "sentence": "Mr. Chen ------- as the head of the design team since 2021.",
    "choices": [
      "works",
      "worked",
      "has worked",
      "is working"
    ],
    "answer": "has worked",
    "translation": "チェン氏は2021年からデザインチームの責任者として働いています。",
    "explanation": "since 2021（2021年からずっと）があるため、現在完了形 has worked を選びます。"
  },
  {
    "id": "p5_42",
    "category": "語彙（形容詞）",
    "sentence": "Please let me know what time is most ------- for our phone call.",
    "choices": [
      "convenient",
      "urgent",
      "annual",
      "temporary"
    ],
    "answer": "convenient",
    "translation": "お電話するのに最も都合の良い時間を教えてください。",
    "explanation": "「都合の良い、便利な」を表す形容詞 convenient が文脈に合います。"
  },
  {
    "id": "p5_43",
    "category": "前置詞（手段・方法）",
    "sentence": "Customers can pay for their orders ------- credit card or cash.",
    "choices": [
      "by",
      "with",
      "on",
      "at"
    ],
    "answer": "by",
    "translation": "お客様はクレジットカードまたは現金でご注文のお支払いができます。",
    "explanation": "支払い手段を表すときは無冠詞の名詞を伴って by credit card とします。"
  },
  {
    "id": "p5_44",
    "category": "品詞（副詞）",
    "sentence": "The new accounting software is ------- easy for beginners to use.",
    "choices": [
      "surprise",
      "surprised",
      "surprising",
      "surprisingly"
    ],
    "answer": "surprisingly",
    "translation": "新しい会計ソフトは初心者にとっても驚くほど使いやすいです。",
    "explanation": "形容詞 easy を修飾する副詞 surprisingly（驚くほど）が正解です。"
  },
  {
    "id": "p5_45",
    "category": "語彙（名詞）",
    "sentence": "Please keep your ------- in case you need to exchange the item.",
    "choices": [
      "receipt",
      "salary",
      "branch",
      "audience"
    ],
    "answer": "receipt",
    "translation": "商品を交換する必要がある場合に備えて、レシートを保管しておいてください。",
    "explanation": "商品交換時に必要な「レシート、領収書」を表す receipt が正解です。"
  },
  {
    "id": "p5_46",
    "category": "品詞（名詞）",
    "sentence": "The company announced the ------- of its new smartphone model yesterday.",
    "choices": [
      "release",
      "released",
      "releasing",
      "releases"
    ],
    "answer": "release",
    "translation": "その会社は昨日、新しいスマートフォンモデルの発売を発表しました。",
    "explanation": "定冠詞 the と前置詞 of の間には名詞が入るため release（発売・公開）が正解です。"
  },
  {
    "id": "p5_47",
    "category": "品詞（副詞）",
    "sentence": "We ------- apologize for any inconvenience caused by the system outage.",
    "choices": [
      "sincere",
      "sincerely",
      "sincerity",
      "sincerest"
    ],
    "answer": "sincerely",
    "translation": "システム障害によりご不便をおかけしましたことを心よりお詫び申し上げます。",
    "explanation": "動詞 apologize（謝罪する）を修飾する副詞 sincerely（心から）が正解です。"
  },
  {
    "id": "p5_48",
    "category": "品詞（形容詞）",
    "sentence": "Parking in front of the main entrance is strictly -------.",
    "choices": [
      "prohibit",
      "prohibits",
      "prohibited",
      "prohibition"
    ],
    "answer": "prohibited",
    "translation": "正面玄関前の駐車は厳しく禁止されています。",
    "explanation": "be動詞 is の後ろで「禁止されている」という状態を表す形容詞的用法の過去分詞 prohibited が正解です。"
  },
  {
    "id": "p5_49",
    "category": "前置詞（場所・位置）",
    "sentence": "The new coffee shop is located right ------- the train station.",
    "choices": [
      "across from",
      "between",
      "among",
      "during"
    ],
    "answer": "across from",
    "translation": "新しいコーヒーショップは駅のちょうど向かい側にあります。",
    "explanation": "「〜の向かい側に」を表す前置詞句 across from が文脈に合います。"
  },
  {
    "id": "p5_50",
    "category": "接続詞（時）",
    "sentence": "Please turn off your mobile phones ------- the performance begins.",
    "choices": [
      "before",
      "during",
      "until",
      "without"
    ],
    "answer": "before",
    "translation": "公演が始まる前に携帯電話の電源をお切りください。",
    "explanation": "後ろに「主語＋動詞（the performance begins）」が続くため接続詞 before が正解です。"
  },
  {
    "id": "p5_51",
    "category": "動詞の形（使役動詞）",
    "sentence": "The manager had the team ------- the sales report before noon.",
    "choices": [
      "finish",
      "finished",
      "finishing",
      "to finish"
    ],
    "answer": "finish",
    "translation": "部長は正午前にチームに売上報告書を仕上げさせました。",
    "explanation": "使役動詞 have ＋ 人 ＋ 動詞の原形（〜に…させる）の形をとるため finish が正解です。"
  },
  {
    "id": "p5_52",
    "category": "代名詞（目的格）",
    "sentence": "If you see Ms. Park, please give ------- this revised schedule.",
    "choices": [
      "she",
      "her",
      "hers",
      "herself"
    ],
    "answer": "her",
    "translation": "パーク氏に会ったら、この修正された予定表を彼女に渡してください。",
    "explanation": "動詞 give の目的語（〜に）になるため、目的格 her が正解です。"
  },
  {
    "id": "p5_53",
    "category": "語彙（動詞）",
    "sentence": "All visitors must ------- at the reception desk upon arrival.",
    "choices": [
      "register",
      "manufacture",
      "postpone",
      "renovate"
    ],
    "answer": "register",
    "translation": "すべての訪問者は到着時に受付で登録しなければなりません。",
    "explanation": "受付で「登録する、記帳する」を表す動詞 register が文脈に合います。"
  },
  {
    "id": "p5_54",
    "category": "品詞（形容詞）",
    "sentence": "The seminar was so ------- that many attendees took detailed notes.",
    "choices": [
      "inform",
      "informed",
      "informative",
      "informatively"
    ],
    "answer": "informative",
    "translation": "そのセミナーは非常に有益だったため、多くの参加者が詳細なメモを取りました。",
    "explanation": "主語 The seminar の性質を説明する補語になるため、形容詞 informative（有益な）が正解です。"
  },
  {
    "id": "p5_55",
    "category": "関係代名詞（所有格）",
    "sentence": "We are looking for a designer ------- portfolio includes mobile apps.",
    "choices": [
      "who",
      "whom",
      "whose",
      "which"
    ],
    "answer": "whose",
    "translation": "私たちはポートフォリオにモバイルアプリが含まれているデザイナーを探しています。",
    "explanation": "「そのデザイナーのポートフォリオ（designer's portfolio）」という所有関係を表す whose が正解です。"
  },
  {
    "id": "p5_56",
    "category": "前置詞（期間・起点）",
    "sentence": "Ms. Ito has been working at this advertising agency ------- 2019.",
    "choices": [
      "for",
      "since",
      "from",
      "during"
    ],
    "answer": "since",
    "translation": "伊藤氏は2019年からこの広告代理店で働いています。",
    "explanation": "現在完了進行形とともに「（過去の時点）からずっと」を表す前置詞 since が正解です。"
  },
  {
    "id": "p5_57",
    "category": "動名詞・不定詞",
    "sentence": "We decided ------- the product launch until next month.",
    "choices": [
      "postpone",
      "postponing",
      "to postpone",
      "postponed"
    ],
    "answer": "to postpone",
    "translation": "私たちは新製品の発売を来月まで延期することに決めました。",
    "explanation": "動詞 decide は目的語に to不定詞（decide to do）をとるため to postpone が正解です。"
  },
  {
    "id": "p5_58",
    "category": "語彙（名詞）",
    "sentence": "Please attach a copy of your ------- when applying for this job.",
    "choices": [
      "resume",
      "beverage",
      "luggage",
      "furniture"
    ],
    "answer": "resume",
    "translation": "この仕事に応募する際は、履歴書のコピーを添付してください。",
    "explanation": "求人応募時に添付する「履歴書」を表す resume が正解です。"
  },
  {
    "id": "p5_59",
    "category": "品詞（副詞）",
    "sentence": "The automated system ------- sends a confirmation email after payment.",
    "choices": [
      "automatic",
      "automatically",
      "automation",
      "automate"
    ],
    "answer": "automatically",
    "translation": "その自動システムは支払い後に自動的に確認メールを送信します。",
    "explanation": "動詞 sends を修飾する副詞 automatically（自動的に）が正解です。"
  },
  {
    "id": "p5_60",
    "category": "接続詞（譲歩）",
    "sentence": "------- the price is slightly high, this laptop offers great battery life.",
    "choices": [
      "Although",
      "Despite",
      "Because of",
      "Therefore"
    ],
    "answer": "Although",
    "translation": "価格はやや高いものの、このノートパソコンはバッテリー持ちが非常に良いです。",
    "explanation": "後ろに「主語＋動詞（the price is slightly high）」が続き、逆接を表す接続詞 Although が正解です。"
  },
  {
    "id": "p5_61",
    "category": "受動態",
    "sentence": "The annual budget report ------- by the finance director last week.",
    "choices": [
      "approved",
      "was approved",
      "has approved",
      "approving"
    ],
    "answer": "was approved",
    "translation": "年次予算報告書は先週、財務部長によって承認されました。",
    "explanation": "主語が報告書（承認される側）で last week があるため、過去の受動態 was approved が正解です。"
  },
  {
    "id": "p5_62",
    "category": "語彙（形容詞）",
    "sentence": "Complimentary refreshments will be served during the ------- break.",
    "choices": [
      "brief",
      "annual",
      "domestic",
      "vacant"
    ],
    "answer": "brief",
    "translation": "短い休憩時間の間に無料の軽食が提供されます。",
    "explanation": "「短い、手短な」を表す形容詞 brief が break（休憩）とよく合います。"
  },
  {
    "id": "p5_63",
    "category": "数量表現",
    "sentence": "There are ------- parking spaces available behind the office building.",
    "choices": [
      "several",
      "much",
      "every",
      "each"
    ],
    "answer": "several",
    "translation": "オフィスビルの裏にいくつかの駐車スペースが空いています。",
    "explanation": "後ろに可算名詞の複数形 spaces があるため、複数に使える several（いくつかの）が正解です。"
  },
  {
    "id": "p5_64",
    "category": "品詞（名詞）",
    "sentence": "Regular ------- of factory machinery helps prevent costly breakdowns.",
    "choices": [
      "maintain",
      "maintains",
      "maintained",
      "maintenance"
    ],
    "answer": "maintenance",
    "translation": "工場機械の定期的な保守点検は、高額な故障を防ぐのに役立ちます。",
    "explanation": "形容詞 Regular の後ろで主語になる名詞 maintenance（保守・整備）が正解です。"
  },
  {
    "id": "p5_65",
    "category": "前置詞（対象・目的）",
    "sentence": "Thank you for your interest ------- our summer internship program.",
    "choices": [
      "in",
      "on",
      "at",
      "to"
    ],
    "answer": "in",
    "translation": "当社の夏季インターンシッププログラムにご関心をお寄せいただきありがとうございます。",
    "explanation": "interest in 〜（〜への関心）という決まった前置詞の組み合わせです。"
  },
  {
    "id": "p5_66",
    "category": "動詞の形（助動詞の後ろ）",
    "sentence": "Passengers should ------- at the boarding gate 30 minutes prior to departure.",
    "choices": [
      "arrive",
      "arrives",
      "arrived",
      "arriving"
    ],
    "answer": "arrive",
    "translation": "乗客は出発の30分前に搭乗口に到着すべきです。",
    "explanation": "助動詞 should の後ろには動詞の原形が来るため arrive が正解です。"
  },
  {
    "id": "p5_67",
    "category": "語彙（副詞）",
    "sentence": "The warehouse is ------- located near two major highways.",
    "choices": [
      "conveniently",
      "urgently",
      "recently",
      "hardly"
    ],
    "answer": "conveniently",
    "translation": "その倉庫は2つの主要高速道路の近くに便利に位置しています。",
    "explanation": "「便利に、都合よく」を表す副詞 conveniently が located（位置している）とよく合います。"
  },
  {
    "id": "p5_68",
    "category": "相関接続詞",
    "sentence": "You can choose ------- the blue cover or the black cover at no extra cost.",
    "choices": [
      "both",
      "either",
      "neither",
      "not only"
    ],
    "answer": "either",
    "translation": "追加料金なしで青のカバーか黒のカバーのどちらかを選べます。",
    "explanation": "後ろに or があるため、either A or B（AかBのどちらか）を作る either が正解です。"
  },
  {
    "id": "p5_69",
    "category": "品詞（形容詞）",
    "sentence": "The customer service team was very ------- when I called about my order.",
    "choices": [
      "help",
      "helped",
      "helpful",
      "helpfully"
    ],
    "answer": "helpful",
    "translation": "注文について電話したとき、カスタマーサービスチームはとても親切でした。",
    "explanation": "be動詞 was の後ろで主語の様子を表す形容詞 helpful（親切な、役に立つ）が正解です。"
  },
  {
    "id": "p5_70",
    "category": "語彙（動詞）",
    "sentence": "Please ------- the enclosed form and return it in the envelope provided.",
    "choices": [
      "complete",
      "comply",
      "compete",
      "complain"
    ],
    "answer": "complete",
    "translation": "同封の用紙に記入し、同封の封筒に入れて返送してください。",
    "explanation": "「（書類などに）記入する、完成させる」という意味の動詞 complete が正解です。"
  },
  {
    "id": "p5_71",
    "category": "前置詞（例外）",
    "sentence": "The library is open every day ------- Mondays and national holidays.",
    "choices": [
      "except",
      "besides",
      "without",
      "among"
    ],
    "answer": "except",
    "translation": "図書館は月曜日と祝日を除いて毎日開館しています。",
    "explanation": "「〜を除いて」を表す前置詞 except が文脈に合います。"
  },
  {
    "id": "p5_72",
    "category": "品詞（副詞）",
    "sentence": "Sales of our winter coats increased ------- after the television commercial aired.",
    "choices": [
      "dramatic",
      "dramatically",
      "drama",
      "dramatize"
    ],
    "answer": "dramatically",
    "translation": "テレビCMの放送後、冬物コートの売上が劇的に増加しました。",
    "explanation": "動詞 increased を修飾する副詞 dramatically（劇的に、大幅に）が正解です。"
  },
  {
    "id": "p5_73",
    "category": "動名詞（目的語）",
    "sentence": "Mr. Takahashi finished ------- the presentation slides an hour ago.",
    "choices": [
      "prepare",
      "prepared",
      "preparing",
      "to prepare"
    ],
    "answer": "preparing",
    "translation": "高橋氏は1時間前にプレゼンのスライドを準備し終えました。",
    "explanation": "動詞 finish は目的語に動名詞（-ing）のみをとるため preparing が正解です。"
  },
  {
    "id": "p5_74",
    "category": "代名詞（再帰代名詞）",
    "sentence": "Guests can help ------- to coffee and tea in the hotel lobby.",
    "choices": [
      "they",
      "them",
      "their",
      "themselves"
    ],
    "answer": "themselves",
    "translation": "宿泊客はホテルのロビーでコーヒーや紅茶を自由に飲むことができます。",
    "explanation": "help oneself to 〜（〜を自由に取る・飲食する）の熟語で、主語が Guests なので themselves が正解です。"
  },
  {
    "id": "p5_75",
    "category": "語彙（名詞）",
    "sentence": "The total ------- for the repair work will be around 500 dollars.",
    "choices": [
      "expense",
      "audience",
      "itinerary",
      "brochure"
    ],
    "answer": "expense",
    "translation": "修理作業の総費用は約500ドルになります。",
    "explanation": "「費用、経費」を表す名詞 expense が文脈に合います。"
  },
  {
    "id": "p5_76",
    "category": "比較（比較級）",
    "sentence": "The new office is much ------- spacious than our previous location.",
    "choices": [
      "more",
      "most",
      "very",
      "too"
    ],
    "answer": "more",
    "translation": "新しいオフィスは以前の場所よりもはるかに広々としています。",
    "explanation": "長い形容詞 spacious の比較級を作るため、前に more を置きます。"
  },
  {
    "id": "p5_77",
    "category": "品詞（名詞）",
    "sentence": "We need to obtain management ------- before hiring additional staff.",
    "choices": [
      "approve",
      "approved",
      "approving",
      "approval"
    ],
    "answer": "approval",
    "translation": "追加のスタッフを雇う前に、経営陣の承認を得る必要があります。",
    "explanation": "動詞 obtain（得る）の目的語になる名詞 approval（承認）が正解です。"
  },
  {
    "id": "p5_78",
    "category": "接続詞（条件）",
    "sentence": "Please let us know ------- you will be able to attend the dinner reception.",
    "choices": [
      "whether",
      "unless",
      "despite",
      "during"
    ],
    "answer": "whether",
    "translation": "夕食会に出席できるかどうかをお知らせください。",
    "explanation": "「〜かどうか」を表す接続詞 whether が文脈に合います。"
  },
  {
    "id": "p5_79",
    "category": "動詞の時制（未来完了・未来）",
    "sentence": "By the time you arrive at the station, the train -------.",
    "choices": [
      "leaves",
      "left",
      "will have left",
      "is leaving"
    ],
    "answer": "will have left",
    "translation": "あなたが駅に到着する頃には、列車は出発してしまっているでしょう。",
    "explanation": "By the time ＋現在形（〜する頃には）とともに、未来の完了を表す will have left が使われます。"
  },
  {
    "id": "p5_80",
    "category": "語彙（動詞）",
    "sentence": "The hotel will ------- a shuttle bus to take guests to the airport.",
    "choices": [
      "provide",
      "comply",
      "expire",
      "resign"
    ],
    "answer": "provide",
    "translation": "ホテルは宿泊客を空港へ送るためのシャトルバスを提供します。",
    "explanation": "「〜を提供する、用意する」を表す動詞 provide が正解です。"
  },
  {
    "id": "p5_81",
    "category": "品詞（形容詞）",
    "sentence": "It is ------- that all employees wear their ID badges inside the building.",
    "choices": [
      "require",
      "required",
      "requirement",
      "requiring"
    ],
    "answer": "required",
    "translation": "すべての従業員は建物内でIDバッジを着用することが義務付けられています。",
    "explanation": "It is required that ...（〜することが義務付けられている・必要とされている）の構文です。"
  },
  {
    "id": "p5_82",
    "category": "前置詞（方向・対象）",
    "sentence": "Please send all inquiries ------- our customer service department.",
    "choices": [
      "to",
      "at",
      "with",
      "by"
    ],
    "answer": "to",
    "translation": "すべてのお問い合わせはカスタマーサービス部門宛てにお送りください。",
    "explanation": "send A to B（AをBに送る）の形を作る前置詞 to が正解です。"
  },
  {
    "id": "p5_83",
    "category": "品詞（副詞）",
    "sentence": "The technician ------- inspected every computer in the training room.",
    "choices": [
      "thorough",
      "thoroughly",
      "thoroughness",
      "through"
    ],
    "answer": "thoroughly",
    "translation": "技術者は研修室にあるすべてのコンピューターを徹底的に点検しました。",
    "explanation": "動詞 inspected を修飾する副詞 thoroughly（徹底的に）が正解です。"
  },
  {
    "id": "p5_84",
    "category": "語彙（形容詞）",
    "sentence": "The conference room is currently -------, so we can use it for our meeting.",
    "choices": [
      "available",
      "defective",
      "reluctant",
      "expired"
    ],
    "answer": "available",
    "translation": "会議室は現在空いているので、打ち合わせに使うことができます。",
    "explanation": "部屋や席などが「空いている、利用できる」を表す形容詞 available が正解です。"
  },
  {
    "id": "p5_85",
    "category": "関係副詞",
    "sentence": "This is the restaurant ------- we held our company welcome party.",
    "choices": [
      "which",
      "where",
      "who",
      "whose"
    ],
    "answer": "where",
    "translation": "ここが私たちが会社の歓迎会を開いたレストランです。",
    "explanation": "先行詞が場所（the restaurant）で後ろに完全な文が続くため、関係副詞 where が正解です。"
  },
  {
    "id": "p5_86",
    "category": "動詞の語法",
    "sentence": "The bad weather prevented the ferry from ------- on schedule.",
    "choices": [
      "depart",
      "departed",
      "departing",
      "to depart"
    ],
    "answer": "departing",
    "translation": "悪天候のため、フェリーは予定通りに出発できませんでした。",
    "explanation": "prevent A from 〜ing（Aが〜するのを妨げる）の形で、前置詞 from の後ろなので departing が正解です。"
  },
  {
    "id": "p5_87",
    "category": "品詞（名詞）",
    "sentence": "We received many positive ------- from customers about the new menu.",
    "choices": [
      "comment",
      "comments",
      "commented",
      "commenting"
    ],
    "answer": "comments",
    "translation": "新しいメニューについてお客様から多くの好意的なコメントをいただきました。",
    "explanation": "many positive の後ろに来る可算名詞の複数形 comments が正解です。"
  },
  {
    "id": "p5_88",
    "category": "前置詞（手段）",
    "sentence": "You can reserve a table online or ------- telephone.",
    "choices": [
      "by",
      "in",
      "on",
      "with"
    ],
    "answer": "by",
    "translation": "オンラインまたは電話でテーブルを予約できます。",
    "explanation": "通信手段を表すときは無冠詞で by telephone / by email のように前置詞 by を使います。"
  },
  {
    "id": "p5_89",
    "category": "語彙（副詞）",
    "sentence": "Ms. Vance was ------- promoted to vice president of marketing.",
    "choices": [
      "recently",
      "nearly",
      "hardly",
      "seldom"
    ],
    "answer": "recently",
    "translation": "ヴァンス氏は最近、マーケティング担当副社長に昇進しました。",
    "explanation": "過去形とともに「最近」を表す副詞 recently が文脈に合います。"
  },
  {
    "id": "p5_90",
    "category": "分詞（現在分詞・過去分詞）",
    "sentence": "Anyone ------- in joining the company book club should email Mr. Reed.",
    "choices": [
      "interest",
      "interesting",
      "interested",
      "interests"
    ],
    "answer": "interested",
    "translation": "社内の読書クラブへの参加に興味がある人は誰でもリード氏にメールしてください。",
    "explanation": "be interested in 〜（〜に興味がある）の過去分詞 interested が後ろから Anyone を修飾しています。"
  },
  {
    "id": "p5_91",
    "category": "接続詞（時間・〜するやいなや）",
    "sentence": "Please call me ------- you receive the signed contract.",
    "choices": [
      "as soon as",
      "as well as",
      "in spite of",
      "according to"
    ],
    "answer": "as soon as",
    "translation": "署名済みの契約書を受け取ったらすぐに電話をください。",
    "explanation": "「〜するとすぐに」を表す接続詞句 as soon as が文脈に合います。"
  },
  {
    "id": "p5_92",
    "category": "品詞（形容詞）",
    "sentence": "The instructions on the website are very ------- to follow.",
    "choices": [
      "ease",
      "easy",
      "easily",
      "easiness"
    ],
    "answer": "easy",
    "translation": "ウェブサイト上の説明はとても従いやすい（分かりやすい）です。",
    "explanation": "be動詞 are の補語になるため、形容詞 easy が正解です。"
  },
  {
    "id": "p5_93",
    "category": "語彙（名詞）",
    "sentence": "All employees must follow the company's safety ------- at all times.",
    "choices": [
      "procedures",
      "beverages",
      "invoices",
      "discounts"
    ],
    "answer": "procedures",
    "translation": "すべての従業員は常に会社の安全手順に従わなければなりません。",
    "explanation": "「手順、手続き」を表す名詞 procedures が文脈に合います。"
  },
  {
    "id": "p5_94",
    "category": "代名詞（不定代名詞）",
    "sentence": "One of the printers is broken, so please use ------- one down the hall.",
    "choices": [
      "other",
      "the other",
      "others",
      "another"
    ],
    "answer": "the other",
    "translation": "プリンターの1台が故障しているので、廊下の先にあるもう1台を使ってください。",
    "explanation": "2つのうち「1つは〜、もう1つは…」を表すときは One 〜, the other ... を使います。"
  },
  {
    "id": "p5_95",
    "category": "品詞（副詞）",
    "sentence": "Our team worked ------- to meet the tight project deadline.",
    "choices": [
      "hard",
      "hardly",
      "hardness",
      "harden"
    ],
    "answer": "hard",
    "translation": "私たちのチームは厳しいプロジェクトの締め切りに間に合わせるため一生懸命働きました。",
    "explanation": "「一生懸命に」を表す副詞は hard です（hardly は「ほとんど〜ない」という別の意味になります）。"
  },
  {
    "id": "p5_96",
    "category": "受動態",
    "sentence": "Complimentary breakfast ------- in the dining room from 7:00 to 9:30 AM.",
    "choices": [
      "serves",
      "is served",
      "serving",
      "has served"
    ],
    "answer": "is served",
    "translation": "無料の朝食は午前7時から9時半までダイニングルームで提供されます。",
    "explanation": "主語が朝食（提供される側）なので、受動態 is served が正解です。"
  },
  {
    "id": "p5_97",
    "category": "語彙（動詞）",
    "sentence": "We need to ------- our monthly office supply expenses by 15 percent.",
    "choices": [
      "reduce",
      "attend",
      "relocate",
      "subscribe"
    ],
    "answer": "reduce",
    "translation": "毎月の事務用品費を15パーセント削減する必要があります。",
    "explanation": "費用や数量を「減らす、削減する」を表す動詞 reduce が文脈に合います。"
  },
  {
    "id": "p5_98",
    "category": "前置詞（期間・〜の間ずっと）",
    "sentence": "Mr. Miller will be on a business trip in Europe ------- the next two weeks.",
    "choices": [
      "for",
      "since",
      "by",
      "until"
    ],
    "answer": "for",
    "translation": "ミラー氏は今後2週間の間、ヨーロッパに出張します。",
    "explanation": "後ろに「時間の長さ（the next two weeks）」が続くため、期間を表す前置詞 for が正解です。"
  },
  {
    "id": "p5_99",
    "category": "品詞（名詞）",
    "sentence": "The ------- of the new subway line will reduce commuting times significantly.",
    "choices": [
      "complete",
      "completed",
      "completely",
      "completion"
    ],
    "answer": "completion",
    "translation": "新しい地下鉄路線の完成により、通勤時間が大幅に短縮されます。",
    "explanation": "定冠詞 The と前置詞 of の間には名詞が入るため completion（完成・完了）が正解です。"
  },
  {
    "id": "p5_100",
    "category": "語彙（形容詞）",
    "sentence": "Please make sure all figures in the financial report are ------- before printing.",
    "choices": [
      "accurate",
      "urgent",
      "temporary",
      "vacant"
    ],
    "answer": "accurate",
    "translation": "印刷する前に、財務報告書のすべての数値が正確であることを確認してください。",
    "explanation": "数値や情報が「正確な」を表す形容詞 accurate が文脈に合います。"
  }
];
