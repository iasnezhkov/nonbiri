// SPDX-FileCopyrightText: 2026 The LineageOS Project
// SPDX-License-Identifier: Apache-2.0

export const ALLOWED_PARTITIONS = Object.freeze([
  'boot',
  'vendor_boot',
  'dtbo',
  'vbmeta',
  'vbmeta_system',
  'vbmeta_vendor',
]);

export const FORBIDDEN_PARTITIONS = Object.freeze(new Set([
  'preloader',
  'preloader_raw',
  'gpt',
  'nvram',
  'nvdata',
  'nvcfg',
  'protect1',
  'protect2',
  'proinfo',
  'seccfg',
  'frp',
  'otp',
  'super',
  'lk',
  'tee',
  'md1img',
  'scp',
  'sspm',
  'spmfw',
  'mcupm',
  'dpm',
  'gz',
  'pi_img',
  'metadata',
  'userdata',
]));

export const ALLOWED_PRODUCTS = Object.freeze(['g251', 'tb8781', 'mindone']);

export const COPY_PARTITIONS_FILENAME = 'copy-partitions-mindone.zip';

export const COMMUNITY_OTA_CERT_SHA256 =
  '57:D3:4B:5C:31:E6:81:46:37:ED:0D:11:9B:2B:2A:14:99:72:12:D4:EC:E0:E0:1B:7F:81:41:14:FF:23:0A:2C';

export function classifyOtaCert(fingerprint) {
  const normalized = String(fingerprint ?? '').trim().toUpperCase();
  if (!normalized) {
    return 'missing';
  }
  return normalized === COMMUNITY_OTA_CERT_SHA256 ? 'community' : 'custom';
}

export const ALLOWED_AB_PARTITIONS = Object.freeze(new Set([
  'boot',
  'vendor_boot',
  'dtbo',
  'system',
  'system_dlkm',
  'system_ext',
  'product',
  'vendor',
  'vendor_dlkm',
  'odm_dlkm',
  'vbmeta',
  'vbmeta_system',
  'vbmeta_vendor',
]));

export function stripSlotSuffix(partition) {
  if (typeof partition !== 'string') {
    return '';
  }
  return partition.trim().toLowerCase().replace(/_[ab]$/, '');
}

export function isPartitionAllowed(partition) {
  if (typeof partition !== 'string' || !/^[a-z0-9_]+$/i.test(partition.trim())) {
    return false;
  }
  const base = stripSlotSuffix(partition);
  if (FORBIDDEN_PARTITIONS.has(base)) {
    return false;
  }
  return ALLOWED_PARTITIONS.includes(base);
}

export function assertPartitionAllowed(partition) {
  if (!isPartitionAllowed(partition)) {
    throw new Error(`Refusing to flash forbidden or non-allowlisted partition: ${partition}`);
  }
  return partition.trim().toLowerCase();
}

export function isAllowedProduct(product) {
  if (typeof product !== 'string') {
    return false;
  }
  const normalized = product.trim().toLowerCase();
  return ALLOWED_PRODUCTS.some((token) => normalized.includes(token));
}

export function normalizeSlot(rawSlot) {
  if (typeof rawSlot !== 'string') {
    throw new Error(`Unexpected current-slot value: ${rawSlot}`);
  }
  const cleaned = rawSlot.trim().replace(/^_+/, '').toLowerCase();
  if (cleaned !== 'a' && cleaned !== 'b') {
    throw new Error(`Unexpected current-slot value: ${rawSlot}`);
  }
  return cleaned;
}

export function detectHostEnvironment(nav = globalThis.navigator) {
  const ua = String(nav?.userAgent ?? '');
  const plat = String(nav?.userAgentData?.platform ?? nav?.platform ?? '');
  const combined = `${plat} ${ua}`.toLowerCase();
  let os = 'unknown';
  if (combined.includes('android')) {
    os = 'android';
  } else if (combined.includes('iphone') || combined.includes('ipad') || combined.includes('ios')) {
    os = 'ios';
  } else if (combined.includes('mac')) {
    os = 'macos';
  } else if (combined.includes('win')) {
    os = 'windows';
  } else if (combined.includes('linux') || combined.includes('cros')) {
    os = 'linux';
  }
  const hasWebUsb = Boolean(nav && 'usb' in nav && nav.usb && typeof nav.usb.requestDevice === 'function');
  const isSecureContext = typeof globalThis.isSecureContext === 'boolean' ? globalThis.isSecureContext : true;
  return {
    os,
    hasWebUsb,
    isSecureContext,
    isMacVerified: os === 'macos',
    needsWinUsbDriver: os === 'windows',
    needsUdevRules: os === 'linux',
  };
}
