// SPDX-FileCopyrightText: 2026 The LineageOS Project
// SPDX-License-Identifier: Apache-2.0

export const ADB_USB_FILTERS = Object.freeze([
  { classCode: 0xff, subclassCode: 0x42, protocolCode: 0x01 },
  { vendorId: 0x0e8d, productId: 0x201c },
  { vendorId: 0x18d1, productId: 0x4ee7 },
  { vendorId: 0x18d1, productId: 0xd001 },
]);

export const A_CNXN = 0x4e584e43;
export const A_AUTH = 0x48545541;
export const A_OPEN = 0x4e45504f;
export const A_OKAY = 0x59414b4f;
export const A_CLSE = 0x45534c43;
export const A_WRTE = 0x45545257;

export const ADB_VERSION = 0x01000001;
export const ADB_MAX_PAYLOAD = 1024 * 1024;
export const SIDELOAD_BLOCK_SIZE = 65536;

const HEADER_BYTES = 24;
const EXIT_SUCCESS = 'DONEDONE';
const EXIT_FAILURE = 'FAILFAIL';
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: false });

export class AdbSideloadError extends Error {
  constructor(message, code = 'ADB_SIDELOAD_ERROR') {
    super(message);
    this.name = 'AdbSideloadError';
    this.code = code;
  }
}

export function payloadChecksum(bytes) {
  let sum = 0;
  for (let i = 0; i < bytes.length; i += 1) {
    sum = (sum + bytes[i]) >>> 0;
  }
  return sum;
}

export function encodeAdbHeader(command, arg0, arg1, payload) {
  const data = payload ?? new Uint8Array(0);
  const header = new Uint8Array(HEADER_BYTES);
  const view = new DataView(header.buffer);
  view.setUint32(0, command >>> 0, true);
  view.setUint32(4, arg0 >>> 0, true);
  view.setUint32(8, arg1 >>> 0, true);
  view.setUint32(12, data.byteLength >>> 0, true);
  view.setUint32(16, payloadChecksum(data), true);
  view.setUint32(20, (command ^ 0xffffffff) >>> 0, true);
  return header;
}

export function decodeAdbHeader(bytes) {
  if (bytes.byteLength !== HEADER_BYTES) {
    throw new AdbSideloadError(`Expected 24-byte ADB header, got ${bytes.byteLength}`, 'BAD_HEADER_LEN');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, HEADER_BYTES);
  const command = view.getUint32(0, true);
  const arg0 = view.getUint32(4, true);
  const arg1 = view.getUint32(8, true);
  const dataLength = view.getUint32(12, true);
  const dataCheck = view.getUint32(16, true);
  const magic = view.getUint32(20, true);
  if (((command ^ 0xffffffff) >>> 0) !== magic) {
    throw new AdbSideloadError(`Corrupt ADB packet magic: cmd=0x${command.toString(16)} magic=0x${magic.toString(16)}`, 'BAD_MAGIC');
  }
  return { command, arg0, arg1, dataLength, dataCheck, magic };
}

export function findAdbInterface(device) {
  for (const cfg of device.configurations ?? []) {
    for (const iface of cfg.interfaces ?? []) {
      for (const alt of iface.alternates ?? []) {
        const isAdb = alt.interfaceClass === 0xff && alt.interfaceSubclass === 0x42 && alt.interfaceProtocol === 0x01;
        const epIn = (alt.endpoints ?? []).find((ep) => ep.direction === 'in' && ep.type === 'bulk');
        const epOut = (alt.endpoints ?? []).find((ep) => ep.direction === 'out' && ep.type === 'bulk');
        if (isAdb && epIn && epOut) {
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
  throw new AdbSideloadError('No ADB bulk interface (0xFF/0x42/0x01) found on selected USB device', 'NO_INTERFACE');
}

export class WebUsbAdbTransport {
  constructor(device, endpointInfo) {
    this.device = device;
    this.info = endpointInfo;
    this.packetSize = endpointInfo.packetSize || 512;
  }

  static async open(device) {
    if (!device.opened) {
      await device.open();
    }
    const info = findAdbInterface(device);
    if (!device.configuration || device.configuration.configurationValue !== info.configurationValue) {
      await device.selectConfiguration(info.configurationValue);
    }
    await device.claimInterface(info.interfaceNumber);
    if (info.alternateSetting !== 0 && typeof device.selectAlternateInterface === 'function') {
      await device.selectAlternateInterface(info.interfaceNumber, info.alternateSetting);
    }
    return new WebUsbAdbTransport(device, info);
  }

  async write(bytes) {
    const payload = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const res = await this.device.transferOut(this.info.epOut, payload);
    if (res.status !== 'ok') {
      throw new AdbSideloadError(`ADB USB write failed: status=${res.status}`, 'USB_WRITE_FAILED');
    }
    if (res.bytesWritten !== payload.byteLength) {
      throw new AdbSideloadError(`ADB short USB write: ${res.bytesWritten}/${payload.byteLength}`, 'USB_SHORT_WRITE');
    }
  }

  async read(length) {
    const res = await this.device.transferIn(this.info.epIn, length);
    if (res.status !== 'ok') {
      throw new AdbSideloadError(`ADB USB read failed: status=${res.status}`, 'USB_READ_FAILED');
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

export class AdbSideloadClient {
  constructor(transport, { onLog = null } = {}) {
    this.transport = transport;
    this.onLog = onLog;
    this.maxPayload = 4096;
    this.banner = '';
    this.nextLocalId = 1;
    this.rxOverflow = new Uint8Array(0);
  }

  static async requestDevice(usb = globalThis.navigator?.usb, options = {}) {
    if (!usb || typeof usb.requestDevice !== 'function') {
      throw new AdbSideloadError('WebUSB is not available in this browser', 'NO_WEBUSB');
    }
    const device = await usb.requestDevice({ filters: [...ADB_USB_FILTERS] });
    const transport = await WebUsbAdbTransport.open(device);
    return new AdbSideloadClient(transport, options);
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

  async connect() {
    const hostBanner = encoder.encode('host::features=cmd,stat_v2,shell_v2\0');
    await this.sendPacket(A_CNXN, ADB_VERSION, ADB_MAX_PAYLOAD, hostBanner);
    const resp = await this.readPacket();
    if (resp.command === A_AUTH) {
      throw new AdbSideloadError(
        'Device requested ADB authentication (it appears to be in normal Android OS). Boot into LineageOS Recovery and choose Apply update -> Apply from ADB.',
        'AUTH_REQUIRED',
      );
    }
    if (resp.command !== A_CNXN) {
      throw new AdbSideloadError(`Expected CNXN from recovery, got 0x${resp.command.toString(16)}`, 'BAD_CNXN');
    }
    this.maxPayload = Math.max(4096, Math.min(ADB_MAX_PAYLOAD, resp.arg1 || 4096));
    this.banner = decoder.decode(resp.data).replace(/\0+$/, '');
    this.log(`[adb] connected: ${this.banner} (maxPayload=${this.maxPayload})`);
    if (!this.banner.startsWith('sideload:')) {
      this.log(`[adb] warning: banner is "${this.banner}", expected "sideload::"`);
    }
    return { banner: this.banner, maxPayload: this.maxPayload };
  }

  async sideload(blob, { blockSize = SIDELOAD_BLOCK_SIZE, onProgress = null } = {}) {
    const totalSize = blob.size;
    if (totalSize <= 0) {
      throw new AdbSideloadError('Cannot sideload empty package', 'EMPTY_PACKAGE');
    }
    const localId = this.nextLocalId;
    this.nextLocalId += 1;
    const service = `sideload-host:${totalSize}:${blockSize}\0`;
    this.log(`[adb] opening ${service.slice(0, -1)}`);
    await this.sendPacket(A_OPEN, localId, 0, encoder.encode(service));

    let remoteId = 0;
    const pendingChunks = [];

    while (remoteId === 0) {
      const pkt = await this.readPacket();
      if (pkt.command === A_OKAY && pkt.arg1 === localId) {
        remoteId = pkt.arg0;
        break;
      }
      if (pkt.command === A_CLSE && pkt.arg1 === localId) {
        throw new AdbSideloadError('Recovery rejected sideload-host stream (ensure Apply from ADB is active)', 'OPEN_REJECTED');
      }
    }

    let rxBuf = new Uint8Array(0);
    const appendRx = (chunk) => {
      if (chunk.byteLength === 0) {
        return;
      }
      const next = new Uint8Array(rxBuf.byteLength + chunk.byteLength);
      next.set(rxBuf, 0);
      next.set(chunk, rxBuf.byteLength);
      rxBuf = next;
    };

    const readCommand8 = async () => {
      while (rxBuf.byteLength < 8) {
        if (pendingChunks.length > 0) {
          appendRx(pendingChunks.shift());
          continue;
        }
        const pkt = await this.readPacket();
        if (pkt.command === A_WRTE && pkt.arg0 === remoteId && pkt.arg1 === localId) {
          await this.sendPacket(A_OKAY, localId, remoteId);
          appendRx(pkt.data);
          continue;
        }
        if (pkt.command === A_CLSE && pkt.arg1 === localId) {
          throw new AdbSideloadError('Recovery closed sideload stream unexpectedly', 'STREAM_CLOSED');
        }
      }
      const cmd = decoder.decode(rxBuf.subarray(0, 8));
      rxBuf = rxBuf.subarray(8);
      return cmd;
    };

    const writeStreamData = async (bytes) => {
      let pos = 0;
      while (pos < bytes.byteLength) {
        const end = Math.min(pos + this.maxPayload, bytes.byteLength);
        const slice = bytes.subarray(pos, end);
        await this.sendPacket(A_WRTE, localId, remoteId, slice);
        while (true) {
          const pkt = await this.readPacket();
          if (pkt.command === A_OKAY && pkt.arg0 === remoteId && pkt.arg1 === localId) {
            break;
          }
          if (pkt.command === A_WRTE && pkt.arg0 === remoteId && pkt.arg1 === localId) {
            await this.sendPacket(A_OKAY, localId, remoteId);
            pendingChunks.push(pkt.data);
            continue;
          }
          if (pkt.command === A_CLSE && pkt.arg1 === localId) {
            throw new AdbSideloadError('Recovery closed stream during block write', 'WRITE_CLOSED');
          }
        }
        pos = end;
      }
    };

    let bytesTransferred = 0;
    const startedAt = Date.now();
    let lastLoggedPct = -1;

    while (true) {
      const cmd = await readCommand8();
      if (cmd === EXIT_SUCCESS) {
        await this.sendPacket(A_CLSE, localId, remoteId);
        const elapsedMs = Math.max(1, Date.now() - startedAt);
        if (onProgress) {
          onProgress({
            percent: 100,
            bytesTransferred,
            totalSize,
            ratio: bytesTransferred / totalSize,
            bytesPerSec: Math.round((bytesTransferred * 1000) / elapsedMs),
          });
        }
        this.log(`[adb] sideload finished: DONEDONE (${(bytesTransferred / totalSize).toFixed(2)}x)`);
        return { status: EXIT_SUCCESS, bytesTransferred, totalSize };
      }
      if (cmd === EXIT_FAILURE) {
        await this.sendPacket(A_CLSE, localId, remoteId);
        throw new AdbSideloadError('Recovery reported FAILFAIL during sideload', 'SIDELOAD_FAILED');
      }
      if (!/^\d{8}$/.test(cmd)) {
        throw new AdbSideloadError(`Unexpected sideload-host command: "${cmd}"`, 'BAD_SIDELOAD_CMD');
      }

      const block = Number.parseInt(cmd, 10);
      const offset = block * blockSize;
      if (offset >= totalSize) {
        throw new AdbSideloadError(`Requested block ${block} (offset ${offset}) past EOF (${totalSize})`, 'BLOCK_OUT_OF_RANGE');
      }
      const toWrite = Math.min(blockSize, totalSize - offset);
      const data = new Uint8Array(await blob.slice(offset, offset + toWrite).arrayBuffer());
      await writeStreamData(data);

      bytesTransferred += toWrite;
      const percent = Math.min(99, Math.floor((bytesTransferred * 47) / totalSize));
      const elapsedMs = Math.max(1, Date.now() - startedAt);
      if (onProgress) {
        onProgress({
          percent,
          bytesTransferred,
          totalSize,
          ratio: bytesTransferred / totalSize,
          bytesPerSec: Math.round((bytesTransferred * 1000) / elapsedMs),
        });
      }
      if (percent !== lastLoggedPct && percent % 10 === 0) {
        this.log(`[adb] sideload serving ~${percent}% (${(bytesTransferred / (1024 * 1024)).toFixed(1)} MiB)`);
        lastLoggedPct = percent;
      }
    }
  }

  async close() {
    await this.transport.close();
  }
}
