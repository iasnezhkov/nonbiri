export const updated = new Date('2026-11-26');

export const caseLinks = {
  repo: 'https://github.com/iasnezhkov/kumi',
  releases: 'https://github.com/iasnezhkov/kumi/releases',
  latestRelease: 'https://github.com/iasnezhkov/kumi/releases/tag/v1.0.1',
} as const;

export const caseInfo = {
  name: 'Kumi — Snap Case',
  blurb:
    'Source-available Rust firmware, Android companion app, browser WebUSB configurator and hardware SDK for the iKKO MindOne Snap keyboard and CS43198 DAC case.',
  tagline: 'Custom Rust firmware, studio DSP and hardware SDK for the iKKO Snap keyboard & DAC case.',
  summary:
    'The iKKO Snap Case adds a physical QWERTY keyboard and a Cirrus Logic CS43198 Hi-Fi DAC to the MindOne, powered by a SpaceTouch SPV5048 RISC-V chip. Its factory firmware resets sound settings on sleep and locks out custom key layers. Kumi replaces it with source-available Rust firmware, dual A/B slots, a 10-band parametric EQ, and a documented control protocol — with a full backup so you can return to stock at any time.',
  statementTitle:
    'One documented protocol from the silicon up: Android app, desktop CLI, browser WebUSB and a reusable Rust SDK.',
  statement:
    'Every hardware path — the SPV5048 RISC-V core, CS43198 I2C control, asynchronous UAC2 audio up to 384 kHz and DSD256, 4 MiB flash A/B slots, and the UART protocol to the separate keyboard MCU — was worked out on real hardware and documented so other owners and researchers can keep improving the case or build their own non-commercial tools.',
  ja: {
    blurb:
      'iKKO MindOne Snap キーボード・CS43198 DAC ケース向けのソース公開 Rust ファームウェア「Kumi」、Android アプリ、WebUSB 設定ツール、ハードウェア SDK。',
    tagline: 'iKKO Snap キーボード＆DAC ケースのためのカスタム Rust ファームウェアと SDK。',
    summary:
      'iKKO Snap ケースは MindOne に物理 QWERTY キーボードと Cirrus Logic CS43198 Hi-Fi DAC を追加する拡張ケースです。出荷時ファームウェアはスリープのたびに音設定が消え、キーのカスタマイズも制限されています。Kumi はこれをソース公開の Rust ファームウェアに置き換え、A/B スロット、10 バンド EQ、キーレイヤー、そしていつでも純正へ戻せる完全バックアップを提供します。',
    statementTitle:
      'チップの層から一つのプロトコルで：Android アプリ、CLI、ブラウザ WebUSB、再利用できる Rust SDK。',
    statement:
      'SPV5048 RISC-V コア、CS43198 DAC、最大 384 kHz / DSD256 の非同期 UAC2 オーディオ、4 MiB フラッシュの A/B 起動、独立キーボード MCU との UART 通信まで実機で解析して公開しています。個人での活用や研究、非商用の独自ツール開発の土台として利用できます。',
  },
} as const;

export const caseLicense = {
  spdx: 'PolyForm-Noncommercial-1.0.0',
  name: 'PolyForm Noncommercial License 1.0.0',
  url: 'https://polyformproject.org/licenses/noncommercial/1.0.0/',
  email: 'iasnezhkov@nonbiri.dev',
  summary:
    'Kumi firmware, the Snap Case Android app, the Rust SDK, the WebUSB configurator and hardware documentation are source-available under the PolyForm Noncommercial License 1.0.0. Free for personal, hobbyist, educational and non-commercial research use; use in commercial products or commercial offerings is not permitted.',
  collaboration:
    'Interested in commercial licensing, OEM integration, custom hardware/firmware work or collaboration? Get in touch directly.',
  ja: {
    name: 'PolyForm Noncommercial License 1.0.0',
    summary:
      'Kumi ファームウェア、Snap Case Android アプリ、Rust SDK、WebUSB 設定ツールおよびハードウェア資料は PolyForm Noncommercial License 1.0.0 のもとでソース公開しています。個人利用・趣味・教育・非商用の研究目的では自由に利用できますが、商用製品や商用サービスへの組み込みは許可されていません。',
    collaboration:
      '商用ライセンス、OEM 統合、協業やご相談については、直接ご連絡ください。',
  },
} as const;

export const caseOverview = [
  {
    title: 'Kumi 1.0.1',
    note: 'Published on GitHub with signed firmware, no-root Android app + Strip IME, dual A/B slots and ~99.5% WFI idle.',
    ja: { title: 'Kumi 1.0.1', note: 'GitHub で公開中。署名済みファームウェア、root 不要 Android アプリ＆Strip IME、A/B スロット、WFI 待機約 99.5%。' },
  },
  {
    title: '384 kHz · DSD256 · 16 EQ presets',
    note: 'CS43198 DAC, 10-band EQ, ISO 226 dynamic loudness, crossfeed, stereo VU meters, DC + 1 kHz AC impedance.',
    ja: { title: '384 kHz · DSD256 · 16 種 EQ', note: 'CS43198 DAC、10 バンド EQ、ISO 226 動的ラウドネス、クロスフィード、VU メーター、DC＋AC 計測。' },
  },
  {
    title: '100% reversible',
    note: 'Full 4 MiB factory flash backup verified twice before a single byte is written.',
    ja: { title: 'いつでも純正へ復元可能', note: '書き込み前に 4 MiB 全領域を二重検証でバックアップします。' },
  },
] as const;

export const powerOptimizations = [
  {
    name: '4-tier workload DVFS (30–360 MHz)',
    scale: '30 / 90 / 180 / 360 MHz + 1.4 V external DC-DC',
    body: 'Drops to 30 MHz during USB suspend, idles and plays bit-perfect 44.1–48 kHz PCM at 90 MHz, steps to 180 MHz for DSP ≤ 96 kHz / DoP / 88.2–192 kHz, and only clocks 360 MHz for high-rate DSP or 352.8–384 kHz / Native DSD.',
    ja: {
      name: '4 段階の負荷連動 DVFS（30–360 MHz）',
      scale: '30 / 90 / 180 / 360 MHz ＋ 外部 1.4 V DC-DC',
      body: 'USB サスペンド時は 30 MHz、待機時と 44.1–48 kHz ビットパーフェクト再生時は 90 MHz、96 kHz 以下の DSP や DoP は 180 MHz、高レート DSP や DSD256 のみ 360 MHz へ自動切替します。',
    },
  },
  {
    name: '99.5% PLIC WFI idle sleep',
    scale: 'Interrupt-driven wakeups · zero busy polling',
    body: 'Between USB and UART events, the Andes D25F core sleeps in hardware WFI (~99.5% measured live on hardware), waking only on PLIC timer/USB/UART interrupts with L1 I-cache and hot loop pinned in zero-wait-state ILM.',
    ja: {
      name: '約 99.5% の PLIC WFI 待機スリープ',
      scale: '割り込み駆動 · 無駄なポーリングなし',
      body: 'USB・UART イベントの間は Andes D25F コアがハードウェア WFI で休止（実機実測約 99.5%）。ホットループをゼロウェイト ILM に配置し、必要な割り込み時だけ瞬間復帰します。',
    },
  },
  {
    name: 'Deep DAC & I2S clock shutdown',
    scale: 'CS43198 RCO sleep + CMU_CLKEN0 gating + 1 Vrms LV',
    body: 'When no music is playing, Kumi puts the CS43198 into RCO deep sleep, cuts analog rails and audio PLL, gates off the SPV5048 I2S clock block, and uses the true 1 Vrms low-gain output stage (HP_OUT_CTL_1 = 0x11) in Battery Saver mode.',
    ja: {
      name: 'DAC と I2S の完全停止＆1 Vrms 低ゲイン',
      scale: 'CS43198 RCO スリープ ＋ I2S クロック遮断 ＋ 1 Vrms LV',
      body: '無音時は CS43198 を RCO ディープスリープへ移行し、アナログ電源・Audio PLL・SPV5048 の I2S クロックを遮断。省電力モードでは 1 Vrms 低ゲイン出力段で効率よく駆動します。',
    },
  },
  {
    name: 'One everyday firmware + optional lab build',
    scale: 'Everyday ("slot") vs Lab ("slot-lab")',
    body: 'Everyone runs one everyday firmware with full audio, keyboard, telemetry, crash logs and timed read-only diagnostics (`dev/unlock` + `dev/peek`) right from the app. Raw MMIO writes (`poke`), raw I2C and audio bench stay locked out unless you explicitly flash the `--features lab` build or boot an ELF in RAM.',
    ja: {
      name: '単一の常用ファームウェア＋開発向け Lab ビルド',
      scale: '常用版（"slot"）vs 研究用（"slot-lab"）',
      body: '普段使いは 1 本の常用ファームウェアで完結し、全機能に加えて安全な読み取り診断（テレメトリ・クラッシュ記録・時間制限付き `dev/peek`）をアプリから使えます。生のレジスタ書き込みや I2C 直接操作は、明示的に Lab 版を入れるか RAM 起動したときだけ解禁されます。',
    },
  },
] as const;

export const comparison = [
  {
    feature: 'Settings after sleep',
    stock: 'Lost every time the case sleeps after 3 minutes.',
    kumi: 'Saved in a power-fail-safe flash journal and restored automatically on wake.',
    ja: {
      feature: 'スリープ後の設定保持',
      stock: '3 分間の無操作スリープで音声設定がリセットされます。',
      kumi: '停電耐性のあるフラッシュジャーナルに保存され、復帰時に自動適用されます。',
    },
  },
  {
    feature: 'Equalizer & DSP',
    stock: 'No companion app or user-facing audio controls.',
    kumi: '10-band RV32F parametric EQ, 16 presets (Harman Target, ISO 226, genres…), volume-adaptive ISO 226 dynamic loudness, crossfeed, soft limiter, L/R swap, live stereo VU meters and volume limit.',
    ja: {
      feature: 'イコライザーと DSP',
      stock: '公式アプリやユーザー向けの音質設定手段がありません。',
      kumi: '10 バンド RV32F EQ、16 種のプリセット、音量連動 ISO 226 ラウドネス、クロスフィード、リミッター、左右入替、VU メーター、音量上限。',
    },
  },
  {
    feature: 'Headphone diagnostics',
    stock: 'None.',
    kumi: 'CS43198 HPLOAD DC + 1 kHz AC impedance measurement, L / R / Phase 1 kHz test tones, Class-H power modes (including 1 Vrms low-gain LV) and Line-Out.',
    ja: {
      feature: 'ヘッドホン診断',
      stock: 'なし。',
      kumi: 'CS43198 による DC＋1 kHz AC インピーダンス計測、左右・位相テストトーン、Class-H 出力切替（1 Vrms 低ゲイン対応）、ライン出力。',
    },
  },
  {
    feature: 'Keyboard customization',
    stock: 'Fixed matrix; remapping requires an Android Accessibility workaround.',
    kumi: '4 layers, Tap/Hold keys, sticky modifiers, Caps Word, 8 key combos (chords), HID mouse keys, 8 × 16-step macros and 9 case hotkeys inside the case — works on phone and PC.',
    ja: {
      feature: 'キーボードのカスタマイズ',
      stock: '固定配列。変更には Android のユーザー補助機能が必要です。',
      kumi: '4 レイヤー、タップ／長押し、ワンショット修飾、Caps Word、8 スロットのコンボ、HID マウスキー、8 マクロ、9 ケースホットキーをケース内で処理。',
    },
  },
  {
    feature: 'Power efficiency',
    stock: 'Fixed clock and unoptimized busy loop.',
    kumi: '4-tier 30/90/180/360 MHz DVFS, 1.4 V DC-DC, ~99.5% WFI idle sleep, deep DAC & I2S shutdown, auto-UAC on jack, and optional stay-awake while USB is active.',
    ja: {
      feature: '省電力・効率',
      stock: '固定クロックと最適化されていない待機動作。',
      kumi: '4 段階 30–360 MHz DVFS、1.4 V DC-DC、約 99.5% WFI 待機、無音時の DAC・I2S 停止、ジャック連動 UAC、USB アクティブ時スリープ抑止オプション。',
    },
  },
  {
    feature: 'Updates & safety',
    stock: 'Windows vendor tool; single image.',
    kumi: 'Ed25519-signed A/B updates from Android or CLI, 30 s auto-confirm, hardware watchdog and full return to stock.',
    ja: {
      feature: '更新と安全性',
      stock: 'Windows 専用ツール、単一イメージ。',
      kumi: 'Ed25519 署名付き A/B 更新、30 秒自動確認・ロールバック、ウォッチドッグ、純正ファームウェアへの復元。',
    },
  },
] as const;

export const browserMatrix = [
  {
    env: 'Kumi firmware · Desktop Chrome / Edge / Brave',
    state: 'works',
    mark: '●',
    note: 'Full live WebUSB configurator right on this page (audio, EQ presets, DSP, impedance, keys, telemetry). Connect via the case’s phone-facing USB-C plug using a female USB-C adapter or USB hub.',
    ja: {
      env: 'Kumi · PC 版 Chrome / Edge / Brave',
      note: 'このページからそのまま WebUSB で設定できます（音質・EQ・DSP・インピーダンス・キー・テレメトリ）。ケース底面ではなく、スマホに挿す側の USB-C プラグを変換アダプタやハブ経由で PC に接続してください。',
    },
  },
  {
    env: 'Kumi firmware · Android Chrome (on MindOne)',
    state: 'works',
    mark: '●',
    note: 'Works directly in Chrome on the phone over WebUSB with no root and no app needed — Kumi exposes a dedicated vendor interface (FF/4B/01) with WebUSB & MS OS 2.0 descriptors.',
    ja: {
      env: 'Kumi · Android 版 Chrome（MindOne 本体）',
      note: 'MindOne 上の Chrome から WebUSB で直接操作できます（root 不要・アプリ不要）。Kumi は専用のベンダーインターフェース（FF/4B/01）を公開しています。',
    },
  },
  {
    env: 'Stock firmware · Android phone (first install)',
    state: 'partial',
    mark: '◐',
    note: 'Android browsers do not support WebHID, so stock firmware cannot be flashed from a phone browser. Use the Snap Case Android app — it uses standard Android USB Host with no root, backs up the factory flash, and installs Kumi in ~3 minutes.',
    ja: {
      env: '純正ファームウェア · MindOne 本体（初回導入）',
      note: 'Android ブラウザは WebHID に非対応のため、ブラウザからは純正ファームウェアを書き換えられません。Snap Case Android アプリを使えば、root 不要で純正の完全バックアップから Kumi の導入まで約 3 分で完了します。',
    },
  },
  {
    env: 'Stock firmware · Desktop computer',
    state: 'partial',
    mark: '◐',
    note: 'Use the `kumi` CLI (`kumi --usb brom backup` / `install`) connected to the phone-facing USB-C plug via a USB hub or female USB-C adapter. Safari and Firefox do not support WebUSB.',
    ja: {
      env: '純正ファームウェア · PC',
      note: '電話側 USB-C プラグを変換アダプタや USB ハブ経由で PC につなぎ、`kumi` CLI でバックアップと導入ができます。なお Safari / Firefox は WebUSB 非対応です。',
    },
  },
] as const;

export const hardwareBlocks = [
  {
    label: 'Controller',
    value: 'SpaceTouch SPV5048 (Andes D25F RV32IMCF, 360 MHz Core PLL, DVFS 30/90/180/360 MHz, external 1.4 V DC-DC, ~99.5% PLIC WFI idle)',
    ja: {
      label: 'コントローラ',
      value: 'SpaceTouch SPV5048（Andes D25F RV32IMCF、360 MHz Core PLL、DVFS 30/90/180/360 MHz、外部 1.4 V DC-DC、WFI 待機約 99.5%）',
    },
  },
  {
    label: 'Memory map',
    value: '64 KiB ILM at 0x0000_0000 (hot loop & DSP) · 256 KiB DLM at 0x0010_0000 (data/stack) · 256 KiB RT40 SRAM at 0x4000_0000 · Flash XIP at 0x4800_0000',
    ja: {
      label: 'メモリ構成',
      value: 'ILM 64 KiB (0x0000_0000) · DLM 256 KiB (0x0010_0000) · RT40 SRAM 256 KiB (0x4000_0000) · フラッシュ XIP (0x4800_0000)',
    },
  },
  {
    label: 'Flash A/B map',
    value: '4 MiB GigaDevice NOR (JEDEC C8 65 16): stage0 (0x000000) · boot journal (0x010000) · Slot A (0x040000, 1 MiB) · Slot B (0x140000, 1 MiB) · crash log (0x240000) · preserved stock copy (0x300000) · settings journal (0x3E0000)',
    ja: {
      label: 'フラッシュ構成',
      value: '4 MiB GigaDevice NOR（C8 65 16）：stage0 · ブートジャーナル · Slot A / B 各 1 MiB · クラッシュログ · 純正退避領域 · 設定ジャーナル',
    },
  },
  {
    label: 'Audio DAC',
    value: 'Cirrus Logic CS43198 on I2C0 at 0x33 (ID 43 19 80; 0x31 absent), I2S0 + DMA ch2, async UAC2 44.1–384 kHz (16/24/32-bit), DoP64/128, Native DSD64/128/256, LRADC0 jack sense',
    ja: {
      label: 'オーディオ DAC',
      value: 'Cirrus Logic CS43198（I2C0 0x33）、I2S0 + DMA ch2、非同期 UAC2 44.1–384 kHz、DoP64/128、Native DSD64/128/256、LRADC0 ジャック検出',
    },
  },
  {
    label: 'USB interfaces',
    value: 'MUSB High Speed (480 Mb/s) VID:PID 1209:0001 — combined HID keyboard + consumer + 3-button mouse/wheel (Report IDs 1–3), UAC2 audio (auto-enabled on jack), vendor postcard-rpc (class FF / subclass 4B / proto 01, bulk 0x03 OUT / 0x82 IN) + MS OS 2.0 WinUSB & WebUSB BOS',
    ja: {
      label: 'USB 構成',
      value: 'MUSB High Speed（1209:0001）— HID キーボード＋コンシューマ＋マウス複合、UAC2 オーディオ、ベンダー postcard-rpc（FF/4B/01、Bulk 0x03/0x82）+ MS OS 2.0 / WebUSB',
    },
  },
  {
    label: 'Keyboard MCU',
    value: 'Separate unidentified matrix MCU speaking 0x4B framed packets over UART (relayed HID reports cmd 0x64 + media/status queries); immutable SPV5048 Boot ROM service mode 0666:0888 (512-byte BUXX protocol)',
    ja: {
      label: 'キーボード MCU',
      value: '独立 MCU が UART 経由で 0x4B フレーム（HID レポート等）を送信。SPV5048 側の不変 Boot ROM サービスモード（0666:0888）が常に復旧口になります。',
    },
  },
  {
    label: 'USB-C ports',
    value: 'Phone-facing male USB-C plug carries full SPV5048 USB 2.0 data + power. Bottom USB-C port is charging-only (500 mAh battery / phone PD pass-through; no SPV5048 data lines).',
    ja: {
      label: 'USB-C 端子',
      value: 'スマホへ挿す上部のオス USB-C が SPV5048 のデータ＆給電ライン。底面 USB-C は充電専用（500 mAh バッテリー／スマホ給電用）で PC とデータ通信しません。',
    },
  },
] as const;

export const sdkCrates = [
  {
    name: 'kumi-icd',
    scale: 'no_std · postcard-rpc schema',
    body: 'Single source of truth for all 45 RPC endpoints, 4 event topics, data structures, validation limits, and packet framing shared across firmware, host tools and web clients.',
    ja: {
      name: 'kumi-icd',
      scale: 'no_std · postcard-rpc スキーマ',
      body: '45 個の RPC エンドポイント、4 種のイベントトピック、型定義、バリデーション境界を一つに集約した共通プロトコルクレート。',
    },
  },
  {
    name: 'kumi-client',
    scale: 'Rust SDK · libusb / adb / virtual case',
    body: 'Typed Rust client for every Kumi capability: audio, parametric EQ, keymap, telemetry, live event stream, and Ed25519-signed A/B updates — plus an in-process virtual case for offline testing.',
    ja: {
      name: 'kumi-client',
      scale: 'Rust SDK · libusb / adb / 仮想ケース',
      body: '音声・EQ・キーマップ・テレメトリ・イベント購読・A/B 更新を型安全に呼べるクライアント。ハードウェアなしでテストできる仮想ケース付き。',
    },
  },
  {
    name: 'kumi-flasher & kumi-buxx',
    scale: 'Pure Rust · zero JNI',
    body: 'Immutable boot ROM protocol (0666:0888), double-verified 4 MiB flash backup, power-fail-resumable install plans, and bit-for-bit return to factory firmware.',
    ja: {
      name: 'kumi-flasher & kumi-buxx',
      scale: '純 Rust · JNI 非依存',
      body: 'Boot ROM プロトコル（0666:0888）、4 MiB 二重検証バックアップ、中断再開できる導入プラン、純正ファームウェアへの完全復元ロジック。',
    },
  },
  {
    name: 'kumi-jni & WebUSB',
    scale: 'Android cdylib + browser protocol',
    body: 'Builds libkumi_jni.so with a pinned JSON contract (contract.json) for Android apps, while the vendor FF/4B/01 bulk interface lets any Chromium web app talk directly to the case with zero drivers.',
    ja: {
      name: 'kumi-jni & WebUSB',
      scale: 'Android ネイティブ + ブラウザ通信',
      body: 'JSON 契約（contract.json）で検証された Android 向けライブラリと、ドライバ不要でブラウザから直接制御できる WebUSB インターフェース。',
    },
  },
] as const;
