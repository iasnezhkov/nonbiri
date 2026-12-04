---
name: Suji
kanji: 筋
tagline: One calm app for learning Japanese — and teaching it
summary: >-
  Dictionary, illustrated flashcards, handwriting practice, reading, exam prep,
  and smart review in one offline app across iPad, iPhone, and Mac. Teachers can
  switch modes under the same login to track progress, set homework, and run
  lessons.
brand: suji
platforms: [iPadOS, iOS, macOS]
status: in-development
order: 1
features:
  - title: Everything shares one memory
    body: >-
      Usually you juggle one app for flashcards, another for a dictionary,
      another for kanji, and a separate reader. Suji brings them together offline,
      so every word you look up, read, or write updates one shared progress
      record.
  - title: Built for teachers too
    body: >-
      Switch to the teacher workspace behind the same login. See who needs help,
      build homework from real cards and texts, schedule repeating lessons, and
      chat with students in one place.
  - title: Handwriting checked stroke by stroke
    body: >-
      Write kanji and kana with Apple Pencil or a finger on an ergonomic layout
      made for your writing hand. Suji checks stroke order and shape, guiding
      your hand at first and stepping back as you improve.
  - title: Illustrated cards that stick
    body: >-
      Hundreds of hand-drawn illustrations accompany everyday Japanese words,
      readings, pitch accents, and native audio—so concrete ideas click without
      wall-to-wall translation.
  - title: Learn from real Japanese
    body: >-
      Open a story, paste an article, or scan a textbook page with the camera.
      Tap any word to see its reading, meaning, and grammar in context, then
      save it straight into your review deck.
  - title: Honest exam preparation
    body: >-
      Practise with timed mock papers and realistic listening dialogues for JLPT,
      NAT-TEST, and J.TEST, with clear section-by-section scoring and full review
      afterward.
statement: >-
  Learn Japanese in one calm place—without juggling a dictionary, flashcard
  deck, writing notebook, and exam book.
capabilities: []
# Nine plates across iPad and iPhone, each captured live with light and dark theme
# flipped in-place so every pair shares identical text, scroll and state.
hero: 0
shots:
  - src: ./shots/suji/01-home.webp
    srcDark: ./shots/suji/01-home-dark.webp
    alt: The student’s home screen on landscape iPad — best next step, daily goal, lesson progress, study plan, and mock exam score
    caption: Your day’s study on one screen
    device: ipad-landscape
  - src: ./shots/suji/02-cards.webp
    srcDark: ./shots/suji/02-cards-dark.webp
    alt: Illustrated JLPT N4 vocabulary course on landscape iPad showing study progress, part-of-speech filters, and watercolor cards beside word bars
    caption: Illustrated vocabulary courses
    device: ipad-landscape
  - src: ./shots/suji/03-writing.webp
    srcDark: ./shots/suji/03-writing-dark.webp
    alt: Ergonomic two-zone handwriting studio for 国 on landscape iPad, with stroke feedback and a left/right-hand toggle beside a large palm-safe canvas with a hand-drawn red-pen stroke guide
    caption: Handwriting, checked stroke by stroke
    device: ipad-landscape
  - src: ./shots/suji/04-reader.webp
    srcDark: ./shots/suji/04-reader-dark.webp
    alt: Reading practice on landscape iPad with optional furigana; tapping 悪くなったら opens its dictionary meaning and related grammar patterns
    caption: Tap any word while reading
    device: ipad-landscape
  - src: ./shots/suji/05-exam.webp
    srcDark: ./shots/suji/05-exam-dark.webp
    alt: JLPT N5 listening comprehension drill on landscape iPad showing audio controls, full dialogue transcript, and four illustrated choice tiles
    caption: Listening practice with illustrated choices
    device: ipad-landscape
  - src: ./shots/suji/06-teacher.webp
    srcDark: ./shots/suji/06-teacher-dark.webp
    alt: Teacher class overview on landscape iPad grouping students by progress, homework readiness, recent activity, and upcoming lessons
    caption: Class overview for teachers
    device: ipad-landscape
  - src: ./shots/suji/07-phone-home.webp
    srcDark: ./shots/suji/07-phone-home-dark.webp
    alt: The student’s home screen on iPhone showing today’s next action, daily goal, and upcoming lesson checklist
    caption: The same daily plan on iPhone
    device: iphone
  - src: ./shots/suji/08-phone-card.webp
    srcDark: ./shots/suji/08-phone-card-dark.webp
    alt: Vocabulary card for 空港 on iPhone showing its illustration beside the word, pitch accent, review status, and kanji breakdown
    caption: Word card with audio & pitch accent
    device: iphone
  - src: ./shots/suji/09-phone-listening.webp
    srcDark: ./shots/suji/09-phone-listening-dark.webp
    alt: JLPT N5 listening question on iPhone with an illustrated shop scene, audio player, transcript toggle, and numbered choices
    caption: Listening drills on the go
    device: iphone
notes: []
tech:
  - Swift
  - SwiftUI
  - Apple Pencil
  - Offline-first
languages: [English, Japanese, Russian]
ja:
  name: 筋
  tagline: 日本語を学ぶ人と教える人のための、静かなオールインワンアプリ
  summary: >-
    辞書・イラスト付き単語カード・手書き練習・読解・試験対策・復習スケジュールを、
    オフラインで動くひとつのネイティブアプリにまとめました。同じログインのまま
    先生モードに切り替えれば、生徒の進捗確認、宿題出し、授業日程の管理もできます。
  statement: >-
    辞書アプリ、単語帳、漢字ノート、問題集を行き来せずに、ひとつの落ち着いた場所で日本語を学ぶ。
  features:
    - title: すべてがひとつの記録につながる
      body: >-
        単語帳、辞書、漢字、読解アプリを別々に使う必要はありません。調べた語、読んだ文章、
        書いた漢字がすべて同じ学習記録に集まり、そのまま復習に活きます。
    - title: 教える人のための画面も同じ場所に
      body: >-
        同じアカウントで先生画面に切り替えられます。つまずいている生徒の把握、カードや教材からの
        宿題作成、定期レッスンのスケジュール管理、チャットまでひとつの画面で完結します。
    - title: 一画ずつ寄り添う手書き練習
      body: >-
        Apple Pencilでも指でも書ける、利き手切り替え対応の書写画面です。書き順と字形を判定し、
        慣れるにつれてガイドが静かに薄れていきます。
    - title: 情景で覚えるイラストカード
      body: >-
        身近な日本語の単語には手描きのイラストを添えました。発音・高低アクセント・漢字の成り立ちと
        あわせて見られるので、訳語に頼りすぎずに意味が定着します。
    - title: 生きた日本語をそのまま教材に
      body: >-
        記事を貼り付けたり、教科書をカメラで撮ったりして読み進められます。文中の語をタップするだけで
        読み・意味・文法の解説が開き、そのまま自分の復習デッキに入れられます。
    - title: 本番形式の試験対策
      body: >-
        JLPT・NAT-TEST・J.TESTの出題形式と合格基準に沿った模擬試験と聴解問題を用意。
        イラスト付きの音声問題も含め、弱点を区分ごとに見直せます。
  capabilities: []
  captions:
    - 今日の学習をひと目で
    - イラスト付きの語彙コース
    - 一画ずつ採点される手書きスタジオ
    - 読みながらすぐ引ける辞書と文法
    - 絵で答える JLPT 聴解問題
    - 生徒ごとの進捗が見える先生画面
    - iPhone でも同じ今日の計画
    - イラストとアクセント付きの単語カード
    - 移動中にも解ける聴解ドリル
  body: >-
    iPad・iPhone・Macのためにネイティブで作られた高速なアプリです。辞書やカードなどの
    学習データは端末に保存されているため、電車の中でもオフラインのまま使えます。
    現在も開発を続けており、少しずつ機能とコンテンツを磨いています。
  notes: []
links: {}
---

A native Apple app built for iPad, iPhone, and Mac. Because your dictionary,
illustrations, and study history live right on the device, everything keeps
working smoothly offline on a train or plane. Currently in active development.
