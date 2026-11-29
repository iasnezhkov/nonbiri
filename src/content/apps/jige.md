---
name: Jige
kanji: 及格
tagline: A trainer for Taiwan’s written driving exam
summary: >-
  A free offline trainer for Taiwan’s 2026 written driving exams — car (普通小型車)
  and motorcycle (輕型／普通重型機車). All 2,154 official Highway Bureau questions and
  136 hazard-perception video questions ship inside the app, with plain-language
  explanations in ten languages and 1,300 verbatim ROC statute citations.
brand: jige
platforms: [iOS, iPadOS]
status: testing
order: 3
disclaimer: >-
  Jige is an independent, unofficial study aid. It is not affiliated with,
  endorsed by, or connected to the Highway Bureau, Ministry of Transportation
  and Communications (交通部公路局), any Motor Vehicles Office (監理所), or any
  driving school. Official questions and hazard videos are sourced from the
  Highway Bureau under Taiwan Open Government Data with attribution. Passing a
  mock exam in this app does not guarantee passing the official test — always
  confirm current requirements with your local Motor Vehicles Office.
features:
  - title: Built for Taiwan’s 2026 all-multiple-choice exam
    body: >-
      Taiwan’s 2026 written test drops true/false altogether: 50 three-choice
      questions at two points each, 30 minutes, 85 out of 100 to pass, with
      hazard-perception videos baked into the score. Jige runs both tracks —
      Ordinary Small Vehicle (1,100 questions) and Light / Ordinary Heavy
      Motorcycle (1,054 questions) — with separate progress and readiness.
  - title: 136 hazard-perception videos, bundled offline
    body: >-
      All 119 official Highway Bureau hazard clips covering every car and
      motorcycle video question ship inside the app binary, alongside 120
      motorcycle scenario illustrations. Watch and replay clips on the train or
      outside the testing office with zero network calls.
  - title: Explanations for every question, 1,300 quoting the law verbatim
    body: >-
      Answer any question and a plain-language explanation opens underneath. For
      1,300 items it quotes the governing ROC statute or official Driver’s
      Handbook article word for word — tap the Traditional Chinese original to
      copy it. Where 2026 statutory amendments overtook older bank wording, a law
      update note flags the difference without altering the official exam key.
  - title: Exam language and explanation language, decoupled
    body: >-
      The interface and all 2,154 explanations ship in ten languages: Traditional
      Chinese, English, Vietnamese, Indonesian, Filipino, Thai, Khmer, Burmese,
      Japanese and Russian. Official Highway Bureau question text can be set
      independently across five official test languages — read the exam paper in
      the language you will sit, and read the law in your own.
  - title: Mock exams with real quotas and a Live Activity clock
    body: >-
      Car mocks draw 50 questions including five hazard videos; motorcycle mocks
      draw ten hazard videos and five scenario pictures. Jump freely across the
      50-cell map, follow the countdown on the Lock Screen or Dynamic Island on
      iOS 16.2+, and inspect every miss with its cited article on submit.
  - title: Study that remembers what trips you up
    body: >-
      Practice in batches of 5, 10, 25 or 50, unseen material first. Every miss
      stays in the review queue until answered right twice in a row; any item
      can also be saved by hand. Progress tracks all four official THB core
      sections and moves between devices as a single JSON file.
  - title: Free, offline, no account
    body: >-
      No server, no analytics, no ads, no in-app purchases and no tracking — the
      App Privacy label reads Data Not Collected. Everything is unlocked from the
      first launch.
statement: >-
  Taiwan’s official exam bank is public. Turning 2,154 questions, 119 hazard
  videos and three traffic statutes into something honest in ten languages is
  the real work.
# Item TW-M-0001 from the shipped 2026 THB motorcycle bank, paired with its
# verbatim Road Traffic Safety Rules Art. 88 citation and app explanations.
sample:
  claim: >-
    The height of items carried on a motorcycle must not exceed the driver’s
  choices:
    - head
    - shoulder
    - waist.
  mark: '②'
  verdict: Option 2 — shoulder
  note: >-
    According to Article 88 of the Road Traffic Safety Rules, the height of cargo
    carried on a motorcycle must not exceed the rider’s shoulders so as not to
    block visibility or affect balance stability; therefore, choose “the
    shoulders”.
  ruleEn: >-
    For carrying cargo, small light motorcycles must not exceed 20 kg; ordinary
    light motorcycles must not exceed 50 kg; heavy motorcycles must not exceed
    80 kg; height must not exceed the rider’s shoulders; width must not exceed
    10 cm beyond the outer edge of the handlebars; length starting from the rear
    of the seat must not extend forward, and any portion extending beyond the
    rear of the vehicle must not exceed 0.5 m from the rear axle
  ruleJa: >-
    積載する場合、小型軽型は20 kgを超えてはならず、普通軽型は50 kgを超えてはならず、重型は80 kgを超えてはならず、高さは運転者の肩を超えてはならず、幅はハンドルバー外縁から10 cmを超えてはならず、長さは座席後部から前方へはみ出してはならず、車尾からはみ出す部分は後輪車軸から0.5 mを超えてはならない。
  reference: 道路交通安全規則 第88條
  edition: Amended 6 November 2026 · MOJ Laws Database
facts:
  - group: 題庫 · bank
    label: Official questions
    value: '2,154'
  - group: 題庫 · bank
    label: Car / Motorcycle
    value: 1,100 / 1,054
  - group: 題庫 · bank
    label: Hazard video items
    value: '136'
  - group: 法條 · citations
    label: Verbatim law quotes
    value: '1,300'
  - group: 法條 · citations
    label: Bundled video clips
    value: '119'
  - group: 法條 · citations
    label: Official sections
    value: '4'
  - group: 語言 · languages
    label: UI & explanations
    value: '10'
  - group: 語言 · languages
    label: Official exam text
    value: '5'
  - group: 語言 · languages
    label: Data collected
    value: None
hero: 0
shots:
  - src: ./shots/jige/01-home.webp
    srcDark: ./shots/jige/01-home-dark.webp
    alt: The Jige home screen showing the Car and Motorcycle track switcher, exam readiness read-out, mastery ring over 1,100 car questions and bottom tab bar
    caption: Car and motorcycle tracks, separate readiness
    device: iphone
    framed: true
  - src: ./shots/jige/02-question.webp
    srcDark: ./shots/jige/02-question-dark.webp
    alt: An official 2026 three-choice road-sign question in Jige before answering
    caption: Official 2026 three-choice format
    device: iphone
    framed: true
  - src: ./shots/jige/03-answered.webp
    srcDark: ./shots/jige/03-answered-dark.webp
    alt: The same sign question after answering, showing the correct verdict, explanation, verbatim ROC statute quotation and Traditional Chinese original toggle
    caption: Explanation with verbatim law citation
    device: iphone
    framed: true
  - src: ./shots/jige/04-video.webp
    srcDark: ./shots/jige/04-video-dark.webp
    alt: A hazard perception video question playing a bundled offline road scene above three multiple-choice actions
    caption: Hazard-perception videos, bundled offline
    device: iphone
    framed: true
  - src: ./shots/jige/05-results-map.webp
    srcDark: ./shots/jige/05-results-map-dark.webp
    alt: A finished Car mock exam scored 92 out of 100 (PASS 及格) with all fifty questions laid out as a grid
    caption: Timed 100-point mock exam on one screen
    device: iphone
    framed: true
notes:
  - term: 交通部公路局 (THB)
    body: >-
      Taiwan’s Highway Bureau under the Ministry of Transportation and
      Communications — the agency that publishes the official written test banks,
      illustrations and hazard-perception video clips under Open Government Data.
  - term: Dual-language exam mode
    body: >-
      Foreign candidates in Taiwan sit the computer test in one of the bureau’s
      official languages while often preferring explanations in another. Decoupling
      interface language from exam language keeps both honest.
  - term: Pinned statutes & errata
    body: >-
      All 1,300 legal citations are machine-verified as verbatim substrings of
      pinned ROC statutes and the official Driver’s Handbook. Official PDF
      discrepancies across languages are documented explicitly rather than
      silently rewritten.
tech:
  - Flutter
  - Dart
  - Swift / Live Activity
  - Python
languages:
  - Traditional Chinese
  - English
  - Vietnamese
  - Indonesian
  - Filipino
  - Thai
  - Khmer
  - Burmese
  - Japanese
  - Russian
ja:
  name: 及格
  tagline: 台湾の運転免許学科試験のための練習アプリ
  summary: >-
    台湾の2026年新制度に対応した、普通小型車・バイク学科試験の無料オフライン練習アプリ。交通部公路局の公式問題2,154問と危険予測動画136問を本体に収録し、10言語の解説と1,300問の現行法条原文引用を備えています。
  statement: >-
    台湾の公式問題集は公開されています。2,154問・119本の危険予測動画・3つの交通法令を、10言語で嘘のない教材に組み上げることが本当の手間です。
  features:
    - title: 2026年の全問3択・新試験制度に対応
      body: >-
        2026年の台湾学科試験は○×問題を廃止し、全50問の3択（1問2点・30分・85点以上で合格）へ移行し、危険予測動画問題も配点に入りました。及格は普通小型車（1,100問）と軽型・普通重型バイク（1,054問）の両コースを独立した進捗と準備度で扱います。
    - title: 136問の危険予測動画をオフライン収録
      body: >-
        自動車・バイクの動画問題すべてに対応する119本の公式クリップと、バイクの状況イラスト120問をすべてアプリ本体に収録。移動中でも監理所の待ち時間でも、通信なしで再生・リプレイできます。
    - title: 全問に解説、1,300問に現行法条の原文引用
      body: >-
        解答するとすぐ下にわかりやすい解説が開きます。そのうち1,300問は現行の台湾交通法令や公式『駕駛人手冊』の条文を原文のまま引用し、繁体字原文はタップでコピーできます。2026年の法改正が旧問題集の表記を上回っている箇所は、公式の正答キーを変えずに注記で示します。
    - title: 出題言語と解説言語を独立して切り替え
      body: >-
        UIと全2,154問の解説は10言語（繁體中文・英語・ベトナム語・インドネシア語・フィリピノ語・タイ語・クメール語・ミャンマー語・日本語・ロシア語）に対応。問題文は公路局の公式5言語から別に選べるため、本番の受験言語で問題を見ながら自分の言語で法条解説を読めます。
    - title: 本番と同じ配分の模擬試験と Live Activity タイマー
      body: >-
        自動車の模擬試験は危険予測動画5問、バイクは動画10問と状況イラスト5問を正確に組み込んだ50問。問題マップで自由に移動でき、iOS 16.2以降のロック画面や Dynamic Island にカウントダウンを表示、提出後はすべての誤答を根拠条文ごと振り返れます。
    - title: 弱点に絞って積み上げる学習
      body: >-
        1回5・10・25・50問で未学習の問題を優先出題。間違えた問題は2回連続で正解するまで復習キューに残り、気になった問題の手動保存にも対応します。公式4分野の習得度を追い、学習履歴は1つの JSON ファイルで別端末へ移せます。
    - title: 無料・オフライン・アカウント不要
      body: >-
        サーバーなし、解析なし、広告なし、アプリ内課金なし、追跡なし——App Privacy の表示は「データを収集していません」です。最初の起動からすべての機能が使えます。
  factGroups:
    題庫 · bank: 公式問題集
    法條 · citations: 法条・動画
    語言 · languages: 言語・プライバシー
  factLabels:
    Official questions: 公式問題数
    Car / Motorcycle: 普通車 / バイク
    Hazard video items: 危険予測動画問題
    Verbatim law quotes: 法条原文引用
    Bundled video clips: 収録動画クリップ
    Official sections: 公式分野
    UI & explanations: UI・解説言語
    Official exam text: 公式出題言語
    Data collected: 収集データ
  captions:
    - 普通車・バイク別の準備度
    - 2026年公式の3択形式
    - 現行法条の原文つき解説
    - オフライン収録の危険予測動画
    - 100点満点の模擬試験マップ
  body: |-
    合格（Gokaku）と同じ Flutter 基盤から、フレーバー分離によって別アプリとしてビルドしています。アセット・バンドル ID・配色・アイコン・保存領域は完全に分かれており、一方のパッケージに他方のデータが入ることはありません。

    手間の大半は公式 PDF と法令コーパスの照合パイプラインにかかっています。公路局が公開する多言語 PDF を解析して表記揺れや言語間の食い違いを明示的に記録し、119本の危険予測動画はモバイル向けに再エンコードして本体に収めました。1,300問の法令引用は固定した台湾法令の本文に対してすべて機械照合し、ブラインド解答チェックで正答キーとの整合を確認しています。

    現在 App Store 向けの最終テスト中で、iOS / iPadOS のみ無料で公開予定です。解説や翻訳に誤りと思われる箇所があれば、条文の出典を添えてお知らせください。
  disclaimer: >-
    及格は独立した非公式の学習補助アプリです。台湾交通部公路局、各監理所、および自動車教習所と、提携・後援・関連のいずれの関係もありません。公式問題集および危険予測動画は台湾政府のオープンデータ規約に基づき出典を明記して利用しています。本アプリの模擬試験に合格しても実際の試験の合格を保証するものではありません。最新の受験要件は必ず各監理所でご確認ください。
  sample:
    claim: 原付の積載物の高さは、運転者の
    choices:
      - 頭部
      - 肩部
      - 腰部を超えてはならない。
    verdict: 選択肢 2 — 肩部
    note: >-
      道路交通安全規則第88条の規定により、バイクの積載物の高さは視界を遮ったり重心の安定を損なったりしないよう運転者の肩を超えてはならないため、「肩（肩部）」を選択します。
  notes:
    - term: 交通部公路局（THB）
      body: >-
        台湾交通部の所管機関で、公式の学科試験問題集・図版・危険予測動画をオープンデータとして公開しています。
    - term: バイリンガル学習モード
      body: >-
        台湾在住の外国人は公式試験言語のひとつで受験しつつ、解説は母語で読みたいことが少なくありません。UI・解説言語と出題言語を分けることで、どちらの精度も落とさず両立させています。
    - term: 固定コーパスと正誤記録
      body: >-
        1,300問の法条引用はすべて固定した台湾法令と『駕駛人手冊』の部分文字列として機械検証しています。公式 PDF 内の言語間不整合も黙って書き換えず記録しています。
---

Jige is built from the same Flutter codebase as Gokaku using strict per-flavor
separation: separate bundle identifiers, icons, colour tokens, local storage and
asset bundles, verified in CI so nothing from one app leaks into the other.

Most of the work went into the data and verification pipeline. Official
multi-language Highway Bureau PDFs are parsed and audited against cross-language
errata, 119 official hazard-perception videos are transcoded for smooth offline
playback inside the binary, and every one of the 1,300 statutory citations is
machine-checked as a verbatim substring of pinned ROC laws and the official
Driver’s Handbook before blind-solve verification across the explanations.

In final testing for iOS and iPadOS, free with no ads and no in-app purchases.
If an explanation or legal reference looks wrong, the cited statute is right
under it — and I’d like to hear about it.
