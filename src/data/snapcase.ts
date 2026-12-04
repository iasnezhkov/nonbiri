export const updated = new Date('2026-12-04');

export const caseLinks = {
  repo: 'https://github.com/iasnezhkov/kumi',
  releases: 'https://github.com/iasnezhkov/kumi/releases',
  latestRelease: 'https://github.com/iasnezhkov/kumi/releases/latest',
} as const;

export const caseInfo = {
  name: 'Kumi — Snap Case',
  blurb:
    'Source-available Rust firmware, Android companion app, browser WebUSB configurator and hardware SDK for the iKKO MindOne Snap keyboard and CS43198 DAC case.',
  tagline: 'Custom Rust firmware, studio DSP and hardware SDK for the iKKO Snap keyboard & DAC case.',
  summary:
    'The iKKO Snap Case adds a physical QWERTY keyboard and a Cirrus Logic CS43198 Hi-Fi DAC to the MindOne, powered by a SpaceTouch SPV5048 RISC-V chip. Stock V0.1 firmware shipped with no companion app or user-facing configuration (reverse-engineering the image also revealed its RAM-only DAC settings reset after 3 minutes of sleep). Kumi 1.3.1 replaces it with source-available Rust firmware, signed A/B slots with anti-rollback, 120-step CS43198 hardware volume, HPLOAD auto-gain, Sound Engine DSP, two-layer parametric EQ, hardware HOLD lock, OPSP-1 host pairing, and a documented control protocol, with a full backup so you can return to stock at any time.',
  statementTitle:
    'One documented protocol from the silicon up: Android app, desktop CLI, browser WebUSB and a reusable Rust SDK.',
  statement:
    'Every hardware path — the SPV5048 RISC-V core, CS43198 I2C control, asynchronous UAC2 audio up to 384 kHz and DSD256, 4 MiB flash A/B slots, and the UART protocol to the separate keyboard MCU — was worked out on real hardware and documented so other owners and researchers can keep improving the case or build their own non-commercial tools.',
  ja: {
    blurb:
      'iKKO MindOne Snap キーボード・CS43198 DAC ケース向けのソース公開 Rust ファームウェア「Kumi」、Android アプリ、WebUSB 設定ツール、ハードウェア SDK。',
    tagline: 'iKKO Snap キーボード＆DAC ケースのためのカスタム Rust ファームウェアと SDK。',
    summary:
      'iKKO Snap ケースは MindOne に物理 QWERTY キーボードと Cirrus Logic CS43198 Hi-Fi DAC を追加する拡張ケースです（制御 MCU は SpaceTouch SPV5048 RISC-V）。純正 V0.1 ファームウェアには専用アプリやユーザー向け設定手段がなく、ファームウェア解析でも RAM 上の DAC 設定が 3 分のスリープで初期化されることが確認されました。Kumi 1.3.1 はこれをソース公開の Rust ファームウェアに置き換え、アンチロールバック付き署名 A/B スロット、120 段階 CS43198 ハードウェア音量、HPLOAD 自動ゲイン、Sound Engine DSP、2 層 EQ、物理 HOLD ロック、OPSP-1 ホストペアリング、そしていつでも純正へ戻せる完全バックアップを提供します。',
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
    'Kumi firmware, the Kumi Android app, the Rust SDK, the WebUSB configurator and hardware documentation are source-available under the PolyForm Noncommercial License 1.0.0. Free for personal, hobbyist, educational and non-commercial research use; use in commercial products or commercial offerings is not permitted.',
  collaboration:
    'Interested in commercial licensing, OEM integration, custom hardware/firmware work or collaboration? Get in touch directly.',
  ja: {
    name: 'PolyForm Noncommercial License 1.0.0',
    summary:
      'Kumi ファームウェア、Kumi Android アプリ、Rust SDK、WebUSB 設定ツールおよびハードウェア資料は PolyForm Noncommercial License 1.0.0 のもとでソース公開しています。個人利用・趣味・教育・非商用の研究目的では自由に利用できますが、商用製品や商用サービスへの組み込みは許可されていません。',
    collaboration:
      '商用ライセンス、OEM 統合、協業やご相談については、直接ご連絡ください。',
  },
} as const;

export const caseOverview = [
  {
    title: 'Kumi 1.3.1',
    note: 'Signed A/B firmware with anti-rollback, OPSP-1 host pairing & hardware HOLD lock, monochrome AMOLED Android app (13 UI / 20 Strip IME languages), and cross-platform CLI.',
    ja: { title: 'Kumi 1.3.1', note: 'アンチロールバック付き署名 A/B ファームウェア、OPSP-1 ペアリング＆物理 HOLD ロック、モノクロ AMOLED Android アプリ（13 言語 UI・20 言語 Strip IME）、クロスプラットフォーム CLI。' },
  },
  {
    title: '384 kHz · DSD256 · Sound Engine & RTA',
    note: 'CS43198 DAC with 120-step HW volume, HPLOAD auto-gain, Sound Engine DSP (DC Phase, Vinyl, DSEE, 2×/4× NOS), two-layer EQ, live 24-band RTA, and LUFS Auto-Level.',
    ja: { title: '384 kHz · DSD256 · Sound Engine＆RTA', note: '120 段階ハードウェア音量、HPLOAD 自動ゲイン、Sound Engine DSP（DC Phase・Vinyl・DSEE・2×/4× NOS）、2 層 EQ、24 バンド RTA、LUFS 自動レベル調整。' },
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
    name: 'Hardened release slots + separate lab build',
    scale: 'Production ("slot") vs Lab ("slot-lab") · anti-rollback',
    body: 'Production slots expose only safe telemetry and crash logs: dev/unlock, dev/peek, dev/fault, dev/poke, raw I2C and UART mirroring stay disabled (Unsupported). Monotonic generation anti-rollback and FLAG_LAB separation block downgrades or lab images on release bootloaders, and entering BootROM service mode requires holding Shift + Backspace on the case keyboard for 2 s.',
    ja: {
      name: '常用スロットの保護と研究用 Lab ビルドの分離',
      scale: '常用版（"slot"）vs 研究用（"slot-lab"）· アンチロールバック',
      body: '常用スロットでは安全なテレメトリとクラッシュ記録のみを公開し、dev/unlock・dev/peek・dev/fault・dev/poke・生 I2C・UART ミラーリングは完全に無効化（Unsupported）。世代番号のアンチロールバックと FLAG_LAB 分離でダウングレードや Lab イメージを防ぎ、BootROM サービスモード移行にはケース本体キーボードで Shift + Backspace の 2 秒長押しが必要です。',
    },
  },
] as const;

export const comparison = [
  {
    feature: 'Settings after sleep',
    stock: 'No companion app or user config out of the box; firmware teardown shows RAM-only DAC settings reset after 3 minutes of sleep.',
    kumi: 'Saved in a power-fail-safe flash journal and restored automatically on wake.',
    ja: {
      feature: 'スリープ後の設定保持',
      stock: '専用アプリやユーザー向け設定手段なし（解析では RAM 上の DAC 設定が 3 分の無操作スリープで初期化）。',
      kumi: '停電耐性のあるフラッシュジャーナルに保存され、復帰時に自動適用されます。',
    },
  },
  {
    feature: 'Equalizer & DSP',
    stock: 'No companion app or user-facing audio controls.',
    kumi: '120-step CS43198 hardware volume (-60..0 dB, 0.5 dB steps), Sound Engine DSP (DC Phase Linearizer, Vinyl Processor, Classic DSEE, 2×/4× PCM NOS oversampling), two-layer RV32F EQ (AutoEQ base + 10-band PEQ with 16 presets + 5-band Tone), sound mode presets (Direct, Hi-Fi NOS, Walkman, Commute + 3 snapshots), live 24-band RTA, LUFS Auto-Level, ISO 226 loudness, Subsonic HPF, Mono-Bass, crossfeed and soft limiter.',
    ja: {
      feature: 'イコライザーと DSP',
      stock: '公式アプリやユーザー向けの音質設定手段がありません。',
      kumi: '120 段階 CS43198 ハードウェア音量（-60〜0 dB・0.5 dB 刻み）、Sound Engine DSP（DC Phase・Vinyl・Classic DSEE・2×/4× NOS オーバーサンプリング）、2 層 RV32F EQ（AutoEQ＋10 バンド PEQ＋5 バンド Tone）、サウンドモード（Direct・Hi-Fi NOS・Walkman・Commute＋3 保存）、24 バンド RTA、LUFS 自動レベル調整、ISO 226、サブソニック、モノベース、クロスフィード、リミッター。',
    },
  },
  {
    feature: 'Headphone diagnostics',
    stock: 'None.',
    kumi: 'CS43198 HPLOAD DC + 1 kHz AC auto-impedance measurement with automatic Class-H auto-gain (1 Vrms LV / Adaptive HV / 2 Vrms HV), monotonic hearing-safety caps, per-tier volume memory & auto-EQ switching, instant 24 ms unplug auto-pause, L/R/Phase test tones and fixed 2 Vrms Line-Out.',
    ja: {
      feature: 'ヘッドホン診断',
      stock: 'なし。',
      kumi: 'CS43198 HPLOAD による DC＋1 kHz AC 自動インピーダンス計測、Class-H 自動ゲイン（1 Vrms LV / Adaptive HV / 2 Vrms HV）、聴覚保護の上限・帯域別音量記憶＆自動 EQ 切替、プラグ抜去時の即時 24 ms 自動一時停止、左右・位相テストトーン、固定 2 Vrms ライン出力。',
    },
  },
  {
    feature: 'Keyboard customization',
    stock: 'Fixed matrix; remapping requires an Android Accessibility workaround.',
    kumi: '4 layers, Tap/Hold keys, sticky modifiers, Caps Word, 8 key combos, HID mouse keys, 8 × 16-step macros, hardware HOLD / Pocket Lock (LAlt + Enter without waking screen), hardware volume & double-tap media gestures (works screen-off & on PC), and opt-in automatic switch to 20-language Kumi Strip IME on case attach/detach.',
    ja: {
      feature: 'キーボードのカスタマイズ',
      stock: '固定配列。変更には Android のユーザー補助機能が必要です。',
      kumi: '4 レイヤー、タップ／長押し、ワンショット修飾、Caps Word、8 コンボ、HID マウスキー、8 マクロ、画面を起こさない物理 HOLD ポケットロック（LAlt + Enter）、ハードウェア音量＆2 回押しメディア操作（画面オフ・PC 対応）、ケース着脱に連動する 20 言語 Kumi Strip IME 自動切替（オプトイン）。',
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
    kumi: 'Ed25519-signed A/B updates with monotonic anti-rollback, OPSP-1 Ed25519 host pairing (up to 4 hosts), trial rollback settings preservation, release-locked dev endpoints, hardware Shift + Backspace BootROM guard, emergency keymap passthrough, cross-platform CLI archives (Linux/macOS/Windows) and full return to stock.',
    ja: {
      feature: '更新と安全性',
      stock: 'Windows 専用ツール、単一イメージ。',
      kumi: 'アンチロールバック付き Ed25519 署名 A/B 更新、OPSP-1 ホストペアリング（最大 4 台）、ロールバック時の設定保護、常用スロットでの dev 機能遮断、Shift + Backspace 長押し BootROM 保護、緊急パススルー、Linux/macOS/Windows 向け CLI、純正復元。',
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
    note: 'Works directly in Chrome on the phone over WebUSB with no root and no app needed — Kumi exposes a dedicated vendor interface (FF/4B/01) with MS OS 2.0 WinUSB descriptors (WebUSB landing-page BOS is opt-in via --features webusb).',
    ja: {
      env: 'Kumi · Android 版 Chrome（MindOne 本体）',
      note: 'MindOne 上の Chrome から WebUSB で直接操作できます（root 不要・アプリ不要）。Kumi は MS OS 2.0 WinUSB 対応の専用ベンダーインターフェース（FF/4B/01）を公開しています（WebUSB BOS 通知は安全のため --features webusb のオプトイン）。',
    },
  },
  {
    env: 'Stock firmware · Android phone (first install)',
    state: 'partial',
    mark: '◐',
    note: 'Android browsers do not support WebHID, so stock firmware cannot be flashed from a phone browser. Use the Kumi Android app — it uses standard Android USB Host with no root, backs up the factory flash, and installs Kumi in ~3 minutes.',
    ja: {
      env: '純正ファームウェア · MindOne 本体（初回導入）',
      note: 'Android ブラウザは WebHID に非対応のため、ブラウザからは純正ファームウェアを書き換えられません。Kumi Android アプリを使えば、root 不要で純正の完全バックアップから Kumi の導入まで約 3 分で完了します。',
    },
  },
  {
    env: 'Stock firmware · Desktop computer',
    state: 'partial',
    mark: '◐',
    note: 'Use the kumi CLI (kumi --usb brom backup / install) connected to the phone-facing USB-C plug via a USB hub or female USB-C adapter. Safari and Firefox do not support WebUSB.',
    ja: {
      env: '純正ファームウェア · PC',
      note: '電話側 USB-C プラグを変換アダプタや USB ハブ経由で PC につなぎ、kumi CLI でバックアップと導入ができます。なお Safari / Firefox は WebUSB 非対応です。',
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
    value: 'MUSB High Speed (480 Mb/s) VID:PID 1209:0001 — combined HID keyboard + consumer + optional 3-button mouse/wheel (Report IDs 1–3), UAC2 audio (auto-enabled on jack), vendor postcard-rpc (class FF / subclass 4B / proto 01, bulk 0x03 OUT / 0x82 IN) + MS OS 2.0 WinUSB (opt-in WebUSB BOS), keyed SipHash-2-4 serial',
    ja: {
      label: 'USB 構成',
      value: 'MUSB High Speed（1209:0001）— HID キーボード＋コンシューマ＋マウス複合、UAC2 オーディオ、ベンダー postcard-rpc（FF/4B/01、Bulk 0x03/0x82）+ MS OS 2.0 WinUSB（WebUSB BOS はオプトイン）、鍵付き SipHash-2-4 シリアル',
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
    body: 'Single source of truth for all 74 RPC endpoints (+ ping and bidirectional v2 compatibility paths), 4 event topics, data structures, validation limits, and packet framing shared across firmware, host tools and web clients.',
    ja: {
      name: 'kumi-icd',
      scale: 'no_std · postcard-rpc スキーマ',
      body: '74 個の RPC エンドポイント（＋ping と双方向 v2 互換パス）、4 種のイベントトピック、型定義、バリデーション境界を一つに集約した共通プロトコルクレート。',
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
