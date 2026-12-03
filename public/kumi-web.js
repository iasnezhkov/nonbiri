// SPDX-FileCopyrightText: 2026 Ilia Snezhkov
// SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
(function () {
  'use strict';

  const VID = 0x1209;
  const PID = 0x0001;
  const CLS = 0xff;
  const SUB = 0x4b;
  const PROTO = 0x01;

  const KEYS = {
    'device/info':          { req: '3d5a1266f1947c1a', resp: '09a94c8e0adea019' },
    'system/telemetry':     { req: '992348f60bdfac89', resp: 'b1d82c38ee5173f7' },
    'system/slots':         { req: 'a7d9a1e33cbf5fcf', resp: 'f94fad241e4dd305' },
    'system/confirm':       { req: 'a46df0824ee18aea', resp: 'f2a759bdb01a9634' },
    'audio/status':         { req: '31d7818016195545', resp: '56748b5b0c198131' },
    'audio/output/get':     { req: '052208f02b08bb01', resp: '7db407db886c9d01' },
    'audio/output/set':     { req: '0153be669b921984', resp: '7f8acf6a070050b8' },
    'audio/dsp/get':        { req: 'ab56ef1f0467efee', resp: '891b5e4d1e12f8ef' },
    'audio/dsp/set':        { req: '9580d87bb96bbd5b', resp: 'c9788cb60c09f753' },
    'audio/dac-extras/get': { req: 'a249624d753f427d', resp: 'd824a5129d703e5d' },
    'audio/dac-extras/set': { req: '3c177c41b9c166c9', resp: '387090264b76a2b8' },
    'audio/impedance':      { req: 'e35293b8ac1c609a', resp: '961e67fbc42db50e' },
    'audio/eq/get':         { req: '22d9eded2f7a0e5d', resp: 'a6a0e63c993b4edb' },
    'audio/eq/set':         { req: 'fe650bd30068dbee', resp: '3ef645f1333fc182' },
    'audio/eq/select':      { req: '0b200becceb06458', resp: 'f41f9be0c6974207' },
    'keys/map/get':         { req: '2b9e53fabeb3175f', resp: '546706eed071415d' },
    'keys/map/set':         { req: 'a03ca4c46487c421', resp: 'f29a18f3eac3f765' },
    'keys/map/clear':       { req: 'e733799aa31bdb6d', resp: 'e15cf7b6cf4da1e4' },
    'keys/combo/get':       { req: 'f62e9dd1620d76db', resp: '5aa240174ea7804f' },
    'keys/combo/set':       { req: 'f0e4033b4abb4b70', resp: 'c2f8ca6bfa8c71ad' },
    'settings/save':        { req: '9dc24a627f08fced', resp: '434b354935abb807' },
  };

  const EQ_PRESETS = [
    {
      id: 'flat',
      en: 'Flat',
      ja: 'フラット',
      descEn: 'Original untouched frequency response.',
      descJa: '補正なしのフラットな特性。',
      preamp: 0,
      bands: [],
    },
    {
      id: 'harman',
      en: 'Harman Target',
      ja: 'Harman Target',
      descEn: 'Harman IE 2019 research target — balanced sub-bass punch and clear vocals.',
      descJa: 'Harman IE 2019 研究カーブ — 引き締まった低音と明瞭なボーカル。',
      preamp: -450,
      bands: [
        { kind: 1, hz: 105, q: 707, gain: 450 },
        { kind: 0, hz: 220, q: 1100, gain: -180 },
        { kind: 0, hz: 1600, q: 1400, gain: 120 },
        { kind: 0, hz: 3200, q: 2200, gain: 250 },
        { kind: 2, hz: 10000, q: 707, gain: 100 },
      ],
    },
    {
      id: 'studio',
      en: 'Studio Neutral',
      ja: 'スタジオニュートラル',
      descEn: 'Diffuse-field / IEF neutral reference for accurate monitoring.',
      descJa: '拡散音場 / IEF 準拠のモニター向けニュートラル特性。',
      preamp: -150,
      bands: [
        { kind: 1, hz: 90, q: 707, gain: 150 },
        { kind: 0, hz: 250, q: 1000, gain: -100 },
        { kind: 0, hz: 3000, q: 1800, gain: 100 },
        { kind: 2, hz: 11000, q: 707, gain: -80 },
      ],
    },
    {
      id: 'late_night',
      en: 'Late Night',
      ja: 'ナイトモード',
      descEn: 'ISO 226 equal-loudness contour — keeps bass and detail full at quiet volume.',
      descJa: 'ISO 226 等ラウドネス曲線 — 小音量でも低音と繊細さを維持。',
      preamp: -600,
      bands: [
        { kind: 1, hz: 85, q: 707, gain: 600 },
        { kind: 0, hz: 1000, q: 800, gain: -150 },
        { kind: 2, hz: 7500, q: 707, gain: 320 },
      ],
    },
    {
      id: 'warm',
      en: 'Warm & Smooth',
      ja: 'ウォーム',
      descEn: 'Brüel & Kjær gentle room tilt — softens sharp treble for long sessions.',
      descJa: 'Brüel & Kjær 傾斜カーブ — 高域の刺さりを抑え長時間の聴取に最適。',
      preamp: -300,
      bands: [
        { kind: 1, hz: 140, q: 707, gain: 300 },
        { kind: 0, hz: 3500, q: 1600, gain: -200 },
        { kind: 2, hz: 8500, q: 707, gain: -280 },
      ],
    },
    {
      id: 'voice',
      en: 'Voice & Podcasts',
      ja: '音声・ポッドキャスト',
      descEn: 'Broadcast speech clarity with an 80 Hz rumble filter.',
      descJa: '80 Hz ハイパスで低域ノイズを抑え、人の声を聞き取りやすく。',
      preamp: -350,
      bands: [
        { kind: 4, hz: 80, q: 707, gain: 0 },
        { kind: 0, hz: 220, q: 1200, gain: -250 },
        { kind: 0, hz: 2600, q: 1200, gain: 350 },
        { kind: 0, hz: 6500, q: 2500, gain: -180 },
      ],
    },
    {
      id: 'acoustic',
      en: 'Acoustic & Classical',
      ja: 'アコースティック',
      descEn: 'Airy concert-hall top end with clean, natural midrange.',
      descJa: '自然な中域と広がりのある高域で生楽器を豊かに再現。',
      preamp: -300,
      bands: [
        { kind: 1, hz: 75, q: 707, gain: 180 },
        { kind: 0, hz: 400, q: 1200, gain: -100 },
        { kind: 0, hz: 2500, q: 1400, gain: 120 },
        { kind: 2, hz: 10500, q: 707, gain: 300 },
      ],
    },
    {
      id: 'deep_bass',
      en: 'Deep Bass',
      ja: 'ディープベース',
      descEn: 'Focused sub-bass punch without muddying vocals.',
      descJa: 'ボーカルを濁らせずにサブベースの迫力だけを強化。',
      preamp: -600,
      bands: [
        { kind: 1, hz: 70, q: 707, gain: 600 },
        { kind: 0, hz: 190, q: 1200, gain: -220 },
        { kind: 0, hz: 3000, q: 1600, gain: 150 },
      ],
    },
  ];

  const CASE_ERRORS = [
    'Unsupported', 'InvalidArgument', 'Busy', 'NotUnlocked',
    'HardwareFault', 'StorageFull', 'VerifyFailed', 'WrongState',
    'PresenceRequired',
  ];
  const JACKS = ['Empty', 'Headphones', 'Headset', 'Unknown'];
  const SLOTS = ['A', 'B'];
  const SLOT_STATES = ['Empty', 'Trial', 'Confirmed', 'Invalid'];

  function hexToBytes(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    return out;
  }

  function bytesToHex(arr) {
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  class Writer {
    constructor() { this.b = []; }
    u8(v) { this.b.push(v & 0xff); }
    bool(v) { this.u8(v ? 1 : 0); }
    uvar(v) {
      let n = v >>> 0;
      while (n >= 0x80) { this.b.push((n & 0x7f) | 0x80); n >>>= 7; }
      this.b.push(n);
    }
    ivar(v) {
      const z = ((v << 1) ^ (v >> 31)) >>> 0;
      this.uvar(z);
    }
    raw(bytes) { for (const x of bytes) this.b.push(x); }
    bytes() { return new Uint8Array(this.b); }
  }

  class Reader {
    constructor(buf) { this.buf = buf; this.i = 0; }
    u8() { if (this.i >= this.buf.length) throw new Error('EOF'); return this.buf[this.i++]; }
    bool() { return this.u8() !== 0; }
    uvar() {
      let shift = 0, val = 0;
      while (true) {
        const b = this.u8();
        val += (b & 0x7f) * (2 ** shift);
        if ((b & 0x80) === 0) return val;
        shift += 7;
        if (shift > 35) throw new Error('varint overflow');
      }
    }
    ivar() {
      const z = this.uvar();
      return (z & 1) ? -((z + 1) / 2) : (z / 2);
    }
    str() {
      const len = this.uvar();
      const s = new TextDecoder().decode(this.buf.subarray(this.i, this.i + len));
      this.i += len;
      return s;
    }
    fixed(n) {
      const s = this.buf.subarray(this.i, this.i + n);
      this.i += n;
      return s;
    }
    opt(fn) { return this.u8() === 1 ? fn() : null; }
    res(fn) {
      const tag = this.u8();
      if (tag === 0) return { ok: true, value: fn() };
      const code = this.uvar();
      return { ok: false, error: CASE_ERRORS[code] || ('Error ' + code) };
    }
  }

  function encodeFrame(keyHex, seq, payload) {
    const key = hexToBytes(keyHex);
    const out = new Uint8Array(1 + 8 + 2 + payload.length);
    out[0] = 0xd0;
    out.set(key, 1);
    out[9] = seq & 0xff;
    out[10] = (seq >> 8) & 0xff;
    out.set(payload, 11);
    return out;
  }

  function decodeHeader(frame) {
    if (frame.length < 2) throw new Error('Short frame');
    const tag = frame[0];
    const keyBits = (tag >> 6) & 0x3;
    const seqBits = (tag >> 4) & 0x3;
    const keyLen = [1, 2, 4, 8][keyBits];
    const seqLen = [1, 2, 4][seqBits];
    if (!seqLen || frame.length < 1 + keyLen + seqLen) throw new Error('Invalid frame header');
    const keyHex = bytesToHex(frame.subarray(1, 1 + keyLen));
    let seq = 0;
    for (let i = 0; i < seqLen; i++) seq |= frame[1 + keyLen + i] << (8 * i);
    return { keyHex, seq: seq >>> 0, body: frame.subarray(1 + keyLen + seqLen) };
  }

  function decodeDeviceInfo(r) {
    const protocol = r.uvar();
    const firmware = `${r.u8()}.${r.u8()}.${r.u8()}`;
    const build = r.str();
    const chipId = r.uvar();
    const jedec = bytesToHex(r.fixed(3));
    const serialBytes = r.opt(() => r.fixed(8));
    const serial = serialBytes ? bytesToHex(serialBytes).toUpperCase() : null;
    const runningFromRam = r.bool();
    const capBits = r.uvar();
    return { protocol, firmware, build, chipId, jedec, serial, runningFromRam, capBits };
  }

  function decodeTelemetry(r) {
    return r.res(() => ({
      cpuMhz: r.uvar(),
      dcdcActive: r.bool(),
      dvddMv: r.uvar(),
      analogRailsOn: r.bool(),
      audioPllEnabled: r.bool(),
      wfiPercentTenths: r.uvar(),
      wfiWakeups: r.uvar(),
      jackAdc: r.uvar(),
      uptimeMs: r.uvar(),
    }));
  }

  function decodeSlots(r) {
    const booted = r.opt(() => SLOTS[r.uvar()]);
    const readSlot = () => ({
      slot: SLOTS[r.uvar()],
      state: SLOT_STATES[r.uvar()] || 'Unknown',
      version: r.opt(() => `${r.u8()}.${r.u8()}.${r.u8()}`),
      size: r.uvar(),
    });
    return { booted, slots: [readSlot(), readSlot()] };
  }

  function decodeAudioStatus(r) {
    const jack = JACKS[r.uvar()] || 'Unknown';
    const usbAudioPresent = r.bool();
    const stream = r.opt(() => ({
      kind: ['PCM', 'DoP', 'DSD'][r.uvar()] || 'PCM',
      rateHz: r.uvar(),
      bits: r.u8(),
      channels: r.u8(),
    }));
    const volL = r.ivar();
    const volR = r.ivar();
    const hostMuted = r.bool();
    const eqActive = r.opt(() => r.u8());
    return { jack, usbAudioPresent, stream, volL, volR, hostMuted, eqActive };
  }

  function decodeOutput(r) {
    return {
      filter: r.uvar(),
      volumeLimit: r.ivar(),
      balance: r.ivar(),
      dsdDirect: r.bool(),
    };
  }

  function encodeOutput(o) {
    const w = new Writer();
    w.uvar(o.filter);
    w.ivar(o.volumeLimit);
    w.ivar(o.balance);
    w.bool(o.dsdDirect);
    return w.bytes();
  }

  function decodeDsp(r) {
    return {
      crossfeed: r.uvar(),
      limiter: r.bool(),
      mono: r.bool(),
      invertPhase: r.bool(),
      loudness: r.bool(),
      swapChannels: r.bool(),
    };
  }

  function encodeDsp(d) {
    const w = new Writer();
    w.uvar(d.crossfeed);
    w.bool(d.limiter);
    w.bool(d.mono);
    w.bool(d.invertPhase);
    w.bool(Boolean(d.loudness));
    w.bool(Boolean(d.swapChannels));
    return w.bytes();
  }

  function decodeExtras(r) {
    return {
      hpf: r.bool(),
      deEmphasis: r.bool(),
      lineOut: r.bool(),
      classH: r.uvar(),
      autoUac: r.bool(),
      stayAwake: r.bool(),
    };
  }

  function encodeExtras(e) {
    const w = new Writer();
    w.bool(e.hpf);
    w.bool(e.deEmphasis);
    w.bool(e.lineOut);
    w.uvar(e.classH);
    w.bool(e.autoUac);
    w.bool(Boolean(e.stayAwake));
    return w.bytes();
  }

  function decodeImpedance(r) {
    return r.res(() => ({
      leftOhms: r.opt(() => r.uvar()),
      rightOhms: r.opt(() => r.uvar()),
      leftAcOhms: r.opt(() => r.uvar()),
      rightAcOhms: r.opt(() => r.uvar()),
      leftStatus: r.u8(),
      rightStatus: r.u8(),
      hpStatus: r.u8(),
      loadStat: r.u8(),
    }));
  }

  function encodeEqSet(slot, preset) {
    const w = new Writer();
    w.u8(slot);
    w.ivar(preset.preamp);
    w.uvar(preset.bands.length);
    for (const b of preset.bands) {
      w.uvar(b.kind);
      w.uvar(b.hz);
      w.uvar(b.q);
      w.ivar(b.gain);
    }
    return w.bytes();
  }

  function encodeEqSelect(slot) {
    const w = new Writer();
    if (slot === null) { w.u8(0); } else { w.u8(1); w.u8(slot); }
    return w.bytes();
  }

  function encodeAction(w, action) {
    w.uvar(action.tag);
    if (action.tag === 2 || action.tag === 3 || action.tag === 6 || action.tag === 7 || action.tag === 10 || action.tag === 11) {
      w.u8(action.a);
    } else if (action.tag === 8 || action.tag === 9) {
      w.u8(action.a);
      w.u8(action.b);
    }
  }

  function encodeKeyEntry(layer, source, action) {
    const w = new Writer();
    w.u8(layer);
    w.u8(source);
    encodeAction(w, action);
    return w.bytes();
  }

  function encodeComboSet(slot, combo) {
    const w = new Writer();
    w.u8(slot);
    if (!combo) {
      w.u8(0);
    } else {
      w.u8(1);
      w.u8(combo.keyA);
      w.u8(combo.keyB);
      encodeAction(w, combo.action);
    }
    return w.bytes();
  }

  class WebUsbKumi {
    constructor() {
      this.device = null;
      this.iface = -1;
      this.epIn = 0;
      this.epOut = 0;
      this.pktSize = 512;
      this.seq = 1;
      this.queue = Promise.resolve();
    }

    async connect() {
      const device = await navigator.usb.requestDevice({
        filters: [{ vendorId: VID, productId: PID }],
      });
      await device.open();
      if (device.configuration === null) await device.selectConfiguration(1);
      let found = null;
      for (const iface of device.configuration.interfaces) {
        for (const alt of iface.alternates) {
          if (alt.interfaceClass === CLS && alt.interfaceSubclass === SUB && alt.interfaceProtocol === PROTO) {
            const epIn = alt.endpoints.find((e) => e.direction === 'in' && e.type === 'bulk');
            const epOut = alt.endpoints.find((e) => e.direction === 'out' && e.type === 'bulk');
            if (epIn && epOut) {
              found = { iface: iface.interfaceNumber, alt: alt.alternateSetting, epIn, epOut };
              break;
            }
          }
        }
        if (found) break;
      }
      if (!found) {
        await device.close();
        throw new Error('Kumi vendor interface FF/4B/01 not found on device.');
      }
      await device.claimInterface(found.iface);
      if (found.alt !== 0) await device.selectAlternateInterface(found.iface, found.alt);
      this.device = device;
      this.iface = found.iface;
      this.epIn = found.epIn.endpointNumber;
      this.epOut = found.epOut.endpointNumber;
      this.pktSize = found.epOut.packetSize || 512;
    }

    async disconnect() {
      if (!this.device) return;
      const d = this.device;
      this.device = null;
      try { await d.releaseInterface(this.iface); } catch (_) {}
      try { await d.close(); } catch (_) {}
    }

    call(path, payloadBytes, decoder) {
      const run = () => this._callNow(path, payloadBytes || new Uint8Array(0), decoder);
      const next = this.queue.then(run, run);
      this.queue = next.catch(() => {});
      return next;
    }

    async _callNow(path, payload, decoder) {
      if (!this.device) throw new Error('Not connected');
      const spec = KEYS[path];
      if (!spec) throw new Error('Unknown endpoint ' + path);
      const seq = this.seq;
      this.seq = (this.seq % 65000) + 1;
      const frame = encodeFrame(spec.req, seq, payload);

      for (let off = 0; off < frame.length; off += this.pktSize) {
        const chunk = frame.subarray(off, Math.min(off + this.pktSize, frame.length));
        const tx = await this.device.transferOut(this.epOut, chunk);
        if (tx.status !== 'ok') throw new Error('USB write error: ' + tx.status);
      }
      if (frame.length % this.pktSize === 0) {
        await this.device.transferOut(this.epOut, new Uint8Array(0));
      }

      for (let tries = 0; tries < 24; tries++) {
        const chunks = [];
        let total = 0;
        while (true) {
          const rx = await this.device.transferIn(this.epIn, this.pktSize);
          if (rx.status !== 'ok') throw new Error('USB read error: ' + rx.status);
          const part = new Uint8Array(rx.data.buffer, rx.data.byteOffset, rx.data.byteLength);
          if (part.length > 0) { chunks.push(part); total += part.length; }
          if (part.length < this.pktSize) break;
        }
        if (total === 0) continue;
        const full = new Uint8Array(total);
        let p = 0;
        for (const c of chunks) { full.set(c, p); p += c.length; }
        const hdr = decodeHeader(full);
        if (hdr.seq === 0) continue;
        if (hdr.seq !== seq) continue;
        if (hdr.keyHex !== spec.resp) throw new Error('Unexpected response key ' + hdr.keyHex);
        return decoder ? decoder(new Reader(hdr.body)) : null;
      }
      throw new Error('No matching reply from case');
    }
  }

  function makeDemoState() {
    return {
      demo: true,
      info: { protocol: 1, firmware: '1.3.0', build: 'slot', serial: 'CAA7936F005BF157', runningFromRam: false },
      telemetry: { cpuMhz: 90, dcdcActive: true, dvddMv: 1400, wfiPercentTenths: 995, wfiWakeups: 1240, jackAdc: 203, uptimeMs: 184000 },
      slots: { booted: 'A', slots: [{ slot: 'A', state: 'Confirmed', version: '1.3.0' }, { slot: 'B', state: 'Confirmed', version: '1.3.0' }] },
      audio: { jack: 'Headphones', usbAudioPresent: true, stream: { kind: 'PCM', rateHz: 96000, bits: 24, channels: 2 }, eqActive: 0 },
      output: { filter: 0, volumeLimit: 0, balance: 0, dsdDirect: false },
      dsp: { crossfeed: 0, limiter: true, mono: false, invertPhase: false, loudness: false, swapChannels: false },
      extras: { hpf: true, deEmphasis: false, lineOut: false, classH: 0, autoUac: true, stayAwake: false },
      impedance: null,
      activePreset: 'harman',
      keySetup: null,
    };
  }

  function init() {
    const root = document.querySelector('[data-kumi-web]');
    if (!root) return;
    const ja = document.documentElement.lang === 'ja';
    const T = ja
      ? {
          noWebUsb: 'このブラウザは WebUSB に対応していません（PC または Android 版 Chrome / Edge / Brave をご利用ください）。下の「デモ表示」で操作画面を試せます。',
          disconnected: '未接続 — ケースを接続するか、デモ表示を試してください。',
          demoBanner: 'デモモード — 実機なしで設定画面を操作しています。',
          connected: '接続済み',
          connect: 'USB ケースを接続',
          disconnect: '切断',
          demo: 'デモ表示',
          refresh: '再読込',
          save: 'フラッシュに保存',
          saved: 'ケースのフラッシュに保存しました。',
          applied: '適用しました（2 秒後に自動保存）。',
          impRun: 'インピーダンスを計測',
          impBusy: '計測中…',
          impResult: (imp) => {
            const dc = `DC L ${imp.leftOhms ?? '開放'} Ω · R ${imp.rightOhms ?? '開放'} Ω`;
            if (imp.leftAcOhms == null && imp.rightAcOhms == null) return dc;
            return `${dc}  /  1 kHz AC L ${imp.leftAcOhms ?? '—'} Ω · R ${imp.rightAcOhms ?? '—'} Ω`;
          },
          eqOff: 'EQ オフ',
          eqSlot: (n) => `スロット ${n + 1}`,
          keysClear: 'すべてのキーを初期化',
          keysApplied: 'キー設定をケースに書き込みました。',
          presenceRequired: '物理確認が必要です：ケース本体のキーボードで LShift + Backspace を 2 秒長押ししてから再試行するか、ペアリング済みの Kumi アプリ／CLI を使ってください。',
        }
      : {
          noWebUsb: 'This browser does not support WebUSB. Open this page in Chrome, Edge, or Brave (on desktop or Android), or try Demo preview below.',
          disconnected: 'Not connected — plug in a Kumi case or open Demo preview.',
          demoBanner: 'Demo preview — interactive simulation without hardware.',
          connected: 'Connected',
          connect: 'Connect Kumi case',
          disconnect: 'Disconnect',
          demo: 'Try demo preview',
          refresh: 'Refresh',
          save: 'Save to flash',
          saved: 'Saved to case flash.',
          applied: 'Applied (auto-saves to flash in 2 s).',
          impRun: 'Check headphones',
          impBusy: 'Measuring…',
          impResult: (imp) => {
            const dc = `DC L ${imp.leftOhms ?? 'Open'} Ω · R ${imp.rightOhms ?? 'Open'} Ω`;
            if (imp.leftAcOhms == null && imp.rightAcOhms == null) return dc;
            return `${dc}  /  1 kHz AC L ${imp.leftAcOhms ?? '—'} Ω · R ${imp.rightAcOhms ?? '—'} Ω`;
          },
          eqOff: 'EQ off',
          eqSlot: (n) => `Slot ${n + 1}`,
          keysClear: 'Restore all keys',
          keysApplied: 'Key setup written to case.',
          presenceRequired: 'Physical confirmation required: hold LShift + Backspace on the case keyboard for 2 s and retry, or use the paired Kumi Android app / CLI.',
        };

    const usb = new WebUsbKumi();
    const hasWebUsb = typeof navigator !== 'undefined' && 'usb' in navigator;
    let state = null;
    let eqSlot = 0;

    const elStatus = root.querySelector('[data-cfg-status]');
    const elMsg = root.querySelector('[data-cfg-msg]');
    const elPanel = root.querySelector('[data-cfg-panel]');
    const btnConnect = root.querySelector('[data-cfg-connect]');
    const btnDemo = root.querySelector('[data-cfg-demo]');
    const btnDisconnect = root.querySelector('[data-cfg-disconnect]');
    const btnRefresh = root.querySelector('[data-cfg-refresh]');
    const btnSave = root.querySelector('[data-cfg-save]');

    const outMeta = root.querySelector('[data-cfg-meta]');
    const selFilter = root.querySelector('[data-cfg-filter]');
    const selClassH = root.querySelector('[data-cfg-classh]');
    const selCrossfeed = root.querySelector('[data-cfg-crossfeed]');
    const rngLimit = root.querySelector('[data-cfg-limit]');
    const outLimit = root.querySelector('[data-cfg-limit-val]');
    const chkLoudness = root.querySelector('[data-cfg-loudness]');
    const chkLimiter = root.querySelector('[data-cfg-limiter]');
    const chkMono = root.querySelector('[data-cfg-mono]');
    const chkSwap = root.querySelector('[data-cfg-swap]');
    const chkLineOut = root.querySelector('[data-cfg-lineout]');
    const chkStayAwake = root.querySelector('[data-cfg-stay-awake]');
    const btnImp = root.querySelector('[data-cfg-imp]');
    const outImp = root.querySelector('[data-cfg-imp-val]');
    const eqHost = root.querySelector('[data-cfg-eq-presets]');
    const eqDesc = root.querySelector('[data-cfg-eq-desc]');
    const eqOffBtn = root.querySelector('[data-cfg-eq-off]');

    if (!hasWebUsb && btnConnect) {
      btnConnect.disabled = true;
      if (elMsg) elMsg.textContent = T.noWebUsb;
    }

    function setMessage(text, isErr) {
      if (!elMsg) return;
      const out = isErr && text === 'PresenceRequired' ? T.presenceRequired : (text || '');
      elMsg.textContent = out;
      elMsg.dataset.error = isErr ? '1' : '';
    }

    function renderEqButtons() {
      if (!eqHost) return;
      eqHost.innerHTML = '';
      for (const p of EQ_PRESETS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cfg__chip';
        b.textContent = ja ? p.ja : p.en;
        if (state && state.activePreset === p.id && state.audio.eqActive !== null) {
          b.setAttribute('aria-pressed', 'true');
        }
        b.addEventListener('click', () => applyPreset(p));
        eqHost.appendChild(b);
      }
      const active = EQ_PRESETS.find((p) => state && p.id === state.activePreset);
      if (eqDesc) eqDesc.textContent = active ? (ja ? active.descJa : active.descEn) : '';
      if (eqOffBtn) eqOffBtn.setAttribute('aria-pressed', state && state.audio.eqActive === null ? 'true' : 'false');
    }

    function render() {
      const active = Boolean(state);
      if (elPanel) elPanel.hidden = !active;
      if (btnDisconnect) btnDisconnect.hidden = !active;
      if (btnRefresh) btnRefresh.hidden = !active;
      if (btnSave) btnSave.hidden = !active;
      if (!active) {
        if (elStatus) elStatus.textContent = T.disconnected;
        return;
      }
      if (elStatus) {
        elStatus.textContent = state.demo
          ? T.demoBanner
          : `${T.connected} · Kumi ${state.info.firmware} (${state.info.build})`;
      }
      if (outMeta) {
        const s = state.slots;
        const tel = state.telemetry;
        const stream = state.audio.stream
          ? `${state.audio.stream.rateHz / 1000} kHz · ${state.audio.stream.bits}-bit ${state.audio.stream.kind}`
          : (ja ? '待機中' : 'Idle');
        const rows = [
          [ja ? 'ファームウェア' : 'Firmware', `Kumi ${state.info.firmware} · Slot ${s.booted || 'RAM'}`],
          [ja ? 'オーディオ' : 'Audio', `${stream} · ${state.audio.jack}`],
          [ja ? '電源・省電力' : 'Power & Idle', `${tel.cpuMhz} MHz · ${tel.dcdcActive ? 'DC-DC' : 'LDO'} ${tel.dvddMv} mV · ${(tel.wfiPercentTenths / 10).toFixed(1)}% WFI`],
          [ja ? 'シリアル' : 'USB Serial', state.info.serial || '—'],
        ];
        outMeta.innerHTML = '';
        for (const [k, v] of rows) {
          const div = document.createElement('div');
          div.className = 'spec__row';
          const dt = document.createElement('dt'); dt.textContent = k;
          const dd = document.createElement('dd'); dd.textContent = v;
          div.append(dt, dd);
          outMeta.append(div);
        }
      }
      if (selFilter) selFilter.value = String(state.output.filter);
      if (selClassH) selClassH.value = String(state.extras.classH);
      if (selCrossfeed) selCrossfeed.value = String(state.dsp.crossfeed);
      if (rngLimit) rngLimit.value = String(Math.round(state.output.volumeLimit / 100));
      if (outLimit) {
        const db = Math.round(state.output.volumeLimit / 100);
        outLimit.textContent = db === 0 ? '0 dB' : `${db} dB`;
      }
      if (chkLoudness) chkLoudness.checked = Boolean(state.dsp.loudness);
      if (chkLimiter) chkLimiter.checked = state.dsp.limiter;
      if (chkMono) chkMono.checked = state.dsp.mono;
      if (chkSwap) chkSwap.checked = Boolean(state.dsp.swapChannels);
      if (chkLineOut) chkLineOut.checked = state.extras.lineOut;
      if (chkStayAwake) chkStayAwake.checked = Boolean(state.extras.stayAwake);
      if (outImp) {
        outImp.textContent = state.impedance ? T.impResult(state.impedance) : '—';
      }
      renderEqButtons();
    }

    async function loadLive() {
      const info = await usb.call('device/info', null, decodeDeviceInfo);
      const telRes = await usb.call('system/telemetry', null, decodeTelemetry);
      const slots = await usb.call('system/slots', null, decodeSlots);
      const audio = await usb.call('audio/status', null, decodeAudioStatus);
      const output = await usb.call('audio/output/get', null, decodeOutput);
      const dsp = await usb.call('audio/dsp/get', null, decodeDsp);
      const extras = await usb.call('audio/dac-extras/get', null, decodeExtras);
      state = {
        demo: false,
        info,
        telemetry: telRes.ok ? telRes.value : { cpuMhz: 90, dcdcActive: true, dvddMv: 1400, wfiPercentTenths: 0, wfiWakeups: 0, jackAdc: 0, uptimeMs: 0 },
        slots,
        audio,
        output,
        dsp,
        extras,
        impedance: state && !state.demo ? state.impedance : null,
        activePreset: state && !state.demo ? state.activePreset : 'flat',
      };
      render();
    }

    async function pushOutput() {
      if (!state) return;
      try {
        if (!state.demo) {
          const r = await usb.call('audio/output/set', encodeOutput(state.output), (rd) => rd.res(() => null));
          if (!r.ok) throw new Error(r.error);
        }
        setMessage(T.applied);
      } catch (e) { setMessage(e.message, true); }
      render();
    }

    async function pushDsp() {
      if (!state) return;
      try {
        if (!state.demo) {
          const r = await usb.call('audio/dsp/set', encodeDsp(state.dsp), (rd) => rd.res(() => null));
          if (!r.ok) throw new Error(r.error);
        }
        setMessage(T.applied);
      } catch (e) { setMessage(e.message, true); }
      render();
    }

    async function pushExtras() {
      if (!state) return;
      try {
        if (!state.demo) {
          const r = await usb.call('audio/dac-extras/set', encodeExtras(state.extras), (rd) => rd.res(() => null));
          if (!r.ok) throw new Error(r.error);
        }
        setMessage(T.applied);
      } catch (e) { setMessage(e.message, true); }
      render();
    }

    async function applyPreset(preset) {
      if (!state) return;
      try {
        if (!state.demo) {
          const r1 = await usb.call('audio/eq/set', encodeEqSet(eqSlot, preset), (rd) => rd.res(() => null));
          if (!r1.ok) throw new Error(r1.error);
          const r2 = await usb.call('audio/eq/select', encodeEqSelect(eqSlot), (rd) => rd.res(() => null));
          if (!r2.ok) throw new Error(r2.error);
        }
        state.activePreset = preset.id;
        state.audio.eqActive = eqSlot;
        setMessage(`${ja ? preset.ja : preset.en} — ${T.applied}`);
      } catch (e) { setMessage(e.message, true); }
      render();
    }

    async function disableEq() {
      if (!state) return;
      try {
        if (!state.demo) {
          const r = await usb.call('audio/eq/select', encodeEqSelect(null), (rd) => rd.res(() => null));
          if (!r.ok) throw new Error(r.error);
        }
        state.audio.eqActive = null;
        setMessage(`${T.eqOff} — ${T.applied}`);
      } catch (e) { setMessage(e.message, true); }
      render();
    }

    async function applyQuickKey(kind) {
      if (!state) return;
      try {
        if (!state.demo) {
          if (kind === 'clear') {
            const r = await usb.call('keys/map/clear', null, (rd) => rd.res(() => null));
            if (!r.ok) throw new Error(r.error);
          } else if (kind === 'jk_esc' || kind === 'df_caps') {
            const combo = kind === 'jk_esc'
              ? { keyA: 0x0d, keyB: 0x0e, action: { tag: 2, a: 0x29 } }
              : { keyA: 0x07, keyB: 0x09, action: { tag: 13 } };
            const slot = kind === 'jk_esc' ? 0 : 1;
            const r = await usb.call('keys/combo/set', encodeComboSet(slot, combo), (rd) => rd.res(() => null));
            if (!r.ok) throw new Error(r.error);
          } else {
            const entries = kind === 'caps'
              ? [[0, 0x39, { tag: 8, a: 0x29, b: 0x01 }]]
              : kind === 'space'
                ? [[0, 0x2c, { tag: 9, a: 0x2c, b: 1 }]]
                : [[0, 0xe1, { tag: 10, a: 0x02 }]];
            for (const [layer, src, act] of entries) {
              const r = await usb.call('keys/map/set', encodeKeyEntry(layer, src, act), (rd) => rd.res(() => null));
              if (!r.ok) throw new Error(r.error);
            }
          }
        }
        setMessage(T.keysApplied);
      } catch (e) { setMessage(e.message, true); }
    }

    if (btnConnect) {
      btnConnect.addEventListener('click', async () => {
        setMessage('');
        try {
          await usb.connect();
          await loadLive();
        } catch (e) {
          if (e && e.name !== 'NotFoundError') setMessage(e.message || String(e), true);
        }
      });
    }

    if (btnDemo) {
      btnDemo.addEventListener('click', async () => {
        await usb.disconnect();
        state = makeDemoState();
        setMessage('');
        render();
      });
    }

    if (btnDisconnect) {
      btnDisconnect.addEventListener('click', async () => {
        await usb.disconnect();
        state = null;
        setMessage('');
        render();
      });
    }

    if (btnRefresh) {
      btnRefresh.addEventListener('click', async () => {
        if (!state || state.demo) { render(); return; }
        try { await loadLive(); setMessage(''); } catch (e) { setMessage(e.message, true); }
      });
    }

    if (btnSave) {
      btnSave.addEventListener('click', async () => {
        if (!state) return;
        try {
          if (!state.demo) {
            const r = await usb.call('settings/save', null, (rd) => rd.res(() => null));
            if (!r.ok) throw new Error(r.error);
          }
          setMessage(T.saved);
        } catch (e) { setMessage(e.message, true); }
      });
    }

    if (selFilter) selFilter.addEventListener('change', () => { state.output.filter = Number(selFilter.value); pushOutput(); });
    if (selClassH) selClassH.addEventListener('change', () => { state.extras.classH = Number(selClassH.value); pushExtras(); });
    if (selCrossfeed) selCrossfeed.addEventListener('change', () => { state.dsp.crossfeed = Number(selCrossfeed.value); pushDsp(); });
    if (rngLimit) {
      rngLimit.addEventListener('input', () => {
        if (outLimit) outLimit.textContent = rngLimit.value === '0' ? '0 dB' : `${rngLimit.value} dB`;
      });
      rngLimit.addEventListener('change', () => { state.output.volumeLimit = Number(rngLimit.value) * 100; pushOutput(); });
    }
    if (chkLoudness) chkLoudness.addEventListener('change', () => { state.dsp.loudness = chkLoudness.checked; pushDsp(); });
    if (chkLimiter) chkLimiter.addEventListener('change', () => { state.dsp.limiter = chkLimiter.checked; pushDsp(); });
    if (chkMono) chkMono.addEventListener('change', () => { state.dsp.mono = chkMono.checked; pushDsp(); });
    if (chkSwap) chkSwap.addEventListener('change', () => { state.dsp.swapChannels = chkSwap.checked; pushDsp(); });
    if (chkLineOut) chkLineOut.addEventListener('change', () => { state.extras.lineOut = chkLineOut.checked; pushExtras(); });
    if (chkStayAwake) chkStayAwake.addEventListener('change', () => { state.extras.stayAwake = chkStayAwake.checked; pushExtras(); });
    if (eqOffBtn) eqOffBtn.addEventListener('click', disableEq);

    if (btnImp) {
      btnImp.addEventListener('click', async () => {
        if (!state) return;
        btnImp.disabled = true;
        btnImp.textContent = T.impBusy;
        try {
          if (state.demo) {
            await new Promise((res) => setTimeout(res, 350));
            state.impedance = { leftOhms: 49, rightOhms: 49, leftAcOhms: 17, rightAcOhms: 19 };
          } else {
            const r = await usb.call('audio/impedance', null, decodeImpedance);
            if (!r.ok) throw new Error(r.error);
            state.impedance = r.value;
          }
          setMessage(T.impResult(state.impedance));
        } catch (e) {
          setMessage(e.message, true);
        } finally {
          btnImp.disabled = false;
          btnImp.textContent = T.impRun;
          render();
        }
      });
    }

    root.querySelectorAll('[data-cfg-key]').forEach((btn) => {
      btn.addEventListener('click', () => applyQuickKey(btn.getAttribute('data-cfg-key')));
    });

    if (hasWebUsb) {
      navigator.usb.addEventListener('disconnect', (ev) => {
        if (usb.device && ev.device === usb.device) {
          usb.device = null;
          state = null;
          render();
        }
      });
      window.addEventListener('pagehide', () => {
        if (usb.device) usb.disconnect();
      });
    }

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
