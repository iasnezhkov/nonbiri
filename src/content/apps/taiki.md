---
name: Taiki
kanji: 待機
tagline: An agentic development environment for the Mac
summary: >-
  Taiki is an agentic development environment, or ADE, for the Mac. It keeps your
  product’s tasks and their history in one place and hands them to the coding agent you
  already use: Claude Code, Codex, OpenCode or Antigravity. The agent looks up what it
  needs as far as you allow, and you make the decisions.
brand: taiki
category: DeveloperApplication
platforms: [macOS]
status: testing
order: 4
features:
  - title: Tasks from anywhere, with everything about them
    body: >-
      Write a task yourself, work it out with an agent, or let an agent split a big job
      into tasks and queue them for itself. Tasks from Jira, Sentry, GitLab, GitHub and the
      to-do files in your repositories land in the same queue. Each task keeps its
      comments, errors, plan, what was tried before and what agents have learned, and an
      agent gets all of it when it picks the task up.
  - title: Spec first, then code
    body: >-
      For bigger work the agent first writes a spec and a plan. You read the plan, comment
      on any step and approve it, and only then does the agent start building. Taiki works
      with Spec Kit, OpenSpec, GSD, BMAD Method and Superpowers, and a feature, a bug and a
      quick fix can each follow their own path.
  - title: Several agents at the same time
    body: >-
      Claude Code, Codex, OpenCode, Antigravity and other agents take tasks from the same
      queue. Each one works in its own copy of the repository, so they don’t get in each
      other’s way, and they can send each other questions.
  - title: Access to data, as far as you allow
    body: >-
      Agents can read repositories, databases, Kubernetes clusters and your company’s MCP
      servers through Taiki. For each project you choose how far they may go, from no
      access at all to full access, and Taiki logs every request.
  - title: One screen for what needs you
    body: >-
      When an agent has a question, a plan for you to approve or a command it wants to
      run, it shows up on the Agents screen. You answer there, without digging through
      terminal windows.
  - title: You check the work
    body: >-
      A finished task waits in To Check, together with the tests the agent ran and what
      a second agent thought of the change. You read the change, leave comments, and
      accept it or send it back. Merge requests from colleagues come with an agent’s
      review too.
  - title: Nothing goes out without your approval
    body: >-
      If an agent wants to comment in Jira, open an issue, change a status or merge, the
      request waits in To Send until you approve it. Each approval is recorded.
statement: >-
  Coding agents can now finish whole tasks, but they start each one knowing nothing about
  your product. Taiki gives them what it knows and leaves the decisions to you.
# Seven plates from the design mockup the app is built to, on richer demo data (nine projects,
# agents of four makers, sessions named for their work), each shot as the window alone with the
# theme flipped on the live page between the halves, so a pair differs in palette and nothing else.
# Ordered as a day reads: an agent at work, the whole board, a plan before any code, a change to
# check, a colleague's change, a Jira issue waiting for approval, and what agents may reach.
hero: 0
shots:
  - src: ./shots/taiki/01-agents.webp
    srcDark: ./shots/taiki/01-agents-dark.webp
    alt: A conversation with Claude Code. The person sends a screenshot of a checkout page that breaks on a small iPhone. The agent fixes the layout, shows the result in light and dark mode and asks whether to change the cart page too. On the left are sessions of Claude Code, Codex, OpenCode and Antigravity in nine projects.
    caption: An agent shows its work in pictures
    device: mac
    framed: true
  - src: ./shots/taiki/02-board.webp
    srcDark: ./shots/taiki/02-board-dark.webp
    alt: The task board with the columns Inbox, Queue, In Work, On Hold, To Check and Done, holding tasks from Jira, Sentry and CI next to the person’s own.
    caption: Tasks from all your trackers on one board
    device: mac
    framed: true
  - src: ./shots/taiki/03-plan-approval.webp
    srcDark: ./shots/taiki/03-plan-approval-dark.webp
    alt: Codex has written a plan for bulk editing of delivery slots. The second version, changed after the person's comment, is open beside the conversation with its goal, approach, the files it will touch and its steps. Nothing is built until Approve Plan is pressed.
    caption: A plan waits for approval before any code
    device: mac
    framed: true
  - src: ./shots/taiki/03-code-review.webp
    srcDark: ./shots/taiki/03-code-review-dark.webp
    alt: Reviewing a finished task. The agent’s change to the CSV export is shown line by line, with a draft comment about a hard-coded number and buttons to accept the change or send it back.
    caption: Reviewing an agent’s change
    device: mac
    framed: true
  - src: ./shots/taiki/04-review.webp
    srcDark: ./shots/taiki/04-review-dark.webp
    alt: A colleague asks for a review of a merge request. An agent has already read it and found three problems. The buttons are Approve and Request Changes.
    caption: A colleague’s merge request, already read by an agent
    device: mac
    framed: true
  - src: ./shots/taiki/05-jira-issue.webp
    srcDark: ./shots/taiki/05-jira-issue-dark.webp
    alt: A new Jira issue written by Claude Code, waiting in To Send. It shows the project, type, priority, labels and parent, and the description as Jira will show it. Nothing is created until Create Issue is pressed.
    caption: A new Jira issue waiting for approval
    device: mac
    framed: true
  - src: ./shots/taiki/06-permissions.webp
    srcDark: ./shots/taiki/06-permissions-dark.webp
    alt: The Permissions screen. Databases and Kubernetes clusters each have an access level per project, from No Access and Read Only to Change and Create, and a note on who set it.
    caption: What agents are allowed to access
    device: mac
    framed: true
notes:
  - term: ADE
    body: >-
      Short for agentic development environment. An IDE is organised around files; an
      ADE is organised around tasks and the agents working on them. The term appeared in
      2025 and still means slightly different things to different people. Most ADEs come
      with an agent of their own. Taiki works with the ones you already have.
  - term: Spec-driven development
    body: >-
      A way of working where the agent first writes down what it will build and how, and
      a person agrees to it before any code is written. Spec Kit, OpenSpec and BMAD Method
      are popular toolkits for it.
  - term: Coding agent
    body: >-
      A program that writes and edits code by itself when you describe a task in plain
      words. Taiki doesn’t include one. It works with the agents you choose.
  - term: MCP
    body: >-
      The Model Context Protocol, an open standard that lets agents use tools. Any agent
      that supports it can take a task from Taiki, read what Taiki knows about it and
      report back.
  - term: On your Mac
    body: >-
      Your tasks are stored in a database on your Mac and your tokens in the Keychain.
      Taiki doesn’t read your code and doesn’t run an AI model of its own.
tech:
  - TypeScript
  - Bun
  - React
  - PGlite
  - WebAssembly
  - Electrobun
  - Swift
  - MCP
  - Playwright
languages: [English, Russian]
ja:
  name: 待機
  tagline: Mac のためのエージェント開発環境
  summary: >-
    待機は Mac で動くエージェント開発環境（ADE）です。プロダクトのタスクを経緯ごと一か所にまとめ、Claude Code、Codex、OpenCode、Antigravity など普段使っているコーディングエージェントに渡します。エージェントは許可された範囲で必要なことを調べ、判断するのは人です。
  statement: >-
    コーディングエージェントはタスクを最後までこなせるようになりました。それでも毎回、プロダクトのことを何も知らないところから始めます。待機は知っていることをエージェントに渡し、判断は人に任せます。
  features:
    - title: どこから来たタスクも、情報ごと一か所に
      body: >-
        タスクは自分で書くことも、エージェントと相談しながらまとめることもできます。大きな仕事なら、エージェントが自分でタスクに分けてキューに入れます。Jira、Sentry、GitLab、GitHub、リポジトリの TODO ファイルからのタスクも同じキューに入ります。どのタスクにもコメントやエラー、計画、前回の試み、エージェントが学んだことが残り、エージェントはタスクを取るときにまとめて受け取ります。
    - title: まず仕様、それからコード
      body: >-
        大きな仕事では、エージェントがまず仕様と計画を書きます。計画を読み、気になる手順にコメントして承認すると、そこで初めてエージェントが作り始めます。Spec Kit、OpenSpec、GSD、BMAD Method、Superpowers に対応し、新機能、バグ、小さな修正でそれぞれ別の進め方を選べます。
    - title: 複数のエージェントが同時に
      body: >-
        Claude Code、Codex、OpenCode、Antigravity などのエージェントが、同じキューからタスクを取ります。それぞれリポジトリの別のコピーで作業するので互いに邪魔をせず、質問を送り合うこともできます。
    - title: データへのアクセスは許可した範囲で
      body: >-
        エージェントは待機を通して、リポジトリ、データベース、Kubernetes クラスタ、社内の MCP サーバーを参照できます。どこまで許すかはプロジェクトごとに、アクセスなしからフルアクセスまで選べます。リクエストはすべて記録されます。
    - title: 対応が必要なものはひとつの画面に
      body: >-
        エージェントからの質問、承認待ちの計画、実行の許可を求めるコマンドは、Agents 画面に表示されます。ターミナルを探し回らずに、その場で答えられます。
    - title: 仕上がりは自分で確認
      body: >-
        終わったタスクは、エージェントが実行したテストや、別のエージェントの意見と一緒に To Check に並びます。変更を読んでコメントを付け、受け入れるか差し戻します。同僚のマージリクエストにも、エージェントのレビューが付きます。
    - title: 承認なしには何も送られない
      body: >-
        Jira へのコメント、課題の作成、ステータスの変更、マージなど、エージェントが外部に書き込もうとするものは、承認されるまで To Send で待ちます。承認はすべて記録されます。
  captions:
    - エージェントが画像で作業を見せる
    - すべてのトラッカーのタスクをひとつのボードに
    - コードより先に、計画が承認を待つ
    - エージェントの変更をレビューする
    - エージェントが先に読んだ、同僚のマージリクエスト
    - 承認を待つ新しい Jira の課題
    - エージェントがアクセスできる範囲
  body: >-
    待機は、バックグラウンドで小さなサービスが動く Mac アプリです。サービスはタスクや判断、履歴を Postgres に保存し、その Postgres は WebAssembly としてサービスの中で動いています。待機の操作はどれも一度だけ定義され、アプリのボタン、ターミナルのコマンド、エージェントが呼べるツールとして使えます。その数は 400 を超えます。

    タスクのステータスを変えられるのは、決められたルールに従う待機のコードだけです。エージェントは終わったと報告できますが、自分でタスクを閉じることはできません。Jira、Sentry、GitLab、GitHub に送るものはキューに入り、人の承認を待ちます。エージェントが GitLab やクラスタ、データベースを使うときは待機を経由し、待機がアクセスの範囲を確かめて記録します。やり取りしたコードを待機が保存することはありません。

    会社は自社のモデル、MCP サーバー、タスクの取得元、画面をプラグインとして追加できます。プラグインのコードはサンドボックスの中で動きます。

    待機の開発には待機そのものを使っています。2026 年 9 月から自分のタスクは自分のキューにあり、コードの大半はエージェントが書き、何を取り込むかは人が決めてきました。記録された設計判断は 109 件、自動テストは約 6,900 件です。現在は最終テスト中で、Mac 専用です。
  notes:
    - term: ADE
      body: >-
        agentic development environment（エージェント開発環境）の略です。IDE がファイルを中心に組み立てられているのに対して、ADE はタスクと、それに取り組むエージェントを中心に組み立てられています。2025 年に生まれた言葉で、意味はまだ人によって少しずつ違います。多くの ADE は独自のエージェントを備えていますが、待機は普段使っているエージェントと一緒に動きます。
    - term: 仕様駆動開発
      body: >-
        エージェントがまず何をどう作るかを書き、人が同意してからコードを書く進め方です。Spec Kit、OpenSpec、BMAD Method などがよく使われています。
    - term: コーディングエージェント
      body: >-
        やりたいことを普通の言葉で伝えると、自分でコードを書いたり直したりするプログラムです。待機はエージェントを含まず、選んだエージェントと組み合わせて使います。
    - term: MCP
      body: >-
        Model Context Protocol の略で、エージェントがツールを使うための公開された標準です。これに対応したエージェントなら、待機からタスクを受け取り、関連する情報を読み、結果を報告できます。
    - term: Mac の中で
      body: >-
        タスクは Mac 上のデータベースに、トークンはキーチェーンに保存されます。待機がコードを読むことはなく、独自の AI モデルも動かしません。
links: {}
---

Taiki is a Mac app with a small service running in the background. The service stores
tasks, decisions and history in Postgres, which runs inside it as WebAssembly. Every
action in Taiki is defined once and then works as a button in the app, a command in the
terminal and a tool agents can call. There are over 400 of them.

Only Taiki’s own code can change a task’s status, and it follows fixed rules. An agent
can report that it’s done but can’t close the task itself. Anything meant for Jira,
Sentry, GitLab or GitHub goes into a queue and waits for a person. When agents need
GitLab, a cluster or a database, they go through Taiki, which checks their access level
and logs the request. Taiki doesn’t keep the code that passes through it.

Companies can extend Taiki with plugins: their own models, MCP servers, task sources and
screens. Plugin code runs in a sandbox.

Taiki is developed in Taiki. Since September 2026 its own tasks have been in its own
queue. Agents have written most of the code, and a person decides what goes in. The
project has 109 recorded design decisions and about 6,900 automated tests. It is in
final testing now, for the Mac only.
