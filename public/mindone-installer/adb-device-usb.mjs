// SPDX-FileCopyrightText: 2026 The LineageOS Project
// SPDX-License-Identifier: Apache-2.0

import {
  A_AUTH,
  A_CLSE,
  A_CNXN,
  A_OKAY,
  A_OPEN,
  A_WRTE,
  ADB_MAX_PAYLOAD,
  ADB_USB_FILTERS,
  ADB_VERSION,
  AdbSideloadError,
  WebUsbAdbTransport,
  decodeAdbHeader,
  encodeAdbHeader,
} from './adb-sideload-usb.mjs';
import { isAllowedProduct, normalizeSlot } from './policy.mjs';

export const ADB_AUTH_TOKEN = 1;
export const ADB_AUTH_SIGNATURE = 2;
export const ADB_AUTH_RSAPUBLICKEY = 3;

const HEADER_BYTES = 24;
const RSA_MODULUS_BYTES = 256;
const RSA_MODULUS_WORDS = 64;
const ANDROID_PUBKEY_BYTES = 4 + 4 + RSA_MODULUS_BYTES + RSA_MODULUS_BYTES + 4;
const STORAGE_KEY = 'mindone-webusb-adb-key-v1';
const SHA1_DIGEST_INFO = Uint8Array.from([
  0x30, 0x21, 0x30, 0x09, 0x06, 0x05, 0x2b, 0x0e,
  0x03, 0x02, 0x1a, 0x05, 0x00, 0x04, 0x14,
]);
const TWO_32 = 1n << 32n;
const TWO_2048 = 1n << 2048n;
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: false });

export class AdbDeviceError extends AdbSideloadError {
  constructor(message, code = 'ADB_DEVICE_ERROR') {
    super(message, code);
    this.name = 'AdbDeviceError';
  }
}

function base64UrlToBytes(input) {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
  const raw = atob(padded);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) {
    out[i] = raw.charCodeAt(i);
  }
  return out;
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function bytesToBigInt(bytes) {
  let value = 0n;
  for (let i = 0; i < bytes.byteLength; i += 1) {
    value = (value << 8n) | BigInt(bytes[i]);
  }
  return value;
}

function bigIntToBytesBE(value, length) {
  const out = new Uint8Array(length);
  let cur = value;
  for (let i = length - 1; i >= 0; i -= 1) {
    out[i] = Number(cur & 0xffn);
    cur >>= 8n;
  }
  return out;
}

function bigIntToBytesLE(value, length) {
  const out = new Uint8Array(length);
  let cur = value;
  for (let i = 0; i < length; i += 1) {
    out[i] = Number(cur & 0xffn);
    cur >>= 8n;
  }
  return out;
}

function modPow(base, exp, mod) {
  let result = 1n;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) {
      result = (result * b) % mod;
    }
    e >>= 1n;
    b = (b * b) % mod;
  }
  return result;
}

function modInverse(a, m) {
  let t = 0n;
  let nextT = 1n;
  let r = m;
  let nextR = ((a % m) + m) % m;
  while (nextR !== 0n) {
    const q = r / nextR;
    [t, nextT] = [nextT, t - q * nextT];
    [r, nextR] = [nextR, r - q * nextR];
  }
  if (r !== 1n) {
    throw new AdbDeviceError('RSA modulus is not invertible mod 2^32', 'BAD_RSA_KEY');
  }
  return t < 0n ? t + m : t;
}

export function encodeAndroidPublicKey(jwk, label = 'mindone-web-installer') {
  if (!jwk || !jwk.n || !jwk.e) {
    throw new AdbDeviceError('Missing RSA JWK modulus/exponent', 'BAD_RSA_KEY');
  }
  const nBytes = base64UrlToBytes(jwk.n);
  if (nBytes.byteLength !== RSA_MODULUS_BYTES) {
    throw new AdbDeviceError(`Expected 2048-bit RSA modulus (256 bytes), got ${nBytes.byteLength}`, 'BAD_RSA_KEY');
  }
  const n = bytesToBigInt(nBytes);
  const e = bytesToBigInt(base64UrlToBytes(jwk.e));
  const n0inv = (TWO_32 - modInverse(n % TWO_32, TWO_32)) % TWO_32;
  const rr = (TWO_2048 * TWO_2048) % n;

  const raw = new Uint8Array(ANDROID_PUBKEY_BYTES);
  const view = new DataView(raw.buffer);
  view.setUint32(0, RSA_MODULUS_WORDS, true);
  view.setUint32(4, Number(n0inv), true);
  raw.set(bigIntToBytesLE(n, RSA_MODULUS_BYTES), 8);
  raw.set(bigIntToBytesLE(rr, RSA_MODULUS_BYTES), 8 + RSA_MODULUS_BYTES);
  view.setUint32(8 + RSA_MODULUS_BYTES * 2, Number(e), true);

  return encoder.encode(`${bytesToBase64(raw)} ${label}\0`);
}

export function signAdbAuthToken(jwk, tokenBytes) {
  const token = tokenBytes instanceof Uint8Array ? tokenBytes : new Uint8Array(tokenBytes);
  if (token.byteLength !== 20) {
    throw new AdbDeviceError(`Expected 20-byte ADB auth token, got ${token.byteLength}`, 'BAD_AUTH_TOKEN');
  }
  if (!jwk || !jwk.n || !jwk.d) {
    throw new AdbDeviceError('Missing RSA JWK private key parameters', 'BAD_RSA_KEY');
  }
  const padLen = RSA_MODULUS_BYTES - 3 - SHA1_DIGEST_INFO.byteLength - token.byteLength;
  const em = new Uint8Array(RSA_MODULUS_BYTES);
  em[0] = 0x00;
  em[1] = 0x01;
  em.fill(0xff, 2, 2 + padLen);
  em[2 + padLen] = 0x00;
  em.set(SHA1_DIGEST_INFO, 3 + padLen);
  em.set(token, 3 + padLen + SHA1_DIGEST_INFO.byteLength);

  const m = bytesToBigInt(em);
  let sig;
  if (jwk.p && jwk.q && jwk.dp && jwk.dq && jwk.qi) {
    const p = bytesToBigInt(base64UrlToBytes(jwk.p));
    const q = bytesToBigInt(base64UrlToBytes(jwk.q));
    const dp = bytesToBigInt(base64UrlToBytes(jwk.dp));
    const dq = bytesToBigInt(base64UrlToBytes(jwk.dq));
    const qi = bytesToBigInt(base64UrlToBytes(jwk.qi));
    const m1 = modPow(m % p, dp, p);
    const m2 = modPow(m % q, dq, q);
    const diff = ((m1 - m2) % p + p) % p;
    const h = (qi * diff) % p;
    sig = m2 + h * q;
  } else {
    const n = bytesToBigInt(base64UrlToBytes(jwk.n));
    const d = bytesToBigInt(base64UrlToBytes(jwk.d));
    sig = modPow(m, d, n);
  }
  return bigIntToBytesBE(sig, RSA_MODULUS_BYTES);
}

export async function generateAdbKeyJwk(subtle = globalThis.crypto?.subtle) {
  if (!subtle || typeof subtle.generateKey !== 'function') {
    throw new AdbDeviceError('WebCrypto SubtleCrypto is unavailable in this browser context', 'NO_WEBCRYPTO');
  }
  const pair = await subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-1',
    },
    true,
    ['sign', 'verify'],
  );
  return subtle.exportKey('jwk', pair.privateKey);
}

export async function getOrCreateAdbKeyJwk({
  storage = globalThis.localStorage,
  subtle = globalThis.crypto?.subtle,
} = {}) {
  if (storage) {
    try {
      const saved = storage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.kty === 'RSA' && parsed.n && parsed.d && parsed.e) {
          return parsed;
        }
      }
    } catch {
    }
  }
  const created = await generateAdbKeyJwk(subtle);
  if (storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(created));
    } catch {
    }
  }
  return created;
}

export function parseAdbDeviceProps(text) {
  const map = new Map();
  for (const rawLine of String(text ?? '').split(/\r?\n/)) {
    const idx = rawLine.indexOf('=');
    if (idx <= 0) {
      continue;
    }
    const key = rawLine.slice(0, idx).trim();
    const val = rawLine.slice(idx + 1).trim();
    map.set(key, val);
  }
  const device = map.get('DEVICE') || '';
  const model = map.get('MODEL') || '';
  const product = map.get('PRODUCT') || '';
  const release = map.get('RELEASE') || '';
  const lineage = map.get('LINEAGE') || '';
  const rawSlot = map.get('SLOT') || '';
  let slot = '';
  if (rawSlot) {
    try {
      slot = normalizeSlot(rawSlot);
    } catch {
      slot = rawSlot;
    }
  }
  const lockedRaw = map.get('LOCKED') ?? '';
  const oemRaw = map.get('OEM_ALLOWED') ?? '';
  const batteryRaw = map.get('BATTERY') ?? '';
  const battery = /^\d+$/.test(batteryRaw) ? Number.parseInt(batteryRaw, 10) : null;
  const isMindOne = isAllowedProduct(device) || isAllowedProduct(product) || isAllowedProduct(model);
  const unlocked = lockedRaw === '0';
  const oemUnlockAllowed = oemRaw === '1';

  return {
    device,
    model,
    product,
    release,
    lineage,
    slot,
    unlocked,
    lockedRaw,
    oemUnlockAllowed,
    oemRaw,
    battery,
    isMindOne,
    osLabel: lineage ? `LineageOS ${lineage}` : release ? `Stock Android ${release}` : 'Unknown Android',
  };
}

export class AdbDeviceClient {
  constructor(transport, { keyJwk = null, onLog = null, label = 'mindone-web-installer' } = {}) {
    this.transport = transport;
    this.keyJwk = keyJwk;
    this.onLog = onLog;
    this.label = label;
    this.maxPayload = 4096;
    this.banner = '';
    this.mode = '';
    this.nextLocalId = 1;
    this.rxOverflow = new Uint8Array(0);
  }

  static async requestDevice(usb = globalThis.navigator?.usb, options = {}) {
    if (!usb || typeof usb.requestDevice !== 'function') {
      throw new AdbDeviceError('WebUSB is not available in this browser', 'NO_WEBUSB');
    }
    const keyJwk = options.keyJwk || await getOrCreateAdbKeyJwk();
    const device = await usb.requestDevice({ filters: [...ADB_USB_FILTERS] });
    let transport;
    try {
      transport = await WebUsbAdbTransport.open(device);
    } catch (err) {
      if (/claim|busy|security|network/i.test(String(err?.message || err))) {
        throw new AdbDeviceError(
          `Cannot claim ADB USB interface (${err.message}). Stop any local adb server ("adb kill-server") or Android Studio and retry.`,
          'USB_BUSY',
        );
      }
      throw err;
    }
    return new AdbDeviceClient(transport, { ...options, keyJwk });
  }

  log(msg) {
    if (this.onLog) {
      this.onLog(msg);
    }
  }

  async sendPacket(command, arg0, arg1, payload = new Uint8Array(0)) {
    const data = payload instanceof Uint8Array ? payload : new Uint8Array(payload);
    const header = encodeAdbHeader(command, arg0, arg1, data);
    await this.transport.write(header);
    if (data.byteLength > 0) {
      await this.transport.write(data);
      const packetSize = this.transport.packetSize || 512;
      if (data.byteLength % packetSize === 0) {
        await this.transport.write(new Uint8Array(0));
      }
    }
  }

  async readExact(length) {
    if (length === 0) {
      return new Uint8Array(0);
    }
    const out = new Uint8Array(length);
    let offset = 0;
    if (this.rxOverflow.byteLength > 0) {
      const take = Math.min(length, this.rxOverflow.byteLength);
      out.set(this.rxOverflow.subarray(0, take), 0);
      this.rxOverflow = this.rxOverflow.subarray(take);
      offset = take;
    }
    const packetSize = Math.max(64, this.transport.packetSize || 512);
    while (offset < length) {
      const remaining = length - offset;
      const ask = Math.ceil(remaining / packetSize) * packetSize;
      const chunk = await this.transport.read(ask);
      if (chunk.byteLength === 0) {
        continue;
      }
      const take = Math.min(remaining, chunk.byteLength);
      out.set(chunk.subarray(0, take), offset);
      offset += take;
      if (chunk.byteLength > take) {
        this.rxOverflow = chunk.subarray(take);
      }
    }
    return out;
  }

  async readPacket() {
    const headerBytes = await this.readExact(HEADER_BYTES);
    const header = decodeAdbHeader(headerBytes);
    const data = header.dataLength > 0 ? await this.readExact(header.dataLength) : new Uint8Array(0);
    return { ...header, data };
  }

  async connect({ onWaitingForApproval = null } = {}) {
    const hostBanner = encoder.encode('host::features=stat_v2,cmd\0');
    await this.sendPacket(A_CNXN, ADB_VERSION, ADB_MAX_PAYLOAD, hostBanner);

    let triedSignature = false;
    let sentPubKey = false;

    while (true) {
      const pkt = await this.readPacket();
      if (pkt.command === A_CNXN) {
        this.maxPayload = Math.max(4096, Math.min(ADB_MAX_PAYLOAD, pkt.arg1 || 4096));
        this.banner = decoder.decode(pkt.data).replace(/\0+$/, '');
        this.mode = this.banner.split(':')[0] || 'device';
        this.log(`[adb] connected (${this.mode}): ${this.banner}`);
        return { banner: this.banner, maxPayload: this.maxPayload, mode: this.mode };
      }
      if (pkt.command === A_AUTH && pkt.arg0 === ADB_AUTH_TOKEN) {
        if (!this.keyJwk) {
          throw new AdbDeviceError('Device requested ADB authentication but no RSA key is loaded', 'NO_KEY');
        }
        if (!triedSignature) {
          triedSignature = true;
          const signature = signAdbAuthToken(this.keyJwk, pkt.data);
          this.log('[adb] device requested auth; sending cached key signature…');
          await this.sendPacket(A_AUTH, ADB_AUTH_SIGNATURE, 0, signature);
          continue;
        }
        if (!sentPubKey) {
          sentPubKey = true;
          const pubKey = encodeAndroidPublicKey(this.keyJwk, this.label);
          this.log('[adb] sending public key — tap Allow on the "Allow USB debugging?" prompt on MindOne');
          if (onWaitingForApproval) {
            onWaitingForApproval();
          }
          await this.sendPacket(A_AUTH, ADB_AUTH_RSAPUBLICKEY, 0, pubKey);
          continue;
        }
        throw new AdbDeviceError('ADB authentication was rejected on the device', 'AUTH_REJECTED');
      }
      throw new AdbDeviceError(`Unexpected ADB handshake packet 0x${pkt.command.toString(16)}`, 'BAD_HANDSHAKE');
    }
  }

  async openAndRead(service) {
    const localId = this.nextLocalId;
    this.nextLocalId += 1;
    await this.sendPacket(A_OPEN, localId, 0, encoder.encode(`${service}\0`));

    let remoteId = 0;
    const chunks = [];

    while (true) {
      const pkt = await this.readPacket();
      if (pkt.command === A_OKAY && pkt.arg1 === localId && remoteId === 0) {
        remoteId = pkt.arg0;
        continue;
      }
      if (pkt.command === A_WRTE && pkt.arg1 === localId) {
        const ackRemote = remoteId || pkt.arg0;
        if (remoteId === 0) {
          remoteId = pkt.arg0;
        }
        chunks.push(pkt.data);
        await this.sendPacket(A_OKAY, localId, ackRemote);
        continue;
      }
      if (pkt.command === A_CLSE && pkt.arg1 === localId) {
        if (remoteId !== 0) {
          try {
            await this.sendPacket(A_CLSE, localId, remoteId);
          } catch {
          }
        }
        break;
      }
    }

    const total = chunks.reduce((acc, c) => acc + c.byteLength, 0);
    const merged = new Uint8Array(total);
    let pos = 0;
    for (const c of chunks) {
      merged.set(c, pos);
      pos += c.byteLength;
    }
    return decoder.decode(merged);
  }

  async shell(command) {
    return this.openAndRead(`shell:${command}`);
  }

  async inspectDevice() {
    const cmd = [
      'printf "DEVICE=%s\\nMODEL=%s\\nPRODUCT=%s\\nRELEASE=%s\\nLINEAGE=%s\\nSLOT=%s\\nLOCKED=%s\\nOEM_ALLOWED=%s\\nBATTERY=%s\\n"',
      '"$(getprop ro.product.device)"',
      '"$(getprop ro.product.model)"',
      '"$(getprop ro.product.name)"',
      '"$(getprop ro.build.version.release)"',
      '"$(getprop ro.lineage.version)"',
      '"$(getprop ro.boot.slot_suffix)"',
      '"$(getprop ro.boot.flash.locked)"',
      '"$(getprop sys.oem_unlock_allowed)"',
      '"$(cat /sys/class/power_supply/battery/capacity 2>/dev/null)"',
    ].join(' ');
    const out = await this.shell(cmd);
    const info = parseAdbDeviceProps(out);
    this.log(
      `[adb] inspected: device=${info.device || '?'} model=${info.model || '?'} os="${info.osLabel}" slot=_${info.slot || '?'} unlocked=${info.unlocked} oemAllowed=${info.oemUnlockAllowed} battery=${info.battery ?? '?'}%`,
    );
    return info;
  }

  async reboot(target = 'bootloader') {
    const service = target ? `reboot:${target}` : 'reboot:';
    this.log(`[adb] sending ${service}`);
    const localId = this.nextLocalId;
    this.nextLocalId += 1;
    await this.sendPacket(A_OPEN, localId, 0, encoder.encode(`${service}\0`));
    try {
      const pkt = await this.readPacket();
      if (pkt.command === A_OKAY && pkt.arg1 === localId) {
        this.log(`[adb] ${service} acknowledged by device`);
      }
    } catch {
      this.log(`[adb] device disconnected for ${service}`);
    }
  }

  async close() {
    await this.transport.close();
  }
}
