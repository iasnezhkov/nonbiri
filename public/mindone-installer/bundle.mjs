// SPDX-FileCopyrightText: 2026 The LineageOS Project
// SPDX-License-Identifier: Apache-2.0

import {
  ALLOWED_AB_PARTITIONS,
  ALLOWED_PARTITIONS,
  COPY_PARTITIONS_FILENAME,
  FORBIDDEN_PARTITIONS,
  classifyOtaCert,
} from './policy.mjs';
import { sha256Blob } from './sha256-stream.mjs';

function basename(name) {
  const parts = String(name ?? '').split(/[\\/]/);
  return parts[parts.length - 1] || '';
}

export function parseSha256Sums(text) {
  const entries = new Map();
  const lines = String(text ?? '').split(/\r?\n/);
  for (const raw of lines) {
    const stripped = raw.trim();
    if (!stripped) {
      continue;
    }
    const match = /^([0-9a-fA-F]{64})\s+\*?(.+)$/.exec(stripped);
    if (!match) {
      throw new Error(`Malformed SHA256SUMS line: ${stripped}`);
    }
    const digest = match[1].toLowerCase();
    const name = basename(match[2].trim());
    if (!name) {
      throw new Error(`Malformed SHA256SUMS filename: ${stripped}`);
    }
    if (entries.has(name)) {
      throw new Error(`Duplicate SHA256SUMS entry: ${name}`);
    }
    entries.set(name, digest);
  }
  if (entries.size === 0) {
    throw new Error('Empty SHA256SUMS file');
  }
  return entries;
}

export function validateReleaseManifest(manifest, expectedHashes) {
  if (!manifest || typeof manifest !== 'object') {
    throw new Error('Invalid release-manifest.json object');
  }
  if (Array.isArray(manifest.ab_partitions)) {
    const bad = manifest.ab_partitions.filter((p) => FORBIDDEN_PARTITIONS.has(String(p).toLowerCase()));
    if (bad.length > 0) {
      throw new Error(`Manifest contains forbidden firmware partitions: ${bad.join(', ')}`);
    }
    const unexpected = manifest.ab_partitions.filter((p) => !ALLOWED_AB_PARTITIONS.has(String(p).toLowerCase()));
    if (unexpected.length > 0) {
      throw new Error(`Manifest contains unexpected AB partitions: ${unexpected.join(', ')}`);
    }
  }
  const sizeByName = new Map();
  for (const item of manifest.artifacts ?? []) {
    const name = basename(item?.name || item?.filename || '');
    const sha = typeof item?.sha256 === 'string' ? item.sha256.toLowerCase() : '';
    if (!name) {
      continue;
    }
    if (expectedHashes && expectedHashes.has(name) && sha && expectedHashes.get(name) !== sha) {
      throw new Error(`Manifest vs SHA256SUMS mismatch for ${name}`);
    }
    if (typeof item?.size === 'number' && Number.isFinite(item.size)) {
      sizeByName.set(name, item.size);
    }
  }
  return sizeByName;
}

export function indexSelectedFiles(fileList) {
  const byName = new Map();
  for (const file of fileList ?? []) {
    if (!file || typeof file.name !== 'string') {
      continue;
    }
    const name = basename(file.name);
    if (!name) {
      continue;
    }
    byName.set(name, file);
  }
  return byName;
}

export async function verifyReleaseBundle(fileList, { onFileProgress = null } = {}) {
  const files = fileList instanceof Map ? fileList : indexSelectedFiles(fileList);
  const sumsFile = files.get('SHA256SUMS');
  if (!sumsFile) {
    throw new Error('Missing SHA256SUMS in selected release files');
  }
  const expectedHashes = parseSha256Sums(await sumsFile.text());

  let manifest = null;
  let expectedSizes = new Map();
  const manifestFile = files.get('release-manifest.json');
  if (manifestFile) {
    const manifestText = await manifestFile.text();
    if (expectedHashes.has('release-manifest.json')) {
      const actualManifestSha = await sha256Blob(manifestFile);
      if (actualManifestSha !== expectedHashes.get('release-manifest.json')) {
        throw new Error('SHA-256 mismatch for release-manifest.json');
      }
    }
    manifest = JSON.parse(manifestText);
    expectedSizes = validateReleaseManifest(manifest, expectedHashes);
  }

  const verifyOne = async (filename, fileObj) => {
    if (!expectedHashes.has(filename)) {
      throw new Error(`File missing from SHA256SUMS: ${filename}`);
    }
    if (expectedSizes.has(filename) && fileObj.size !== expectedSizes.get(filename)) {
      throw new Error(`Size mismatch for ${filename}: got ${fileObj.size}, expected ${expectedSizes.get(filename)}`);
    }
    const expected = expectedHashes.get(filename);
    const actual = await sha256Blob(fileObj, {
      onProgress: (done, total) => {
        if (onFileProgress) {
          onFileProgress({ filename, done, total, status: 'hashing' });
        }
      },
    });
    if (actual !== expected) {
      throw new Error(`SHA-256 mismatch for ${filename}: got ${actual}, expected ${expected}`);
    }
    if (onFileProgress) {
      onFileProgress({ filename, done: fileObj.size, total: fileObj.size, status: 'verified', sha256: actual });
    }
    return { filename, file: fileObj, size: fileObj.size, sha256: actual };
  };

  const images = {};
  for (const part of ALLOWED_PARTITIONS) {
    if (FORBIDDEN_PARTITIONS.has(part)) {
      throw new Error(`Forbidden partition in allowlist: ${part}`);
    }
    const filename = `${part}.img`;
    const fileObj = files.get(filename);
    if (!fileObj) {
      throw new Error(`Missing required image: ${filename}`);
    }
    images[part] = await verifyOne(filename, fileObj);
  }

  const copyFile = files.get(COPY_PARTITIONS_FILENAME);
  if (!copyFile) {
    throw new Error(`Missing required package: ${COPY_PARTITIONS_FILENAME}`);
  }
  const copyZip = await verifyOne(COPY_PARTITIONS_FILENAME, copyFile);

  const romCandidates = [...files.entries()]
    .filter(([name]) => /^lineage-.*\.zip$/i.test(name))
    .sort(([a], [b]) => a.localeCompare(b));
  if (romCandidates.length !== 1) {
    throw new Error(`Expected exactly one lineage-*.zip in selected files, found ${romCandidates.length}`);
  }
  const [romName, romFileObj] = romCandidates[0];
  const romZip = await verifyOne(romName, romFileObj);

  return {
    images,
    copyZip,
    romZip,
    manifest,
    otaCertStatus: classifyOtaCert(manifest?.ota_cert_sha256),
    expectedHashes,
  };
}

export async function verifyGappsPackage(gappsFile, { sidecarFile = null, expectedSha256 = '', onProgress = null } = {}) {
  if (!gappsFile) {
    throw new Error('No GApps zip selected');
  }
  let targetSha = String(expectedSha256 ?? '').trim().toLowerCase();
  if (sidecarFile) {
    const raw = (await sidecarFile.text()).trim();
    const token = raw.split(/\s+/)[0]?.toLowerCase() ?? '';
    if (!/^[0-9a-f]{64}$/.test(token)) {
      throw new Error(`Invalid GApps sha256 sidecar file: ${sidecarFile.name}`);
    }
    if (targetSha && targetSha !== token) {
      throw new Error(`GApps sidecar SHA-256 conflicts with manifest recommendation`);
    }
    targetSha = token;
  }
  const actual = await sha256Blob(gappsFile, { onProgress });
  if (targetSha && actual !== targetSha) {
    throw new Error(`GApps SHA-256 mismatch: got ${actual}, expected ${targetSha}`);
  }
  return {
    filename: basename(gappsFile.name),
    file: gappsFile,
    size: gappsFile.size,
    sha256: actual,
    verifiedAgainstExpected: Boolean(targetSha),
  };
}
