export const updated = new Date('2026-12-04');

export const keywords = [
  'iKKO MindOne',
  'Android 17',
  'LineageOS 24',
  'MediaTek Helio G99',
  'Linux 6.18',
  'Android GKI',
  'WebUSB Installer',
] as const;

export const device = {
  name: 'iKKO MindOne',
  blurb:
    'Android 17 for the iKKO MindOne. The phone’s whole software stack, brought from Linux 5.10 and the Android 12 vendor layer up to Linux 6.18 GKI and LineageOS 24 without the manufacturer’s source code.',
  tagline: 'Android 17 for a card-sized phone, built without the manufacturer’s source code.',
  summary:
    'The iKKO MindOne shipped with Android 15 over an Android 12-generation vendor layer and a closed vendor Linux 5.10 kernel (upstream 5.10 LTS reached end of life on December 1, 2026 with 5.10.276), with no published vendor kernel source despite promises to release it. I rebuilt the software stack from the hardware up: Google’s prebuilt Linux 6.18.32 GKI kernel, 24 GKI system modules, ~210 loadable Kleaf vendor modules, open 64-bit AIDL services, and LineageOS 24 (Android 17). Everything on the phone works; even the 64-bit vSIM RIL bridge is implemented, though the manufacturer’s proprietary vSIM app cannot be redistributed in the ROM. It is the phone I use every day, and the signed public release is live with a browser WebUSB installer and streaming A/B OTA updates.',
  about:
    'The MindOne is about the size of a credit card: a 4.02-inch square AMOLED screen under sapphire glass, a side power-button fingerprint reader, and a single motorized 50 MP Sony IMX766 camera on a 180-degree hinge that flips round for selfies. Phones this small are rare, and moving one off an EOL 5.10 kernel extends its usable security life by years.',
  statementTitle:
    'Not new paint over old parts: every layer, from the hardware up, brought to today’s Android.',
  statement:
    'Beneath Android, every phone carries software that drives its screen, camera, sound and mobile radio. Most unofficial builds keep that original layer and replace only what sits on top, which works until the old parts stop fitting the new system. Phone makers redo this layer when they bring a chip to a new Android release, with their own source code and a team. Here it was done from the outside, by one person: starting from Google’s prebuilt GKI kernel and the drivers MediaTek publishes for this chip, and working out the rest from the hardware itself.',
  specs: [
    { label: 'Chip', value: 'MediaTek Helio G99 (MT6789)', ja: { label: 'チップ', value: 'MediaTek Helio G99（MT6789）' } },
    { label: 'Memory', value: '8 GB RAM · 256 GB storage', ja: { label: 'メモリ', value: 'RAM 8 GB · ストレージ 256 GB' } },
    { label: 'Screen', value: '4.02" 96 Hz square AMOLED (1080 × 1240) under sapphire glass', ja: { label: '画面', value: '4.02 型 96 Hz 正方形 AMOLED（1080 × 1240・サファイアガラス）' } },
    { label: 'Camera', value: '50 MP Sony IMX766 with hardware OIS (i2c-4@0x69) & DW9800W AF, 180° flip', ja: { label: 'カメラ', value: '5000 万画素 Sony IMX766（OIS 光学手ぶれ補正 i2c-4@0x69・DW9800W AF）、180° 回転式' } },
    { label: 'Size', value: '86 × 72 × 8.9 mm, about a credit card', ja: { label: 'サイズ', value: '86 × 72 × 8.9 mm、クレジットカードほど' } },
    { label: 'Shipped with', value: 'Android 15 on Linux 5.10 LTS (upstream EOL 1 Dec 2026, 5.10.276)', ja: { label: '出荷時', value: 'Android 15（Linux 5.10 LTS・2026 年 12 月 1 日 5.10.276 で EOL）' } },
    { label: 'Runs now', value: 'Android 17 · LineageOS 24 (20261203) · Linux 6.18.32 GKI r15 (64-bit only)', ja: { label: '現在', value: 'Android 17 · LineageOS 24（20261203）· Linux 6.18.32 GKI r15（完全 64 ビット）' } },
  ],
  ja: {
    blurb:
      'iKKO MindOne で Android 17 を。Linux 5.10 と Android 12 世代のベンダー層だった端末のソフトウェア一式を、メーカーのソースコードなしで Linux 6.18 GKI と LineageOS 24 へ引き上げました。',
    tagline: 'カードサイズの端末に Android 17 を。メーカーのソースコードなしで。',
    summary:
      'iKKO MindOne は Android 15 で発売されましたが、その下は Android 12 世代のベンダー層と Linux 5.10 カーネル（本流 5.10 LTS は 2026 年 12 月 1 日の 5.10.276 で保守終了）のままで、約束されたベンダーカーネルのソースコードも公開されていません。Google 配布そのままの Linux 6.18.32 GKI r15 カーネル、24 個の GKI システムモジュール、約 210 個の Kleaf ベンダーモジュール、完全 64 ビットの自作 AIDL サービスまで下から組み直し、いまは LineageOS 24（Android 17）が動いています。内蔵 vSIM 向けの RIL 基盤も含め主要機能はすべて動作します（メーカー独自の vSIM アプリのみ再配布不可のため未同梱）。毎日使っている自分の端末で、署名済みの公開リリースとブラウザ WebUSB インストーラ、ストリーミング A/B OTA 更新を公開しています。',
    about:
      'MindOne はクレジットカードほどの大きさのスマートフォンです。サファイアガラスの下に 4.02 型正方形 AMOLED、側面の電源ボタン指紋センサー、180° 回転して背面と自撮りを兼ねる電動 5000 万画素 Sony IMX766 カメラを備えています。ここまで小さな端末はめったにありません。保守終了した 5.10 カーネルから引き上げることで、安心して長く使い続けられます。',
    statementTitle: '古い部品に新しい塗装をしたのではなく、ハードウェアに近い層から順に、すべてを現在の Android へ。',
    statement:
      'Android の下には、画面、カメラ、音声、モバイル通信を動かすソフトウェアの層があります。非公式の Android の多くはこの元の層をそのまま残し、上だけを入れ替えます。それは古い部品が新しいシステムに合わなくなるまでの話です。メーカーは、チップを新しい Android に載せるとき、自社のソースコードとチームでこの層を作り直します。ここではそれを外側から一人で行いました。Google のプレビルド GKI カーネルと MediaTek がこのチップ向けに公開しているドライバから始め、残りは実機を調べて埋めています。',
  },
} as const;

export const overview = [
  {
    title: 'Android 17 · Linux 6.18 GKI r15',
    note: 'LineageOS 24 (64-bit, SELinux enforcing) on Google’s prebuilt 6.18.32 GKI core + 24 GKI system_dlkm modules.',
    ja: { title: 'Android 17 · Linux 6.18 GKI r15', note: 'Google のプレビルド 6.18.32 GKI コアと 24 個の GKI system_dlkm モジュール上で動く完全 64 ビット・SELinux enforcing の LineageOS 24。' },
  },
  {
    title: 'Everything works',
    note: '50 MP IMX766 + OIS, live 4G VoLTE/Wi-Fi Calling, dual-speaker stereo, bit-perfect USB-C audio, NFC, side fingerprint, Snap case. Provider-neutral vSIM RIL support is implemented; only the vendor vSIM app is omitted.',
    ja: { title: 'すべての主要機能に対応', note: '50 MP カメラ＆OIS、4G VoLTE/Wi-Fi 通話、デュアルスピーカーのステレオ再生、ビットパーフェクト USB-C 音声、NFC、側面指紋、Snap ケースまで動作（vSIM 基盤も実装済み・メーカー独自アプリのみ再配布不可のため未同梱）。' },
  },
  {
    title: 'Public release & OTA live',
    note: 'Signed lineage-24.0-20261203 release with browser WebUSB unlock/flash and streaming A/B OTA updates.',
    ja: { title: '公開リリース＆OTA 稼働中', note: '署名済み lineage-24.0-20261203 を公開中。Chrome の WebUSB 解除・導入とストリーミング A/B OTA 更新に対応。' },
  },
] as const;

export const built = [
  {
    name: 'A current kernel',
    scale: 'Linux 6.18.32 · Google android17-6.18 GKI r15',
    body: 'The kernel talks directly to the hardware. Upstream Linux 5.10 LTS hit end of life on December 1, 2026 (5.10.276), leaving phones on closed vendor 5.10 kernels without vendor updates. MindOne now boots Google’s unmodified prebuilt android17-6.18 GKI r15 image with 24 GKI system_dlkm modules so security updates apply directly, while ~210 MindOne drivers load cleanly as Kleaf vendor and ramdisk modules.',
    ja: { name: '新しいカーネル', scale: 'Linux 6.18.32 · Google android17-6.18 GKI r15', body: '本流 Linux 5.10 LTS は 2026 年 12 月 1 日（5.10.276）で保守終了となり、メーカー更新のない 5.10 端末は取り残されます。MindOne は現在、Google 配布そのままの android17-6.18 GKI r15 イメージと 24 個の GKI system_dlkm モジュールで起動し、MindOne 固有のドライバ約 210 個を Kleaf のベンダー／ramdisk モジュールとして読み込んでいます。' },
  },
  {
    name: 'The hardware, described again',
    scale: 'device tree & camera optics, rebuilt from hardware',
    body: 'The manufacturer never published the board description, so the device tree was rebuilt from the compiled DTB on the phone. The 50 MP Sony IMX766 pipeline adds full 50 MP capture, hardware OIS via the 32-bit FPU OIS controller on i2c-4@0x69 (fw 0x5A30), DW9800W autofocus with soft-landing park, and calibrated colour tables.',
    ja: { name: 'ハードウェアとカメラをゼロから記述', scale: 'デバイスツリー復元・50 MP IMX766＆光学 OIS', body: 'メーカー非公開の基板定義は実機の DTB から復元しました。5000 万画素 Sony IMX766 パイプラインは 50 MP フル解像度撮影、i2c-4@0x69（fw 0x5A30）の 32 ビット FPU OIS 制御、DW9800W のソフトランディング付き AF、色較正まで組み込んでいます。' },
  },
  {
    name: 'Open replacements for closed parts',
    scale: '64-bit AIDL HALs, Rust modem helpers & upstream patches',
    body: 'Audio (true dual-speaker stereo unlocked by routing both the bottom aw87339 speaker and the physically wired top earpiece DACL / RCV Mux path, bit-perfect USB-C DAC with Snap-In Case docked OTG support, and Bluetooth HFP/A2DP), sensors, GNSS, camera provider, side power-button fingerprint, AW862xx haptics, LiveDisplay, charging bypass and V4L2 Codec2 video all run through open 64-bit AIDL services with SELinux enforcing. More than 35 fixes discovered during bring-up have been sent upstream to Linux, Android Common Kernel and LineageOS, with five already applied or merged.',
    ja: { name: '閉じた部品をオープンな 64 ビット実装に', scale: '自作 AIDL HAL・Rust モデム補助・本流パッチ還元', body: '音声（純正では底面 aw87339 のみ鳴っていた経路に加え、物理配線されている上部受話スピーカーの DACL / RCV Mux を活かしたステレオ再生、Snap ケース装着 OTG 対応のビットパーフェクト USB-C DAC、Bluetooth 通話）、センサー、GNSS、カメラ、側面電源ボタン指紋、AW862xx 振動、LiveDisplay、バイパス充電、V4L2 Codec2 動画をすべて SELinux enforcing の完全 64 ビット AIDL サービスとして実装しました。開発中に見つけた 35 件以上の修正を Linux・ACK・LineageOS 本流へ送り、すでに 5 件がマージまたは採用されています。' },
  },
  {
    name: 'Newer parts from sister phones',
    scale: 'donor components, extracted locally by whoever builds it',
    body: 'A few proprietary components that cannot be rewritten, such as Mali GPU graphics and media firmware, are extracted locally with SHA-256 verification from newer MediaTek Helio G99 devices (including Samsung Galaxy A07 and Lenovo Tab K11) built for current Android.',
    ja: { name: '同じチップの新しい端末から', scale: 'ドナー部品、ビルド時に SHA-256 検証付きでローカル抽出', body: 'Mali GPU グラフィックスなど書き直せない一部のプロプライエタリ部品は、同じ MediaTek Helio G99 を積む新しい端末（Samsung Galaxy A07 や Lenovo Tab K11 など）からビルド時に SHA-256 検証付きでローカル抽出します。' },
  },
] as const;

export const features = [
  { en: 'Calls, 4G VoLTE & Wi-Fi Calling', ja: '通話・4G VoLTE・Wi-Fi 通話' },
  { en: 'Mobile data & hotspot', ja: 'モバイルデータ・テザリング' },
  { en: 'Wi-Fi', ja: 'Wi-Fi' },
  { en: 'Bluetooth audio & calls', ja: 'Bluetooth 音楽・通話' },
  { en: 'NFC', ja: 'NFC' },
  { en: '50 MP flip camera & OIS', ja: '50 MP 回転カメラ＆OIS' },
  { en: 'Side power-button fingerprint', ja: '側面電源ボタン指紋認証' },
  { en: 'Dual-speaker stereo & bit-perfect USB-C audio', ja: 'デュアルステレオ＆ビットパーフェクト USB-C 音声' },
  { en: '96 Hz AMOLED & LiveDisplay', ja: '96 Hz AMOLED・LiveDisplay' },
  { en: 'GPS / GNSS', ja: 'GPS / GNSS' },
  { en: 'HW video decode & encode', ja: 'ハードウェア動画再生・録画' },
  { en: 'Charging control & deep sleep', ja: '充電制御とディープスリープ' },
  { en: 'USB OTG & WebUSB', ja: 'USB OTG・WebUSB' },
  { en: 'Snap keyboard & DAC case', ja: 'Snap キーボード＆DAC ケース' },
] as const;

export const development = [
  {
    name: 'Signed community releases & streaming A/B OTA',
    body: 'Published on GitHub Releases (starting with lineage-24.0-20261203, vanilla LineageOS 24 with optional MindTheGapps 17) with SLSA build provenance attestations. Install straight from Chrome via the WebUSB installer (including one-click bootloader unlock confirmed with Volume Up), and receive subsequent streaming A/B updates through the phone’s Updater app.',
    ja: { name: '署名済み公開リリースとストリーミング A/B OTA', body: 'GitHub Releases（初回 lineage-24.0-20261203・Vanilla LineageOS 24／任意で MindTheGapps 17）と SLSA ビルド来歴証明つきで公開しています。Chrome の WebUSB インストーラ（音量上キー確認によるブートローダ解除にも対応）から導入でき、以降は端末のアップデーターからストリーミング A/B 更新が届きます。' },
  },
  {
    name: 'Everyday polish',
    body: 'Continuous verification across CTS/VTS compliance, camera tuning, idle battery draw and Bluetooth call audio.',
    ja: { name: '毎日の使い心地', body: 'CTS/VTS 準拠、カメラ画質調整、待機消費電力、Bluetooth 通話品質の継続的な検証と改善。' },
  },
  {
    name: 'Software for the Snap case',
    body: 'Kumi 1.3.1 is published on GitHub: custom Rust firmware, signed A/B updates with anti-rollback, OPSP-1 host pairing, 120-step CS43198 hardware volume, HPLOAD auto-gain, Sound Engine DSP (DC Phase, Vinyl, DSEE, 2×/4× NOS), hardware HOLD lock, live 24-band RTA and LUFS auto-leveling, monochrome AMOLED Android app with 20-language Strip IME, and cross-platform CLI.',
    ja: { name: 'Snap ケースのソフトウェア', body: 'カスタム Rust ファームウェア、アンチロールバック付き署名 A/B 更新、OPSP-1 ホストペアリング、120 段階 CS43198 ハードウェア音量、HPLOAD 自動ゲイン、Sound Engine DSP（DC Phase・Vinyl・DSEE・2×/4× NOS）、物理 HOLD ロック、24 バンド RTA・LUFS 自動レベル調整、20 言語 Strip IME 付きモノクロ AMOLED Android アプリ、クロスプラットフォーム CLI を備えた Kumi 1.3.1 を GitHub で公開しています。' },
  },
  {
    name: 'Staying current',
    body: 'Tracking Google’s monthly GKI security updates and future Android releases, with official LineageOS compatibility as the longer-term goal.',
    ja: { name: 'この先も新しく', body: 'Google の月次 GKI セキュリティ更新と今後の Android リリースに追従し、長期的には LineageOS 公式サポートを目指しています。' },
  },
] as const;

export const repos = [
  {
    name: 'Device tree · lineage-24.0',
    href: 'https://github.com/iasnezhkov/android_device_ikko_mindone',
    body: 'LineageOS 24 / Android 17: own 64-bit AIDL services for dual-speaker stereo & bit-perfect USB-C audio, sensors, GNSS, camera (50 MP IMX766, i2c-4@0x69 OIS, DW9800W AF), fingerprint and vibrator, in-tree V4L2 Codec2 video, Rust modem helpers and ephemeral GCP build pipelines. The lineage-23.2 branch keeps Android 16 on Linux 6.12.',
    ja: { body: 'LineageOS 24 / Android 17。デュアルステレオ＆ビットパーフェクト USB-C 音声、センサー、GNSS、カメラ（50 MP IMX766・i2c-4@0x69 OIS・DW9800W AF）、指紋、バイブレーターの完全 64 ビット自作 AIDL サービス、ツリー内 V4L2 Codec2 動画、Rust モデム補助、GCP ビルドパイプライン。lineage-23.2 ブランチには Linux 6.12 の Android 16 版が残っています。' },
  },
  {
    name: 'Kernel · android17-6.18',
    href: 'https://github.com/iasnezhkov/android_kernel_ikko_mindone',
    body: 'Device modules (including the i2c-4@0x69 OIS controller and DW9800W AF), DTB/DTBO and a Kleaf DDK build over Google’s android17-6.18 GKI core. The previous android16-6.12 line and earlier android14-6.1 port are kept.',
    ja: { body: 'Google の android17-6.18 GKI コアの上に載るデバイスモジュール（i2c-4@0x69 OIS と DW9800W AF を含む）、DTB/DTBO、Kleaf DDK ビルド。以前の android16-6.12 系列と android14-6.1 の移植も残しています。' },
  },
  {
    name: 'Snap Case · Kumi',
    href: 'https://github.com/iasnezhkov/kumi',
    body: 'Custom no_std Rust firmware, verified A/B bootloader with anti-rollback and OPSP-1 pairing, 120-step HW volume, HPLOAD auto-gain, Sound Engine DSP (DC Phase, Vinyl, DSEE, 2×/4× NOS, 24-band RTA, LUFS, two-layer EQ), hardware HOLD lock, open postcard-rpc SDK, cross-platform CLI and no-root Android app + 20-language Strip IME.',
    ja: { body: 'iKKO Snap キーボード＆CS43198 DAC ケース向けのカスタム no_std Rust ファームウェア、アンチロールバック＆OPSP-1 ペアリング付き署名 A/B ブートローダ、120 段階音量・HPLOAD 自動ゲイン・Sound Engine DSP（DC Phase・Vinyl・DSEE・2×/4× NOS・RTA・LUFS・2 層 EQ）、物理 HOLD ロック、postcard-rpc SDK、クロスプラットフォーム CLI、root 不要 Android アプリ＆20 言語 Strip IME。' },
  },
] as const;

export const copy = {
  works:
    'Everything the phone can do works. A 64-bit provider-neutral vSIM RIL bridge is implemented in the device tree, though iKKO’s proprietary vSIM client app cannot be redistributed in the ROM. Note: NFC hardware works, but Google Wallet tap-to-pay and apps requiring strict Play Integrity (DEVICE/STRONG) do not pass on an unlocked bootloader — standard for LineageOS and unlocked custom ROMs, with no Play Integrity spoofing shipped.',
  install:
    'The first public release (lineage-24.0-20261203) and the zero-backend WebUSB browser installer are live below (verified end-to-end from Stock Android 15 to LineageOS 24 + MindTheGapps 17 on Chrome, including bootloader unlock). Subsequent updates stream over Wi-Fi from mindone.nonbiri.dev/updater/lineageos.json.',
  source:
    'The LineageOS 24 device tree, Kumi firmware & app, and published MindOne kernel snapshots are on GitHub under open licences. Proprietary vendor blobs are never stored in Git; the build extracts them locally with SHA-256 verification.',
  ja: {
    works:
      '端末の主要機能はすべて動作します（内蔵 vSIM 向けの 64 ビット RIL ブリッジも実装済みですが、メーカー独自の vSIM アプリは ROM に再配布できないため未同梱です）。なお NFC ハードウェア自体は動作しますが、ブートローダ解除状態では Google ウォレットのタッチ決済や厳格な Play Integrity（DEVICE／STRONG）を要求するアプリは利用できません（公式 LineageOS と同様で、偽装パッチは同梱していません）。',
    install:
      '初回の公開リリース（lineage-24.0-20261203）とブラウザ完結の WebUSB インストーラを下のページで公開しています（Chrome でブートローダ解除から純正 Android 15 → LineageOS 24＋MindTheGapps 17 まで全手順を実機検証済み）。以降の更新は mindone.nonbiri.dev/updater/lineageos.json から Wi-Fi 経由でストリーミング配信されます。',
    source:
      'LineageOS 24 デバイスツリー、Kumi ファームウェア＆アプリ、公開済みの MindOne カーネルスナップショットを GitHub で公開しています。プロプライエタリなベンダーファイルはリポジトリに含めず、ビルド時に SHA-256 検証付きでローカル抽出します。',
  },
} as const;
