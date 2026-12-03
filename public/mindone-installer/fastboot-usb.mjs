// SPDX-FileCopyrightText: 2026 The LineageOS Project
// SPDX-License-Identifier: Apache-2.0

import { assertPartitionAllowed, isAllowedProduct, normalizeSlot } from './policy.mjs';

export const FASTBOOT_USB_FILTERS = Object.freeze([
  { classCode: 0xff, subclassCode: 0x42, protocolCode: 0x03 },
  { vendorId: 0x0e8d, productId: 0x201c },
  { vendorId: 0x0e8d, productId: 0x2000 },
  { vendorId: 0x18d1, productId: 0x4ee0 },
]);

const DEFAULT_CHUNK_BYTES = 1024 * 1024;
const DEFAULT_MAX_DOWNLOAD_BYTES = 128 * 1024 * 1024;
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: false });

export class FastbootError extends Error {
  constructor(message, code = 'FASTBOOT_ERROR') {
    super(message);
    this.name = 'FastbootError';
    this.code = code;
  }
}

export function findFastbootInterface(device) {
  const configs = device.configurations ?? [];
  for (const cfg of configs) {
    for (const iface of cfg.interfaces ?? []) {
      for (const alt of iface.alternates ?? []) {
        const isStd = alt.interfaceClass === 0xff && alt.interfaceSubclass === 0x42 && alt.interfaceProtocol === 0x03;
        const epIn = (alt.endpoints ?? []).find((ep) => ep.direction === 'in' && ep.type === 'bulk');
        const epOut = (alt.endpoints ?? []).find((ep) => ep.direction === 'out' && ep.type === 'bulk');
        if (isStd && epIn && epOut) {
          return {
            configurationValue: cfg.configurationValue,
            interfaceNumber: iface.interfaceNumber,
            alternateSetting: alt.alternateSetting,
            epIn: epIn.endpointNumber,
            epOut: epOut.endpointNumber,
            packetSize: epOut.packetSize || 512,
          };
        }
      }
    }
  }
  throw new FastbootError('No Fastboot bulk interface (0xFF/0x42/0x03) found on selected USB device', 'NO_INTERFACE');
}

export class WebUsbBulkTransport {
  constructor(device, endpointInfo) {
    this.device = device;
    this.info = endpointInfo;
    this.packetSize = endpointInfo.packetSize || 512;
  }

  static async open(device) {
    if (!device.opened) {
      await device.open();
    }
    const info = findFastbootInterface(device);
    if (!device.configuration || device.configuration.configurationValue !== info.configurationValue) {
      await device.selectConfiguration(info.configurationValue);
    }
    await device.claimInterface(info.interfaceNumber);
    if (info.alternateSetting !== 0 && typeof device.selectAlternateInterface === 'function') {
      await device.selectAlternateInterface(info.interfaceNumber, info.alternateSetting);
    }
    return new WebUsbBulkTransport(device, info);
  }

  async write(bytes) {
    const payload = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const res = await this.device.transferOut(this.info.epOut, payload);
    if (res.status !== 'ok') {
      throw new FastbootError(`USB transferOut failed with status=${res.status}`, 'USB_WRITE_FAILED');
    }
    if (res.bytesWritten !== payload.byteLength) {
      throw new FastbootError(`Short USB write: ${res.bytesWritten}/${payload.byteLength}`, 'USB_SHORT_WRITE');
    }
  }

  async read(length) {
    const res = await this.device.transferIn(this.info.epIn, length);
    if (res.status !== 'ok') {
      throw new FastbootError(`USB transferIn failed with status=${res.status}`, 'USB_READ_FAILED');
    }
    if (!res.data) {
      return new Uint8Array(0);
    }
    return new Uint8Array(res.data.buffer, res.data.byteOffset, res.data.byteLength);
  }

  async close() {
    try {
      await this.device.releaseInterface(this.info.interfaceNumber);
    } catch {
    }
    try {
      await this.device.close();
    } catch {
    }
  }
}

export class FastbootClient {
  constructor(transport, { onLog = null, chunkSize = DEFAULT_CHUNK_BYTES, sendZlp = false } = {}) {
    this.transport = transport;
    this.onLog = onLog;
    this.chunkSize = chunkSize;
    this.sendZlp = sendZlp;
    this.maxDownloadSize = DEFAULT_MAX_DOWNLOAD_BYTES;
  }

  static async requestDevice(usb = globalThis.navigator?.usb, options = {}) {
    if (!usb || typeof usb.requestDevice !== 'function') {
      throw new FastbootError('WebUSB is not available in this browser', 'NO_WEBUSB');
    }
    const device = await usb.requestDevice({ filters: [...FASTBOOT_USB_FILTERS] });
    const transport = await WebUsbBulkTransport.open(device);
    return new FastbootClient(transport, options);
  }

  log(msg) {
    if (this.onLog) {
      this.onLog(msg);
    }
  }

  async readResponse() {
    const info = [];
    const text = [];
    const readSize = Math.max(64, this.transport.packetSize || 64);
    while (true) {
      const raw = await this.transport.read(readSize);
      if (raw.byteLength < 4) {
        throw new FastbootError(`Truncated fastboot response (${raw.byteLength} B)`, 'BAD_RESPONSE');
      }
      const prefix = decoder.decode(raw.subarray(0, 4));
      const payload = decoder.decode(raw.subarray(4)).replace(/\0+$/, '');
      if (prefix === 'INFO') {
        info.push(payload);
        this.log(`[fastboot INFO] ${payload}`);
        continue;
      }
      if (prefix === 'TEXT') {
        text.push(payload);
        this.log(`[fastboot TEXT] ${payload}`);
        continue;
      }
      if (prefix === 'OKAY') {
        return { status: 'OKAY', payload, info, text };
      }
      if (prefix === 'DATA') {
        const expected = Number.parseInt(payload, 16);
        if (!Number.isFinite(expected) || expected < 0) {
          throw new FastbootError(`Invalid DATA size: ${payload}`, 'BAD_DATA_SIZE');
        }
        return { status: 'DATA', expected, payload, info, text };
      }
      if (prefix === 'FAIL') {
        throw new FastbootError(payload || 'Device returned FAIL', 'DEVICE_FAIL');
      }
      throw new FastbootError(`Unknown fastboot status prefix: ${prefix}`, 'BAD_PREFIX');
    }
  }

  async command(cmd) {
    const encoded = encoder.encode(cmd);
    if (encoded.byteLength > 64) {
      throw new FastbootError(`Fastboot command exceeds 64 bytes: ${cmd}`, 'CMD_TOO_LONG');
    }
    await this.transport.write(encoded);
    return this.readResponse();
  }

  async getVar(name) {
    const res = await this.command(`getvar:${name}`);
    if (res.status !== 'OKAY') {
      throw new FastbootError(`Unexpected status ${res.status} for getvar:${name}`);
    }
    return res.payload.trim();
  }

  async inspectMindOne() {
    const product = await this.getVar('product');
    if (!isAllowedProduct(product)) {
      throw new FastbootError(`Unexpected fastboot product "${product}" (expected g251, tb8781, or mindone)`, 'WRONG_PRODUCT');
    }
    const unlockedRaw = (await this.getVar('unlocked')).toLowerCase();
    const currentSlot = normalizeSlot(await this.getVar('current-slot'));
    let maxDownloadSize = DEFAULT_MAX_DOWNLOAD_BYTES;
    try {
      const rawMax = await this.getVar('max-download-size');
      const parsed = rawMax.startsWith('0x') || rawMax.startsWith('0X')
        ? Number.parseInt(rawMax, 16)
        : Number.parseInt(rawMax, 10);
      if (Number.isFinite(parsed) && parsed > 0) {
        maxDownloadSize = parsed;
      }
    } catch {
    }
    this.maxDownloadSize = maxDownloadSize;
    return {
      product,
      unlocked: unlockedRaw === 'yes',
      unlockedRaw,
      currentSlot,
      maxDownloadSize,
    };
  }

  async flashingUnlock() {
    this.log('[fastboot] sending flashing unlock (confirm on phone screen)');
    const res = await this.command('flashing unlock');
    if (res.status !== 'OKAY') {
      throw new FastbootError(`Unexpected unlock response: ${res.status}`);
    }
    return res;
  }

  async downloadBlob(blob, { onProgress = null } = {}) {
    const size = blob.size;
    if (size <= 0) {
      throw new FastbootError('Cannot download empty image', 'EMPTY_IMAGE');
    }
    if (size > this.maxDownloadSize) {
      throw new FastbootError(
        `Image size ${size} exceeds bootloader max-download-size ${this.maxDownloadSize}`,
        'IMAGE_TOO_LARGE',
      );
    }
    const hexSize = size.toString(16).padStart(8, '0');
    const dataResp = await this.command(`download:${hexSize}`);
    if (dataResp.status !== 'DATA' || dataResp.expected !== size) {
      throw new FastbootError(
        `Bootloader did not accept DATA:${hexSize} (got ${dataResp.status}:${dataResp.payload})`,
        'DATA_REJECTED',
      );
    }

    const packetSize = this.transport.packetSize || 512;
    let offset = 0;
    while (offset < size) {
      const end = Math.min(offset + this.chunkSize, size);
      const buf = new Uint8Array(await blob.slice(offset, end).arrayBuffer());
      await this.transport.write(buf);
      offset = end;
      if (onProgress) {
        onProgress(offset, size);
      }
    }
    if (this.sendZlp && size % packetSize === 0) {
      await this.transport.write(new Uint8Array(0));
    }

    const finalResp = await this.readResponse();
    if (finalResp.status !== 'OKAY') {
      throw new FastbootError(`Download failed with status ${finalResp.status}`);
    }
    return finalResp;
  }

  async flashPartition(partition, blob, { onProgress = null } = {}) {
    const safePartition = assertPartitionAllowed(partition);
    this.log(`[fastboot] downloading ${blob.size} B for ${safePartition}`);
    await this.downloadBlob(blob, { onProgress });
    this.log(`[fastboot] flashing ${safePartition}`);
    const res = await this.command(`flash:${safePartition}`);
    if (res.status !== 'OKAY') {
      throw new FastbootError(`Flash failed for ${safePartition}: ${res.status}`);
    }
    this.log(`[fastboot] flashed ${safePartition} OK`);
    return res;
  }

  async rebootRecovery() {
    this.log('[fastboot] rebooting to recovery');
    return this.command('reboot-recovery');
  }

  async rebootSystem() {
    this.log('[fastboot] rebooting to system');
    return this.command('reboot');
  }

  async close() {
    await this.transport.close();
  }
}
