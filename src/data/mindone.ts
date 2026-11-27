export const updated = new Date('2026-11-27');

export const keywords = [
  'iKKO MindOne',
  'Android 17',
  'LineageOS 24',
  'MediaTek Helio G99',
  'Linux 6.18',
  'Android GKI',
] as const;

export const device = {
  name: 'iKKO MindOne',
  blurb:
    'Android 17 for the iKKO MindOne. The phone’s whole software stack, brought from the Android 12 generation up to today’s, without the manufacturer’s source code.',
  tagline: 'Android 17 for a card-sized phone, built without the manufacturer’s source code.',
  summary:
    'The iKKO MindOne shipped with Android 15, running on lower layers from the Android 12 generation, and its maker never published the code needed to move it on. I rebuilt the phone’s software from the hardware up, and it now runs Android 17 through LineageOS, a free, community-made version of Android. Everything the phone can do works, except the built-in virtual SIM. It is the phone I use every day, and a version other owners can install is on its way.',
  about:
    'The MindOne is about the size of a credit card: a square AMOLED screen under sapphire glass, and a single camera on a hinge that flips round for selfies. Phones this small are rare, and that is the reason to keep this one current.',
  statementTitle:
    'Not new paint over old parts: every layer, from the hardware up, brought to today’s Android.',
  statement:
    'Beneath Android, every phone carries software that drives its screen, camera, sound and mobile radio. Most unofficial versions of Android keep that original layer and replace only what sits on top — which works until the old parts stop fitting the new system. Phone makers redo this layer when they bring a chip to a new Android release, with their own source code and a team. Here it was done from the outside, by one person: starting from Google’s current kernel and the drivers MediaTek publishes for this chip, and working out the rest from the phone itself.',
  specs: [
    { label: 'Chip', value: 'MediaTek Helio G99', ja: { label: 'チップ', value: 'MediaTek Helio G99' } },
    { label: 'Memory', value: '8 GB RAM · 256 GB storage', ja: { label: 'メモリ', value: 'RAM 8 GB · ストレージ 256 GB' } },
    { label: 'Screen', value: '4.02" 96 Hz square AMOLED under sapphire glass', ja: { label: '画面', value: '4.02 型 96 Hz 正方形 AMOLED（サファイアガラス）' } },
    { label: 'Camera', value: '50 MP Sony IMX766 with OIS, flips between back and front', ja: { label: 'カメラ', value: '5000 万画素 Sony IMX766（OIS 光学手ぶれ補正）、回転して背面と前面を兼ねる' } },
    { label: 'Size', value: '86 × 72 mm, about a credit card', ja: { label: 'サイズ', value: '86 × 72 mm、クレジットカードほど' } },
    { label: 'Shipped with', value: 'Android 15', ja: { label: '出荷時', value: 'Android 15' } },
    { label: 'Runs now', value: 'Android 17 · LineageOS 24 (64-bit only)', ja: { label: '現在', value: 'Android 17 · LineageOS 24（完全 64 ビット）' } },
  ],
  ja: {
    blurb:
      'iKKO MindOne で Android 17 を。Android 12 世代だった端末のソフトウェア一式を、メーカーのソースコードなしで現在の世代まで引き上げました。',
    tagline: 'カードサイズの端末に Android 17 を。メーカーのソースコードなしで。',
    summary:
      'iKKO MindOne は Android 15 で発売されましたが、その下の層は Android 12 世代のもので、先に進めるためのコードをメーカーは公開していません。ハードウェアに近いところから端末のソフトウェアを作り直し、いまは無料のコミュニティ版 Android である LineageOS で Android 17 が動いています。内蔵の仮想 SIM を除き、端末の機能はすべて使えます。毎日使っている自分のスマートフォンで、ほかの持ち主もインストールできる版を準備しています。',
    about:
      'MindOne はクレジットカードほどの大きさのスマートフォンです。サファイアガラスの下に正方形の AMOLED、ヒンジで回転して自撮りにも使えるカメラが 1 つ。ここまで小さな端末はめったにありません。新しいソフトウェアで使い続ける理由はそこにあります。',
    statementTitle: '古い部品に新しい塗装をしたのではなく、ハードウェアに近い層から順に、すべてを現在の Android へ。',
    statement:
      'Android の下には、画面、カメラ、音声、モバイル通信を動かすソフトウェアの層があります。非公式の Android の多くはこの元の層をそのまま残し、上だけを入れ替えます。それは古い部品が新しいシステムに合わなくなるまでの話です。メーカーは、チップを新しい Android に載せるとき、自社のソースコードとチームでこの層を作り直します。ここではそれを外側から一人で行いました。Google の最新のカーネルと MediaTek がこのチップ向けに公開しているドライバから始め、残りは端末そのものを調べて埋めています。',
  },
} as const;

export const overview = [
  {
    title: 'Android 17',
    note: 'LineageOS 24, on my own MindOne every day.',
    ja: { title: 'Android 17', note: 'LineageOS 24 で、自分の MindOne で毎日使っています。' },
  },
  {
    title: 'Everything works',
    note: 'Except the built-in virtual SIM.',
    ja: { title: 'すべての機能に対応', note: '内蔵の仮想 SIM を除きます。' },
  },
  {
    title: 'Download coming soon',
    note: 'The source code is already on GitHub.',
    ja: { title: 'ダウンロードは準備中', note: 'ソースコードはすでに GitHub で公開しています。' },
  },
] as const;

export const built = [
  {
    name: 'A current kernel',
    scale: 'Linux 6.18 · Google GKI',
    body: 'The kernel is the part of the system that talks directly to the hardware. The phone has moved from the old version it shipped with to Google’s current one, used as Google releases it, so Google’s security fixes reach it directly. Everything specific to the MindOne loads on top.',
    ja: { name: '新しいカーネル', scale: 'Linux 6.18 · Google GKI', body: 'カーネルは、システムの中でハードウェアと直接やりとりする部分です。出荷時の古い版から、Google が配布する現在の版にそのまま移りました。だから Google のセキュリティ修正がそのまま届きます。MindOne に固有のものは、その上に読み込まれます。' },
  },
  {
    name: 'The hardware, described again',
    scale: 'device tree, rebuilt from the stock binary',
    body: 'Before anything works, the system has to be told what is on the board and how it is wired together. The manufacturer never published that description, so it was rebuilt from the compiled copy inside the phone.',
    ja: { name: 'ハードウェアをもう一度記述する', scale: 'デバイスツリー、出荷時のバイナリから復元', body: '何かを動かす前に、基板に何が載っていてどうつながっているかをシステムに教える必要があります。メーカーはこの記述を公開していないので、端末の中にあったコンパイル済みのコピーから作り直しました。' },
  },
  {
    name: 'Open replacements for closed parts',
    scale: 'own AIDL services, hardware OIS & 64-bit only',
    body: 'Sound, sensors, location, the camera (including the DW9781 optical image stabiliser), haptics and video each go through services written for this phone instead of the original closed ones. Everything runs pure 64-bit with SELinux enforcing, and 25+ bugs found along the way have been sent upstream to Linux, Android Common Kernel and LineageOS.',
    ja: { name: '閉じた部品をオープンな実装に', scale: '自作 AIDL サービス・光学手ぶれ補正 OIS・完全 64 ビット', body: '音声、センサー、位置情報、カメラ（DW9781 光学手ぶれ補正 OIS を含む）、振動、動画は、元の非公開実装ではなくこの端末のために書いたサービスを通ります。SELinux enforcing・完全 64 ビットで動作し、開発中に見つかった 25 件以上の不具合修正を Linux・Android Common Kernel・LineageOS 本流へ還元しています。' },
  },
  {
    name: 'Newer parts from sister phones',
    scale: 'donor components, extracted by whoever builds it',
    body: 'A few pieces that cannot be rewritten, such as graphics, come from newer phones on the same chip — Samsung’s Galaxy A07 among them — whose versions are made for current Android.',
    ja: { name: '同じチップの新しい端末から', scale: 'ドナー部品、ビルドする人が各自で取り出す', body: 'グラフィックスなど書き直せない一部の部品は、同じチップを積んだ新しい端末 — Samsung Galaxy A07 など — から借りています。どれも現在の Android 向けに作られた版です。' },
  },
] as const;

export const features = [
  { en: 'Calls and texts', ja: '通話と SMS' },
  { en: 'Mobile data', ja: 'モバイルデータ' },
  { en: 'Wi-Fi', ja: 'Wi-Fi' },
  { en: 'Bluetooth', ja: 'Bluetooth' },
  { en: 'NFC', ja: 'NFC' },
  { en: 'Flip camera & OIS', ja: '回転カメラ＆光学手ぶれ補正' },
  { en: 'Fingerprint', ja: '指紋認証' },
  { en: 'Speaker and microphone', ja: 'スピーカーとマイク' },
  { en: '96 Hz screen', ja: '96 Hz 画面' },
  { en: 'GPS', ja: 'GPS' },
  { en: 'Video', ja: '動画' },
  { en: 'Charging and sleep', ja: '充電とスリープ' },
  { en: 'USB', ja: 'USB' },
  { en: 'Snap keyboard case', ja: 'Snap キーボードケース' },
] as const;

export const development = [
  {
    name: 'A version you can install',
    body: 'A ready-to-install download with step-by-step instructions from stock Android 15, and later updates delivered through the phone’s own Updater app. It will come without Google apps, with a guide to adding them.',
    ja: { name: '自分の端末に入れられる版', body: '出荷時 Android 15 から順を追って導入できるビルドと手順書。その後の更新は端末のアップデーターアプリから届きます。Google アプリは含めず、追加する方法を案内します。' },
  },
  {
    name: 'Everyday polish',
    body: 'Battery life, speed and reliability.',
    ja: { name: '毎日の使い心地', body: '電池持ち、速さ、安定性。' },
  },
  {
    name: 'Software for the Snap case',
    body: 'Kumi 1.1.0 — custom Rust firmware, signed A/B updates with anti-rollback, keyboard-chord security, live 24-band RTA & LUFS auto-leveling, two-layer EQ, in-case key layers, 20-language Strip IME and a no-root Android app — is published on GitHub.',
    ja: { name: 'Snap ケースのソフトウェア', body: 'カスタム Rust ファームウェア、アンチロールバック付き署名 A/B 更新、物理キーコード認証、24 バンド RTA ＆ LUFS 自動レベル調整、2 層 EQ、ケース内キーレイヤー、20 言語対応 Strip IME、root 不要 Android アプリを備えた Kumi 1.1.0 を GitHub で公開しています。' },
  },
  {
    name: 'Staying current',
    body: 'Google’s kernel fixes as they come out, and future Android releases. The longer-term aim is official LineageOS support.',
    ja: { name: 'この先も新しく', body: 'Google のカーネル修正を出るたびに取り込み、今後の Android にもついていきます。長期的な目標は LineageOS の公式サポートです。' },
  },
] as const;

export const repos = [
  {
    name: 'Device tree · lineage-24.0',
    href: 'https://github.com/iasnezhkov/android_device_ikko_mindone',
    body: 'LineageOS 24 / Android 17: own AIDL services for audio, sensors, GNSS, camera (with DW9781 OIS) and vibrator, in-tree V4L2 Codec2 video, and Rust modem / external-SIM helpers — 64-bit only, SELinux enforcing. The lineage-23.2 branch keeps Android 16 on Linux 6.12.',
    ja: { body: 'LineageOS 24 / Android 17。音声、センサー、GNSS、カメラ（DW9781 OIS 対応）、バイブレーターの自作 AIDL サービス、ツリー内の V4L2 Codec2 動画、Rust によるモデム／外部 SIM 補助サービス。完全 64 ビット・SELinux enforcing。lineage-23.2 ブランチには Linux 6.12 の Android 16 版が残っています。' },
  },
  {
    name: 'Kernel · android17-6.18',
    href: 'https://github.com/iasnezhkov/android_kernel_ikko_mindone',
    body: 'Device modules (including DW9781 OIS), DTB/DTBO and a Kleaf DDK build over Google’s android17-6.18 GKI core. The previous android16-6.12 line and the earlier android14-6.1 port are kept.',
    ja: { body: 'Google の android17-6.18 GKI コアの上に載るデバイスモジュール（DW9781 OIS を含む）、DTB/DTBO、Kleaf DDK のビルド。以前の android16-6.12 系列と android14-6.1 の移植も残しています。' },
  },
  {
    name: 'Snap Case · Kumi',
    href: 'https://github.com/iasnezhkov/kumi',
    body: 'Custom no_std Rust firmware, verified A/B bootloader with anti-rollback and hardware-chord presence gating, studio DSP (24-band RTA, LUFS, two-layer EQ), open postcard-rpc SDK, desktop CLI and no-root Android app + 20-language Strip IME.',
    ja: { body: 'iKKO Snap キーボード＆CS43198 DAC ケース向けのカスタム no_std Rust ファームウェア、アンチロールバック＆物理キー認証付き署名 A/B ブートローダ、24 バンド RTA・LUFS・2 層 EQ 対応 DSP、postcard-rpc SDK、CLI、root 不要 Android アプリ＆20 言語 Strip IME。' },
  },
] as const;

export const copy = {
  works: 'Everything the phone can do, except the built-in virtual SIM.',
  install:
    'Not yet. A ready-to-install build is being prepared; when it is out, this page will link to it, with instructions for putting it on a MindOne.',
  source:
    'Everything is on GitHub under open licences. The closed files the phone still needs are extracted by whoever builds it and are never stored in the repositories.',
  ja: {
    works: '内蔵の仮想 SIM を除き、端末の機能はすべて使えます。',
    install:
      'まだです。そのままインストールできる版を準備しています。公開したら、このページからダウンロード先と MindOne への導入手順を案内します。',
    source:
      'すべて GitHub でオープンなライセンスのもとに公開しています。端末がなお必要とする非公開のファイルはビルドする人が各自で取り出すもので、リポジトリには含めていません。',
  },
} as const;
