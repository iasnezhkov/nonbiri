// SPDX-FileCopyrightText: 2026 The LineageOS Project
// SPDX-License-Identifier: Apache-2.0

import { AdbDeviceClient } from './adb-device-usb.mjs';
import { AdbSideloadClient } from './adb-sideload-usb.mjs';
import {
  indexSelectedFiles,
  parseSha256Sums,
  validateReleaseManifest,
  verifyGappsPackage,
  verifyReleaseBundle,
} from './bundle.mjs';
import { FastbootClient } from './fastboot-usb.mjs';
import {
  STEP_META,
  computeStepStatuses,
  formatElapsed,
  renderMindOnePhoneSvg,
  resolvePhoneScene,
} from './phone-preview.mjs';
import { ALLOWED_PARTITIONS, COPY_PARTITIONS_FILENAME, detectHostEnvironment } from './policy.mjs';

const FEED_PATH = '/updater/lineageos.json';
const ALLOWED_R2_PREFIX = 'https://dl.nonbiri.dev/releases/';
const OPFS_ROOT_DIR = 'mindone-r2-cache';

const state = {
  bundle: null,
  gapps: null,
  r2Release: null,
  r2Cached: false,
  adbClient: null,
  adbInfo: null,
  adbSkipped: false,
  fbClient: null,
  fbInfo: null,
  busy: false,
  busyStep: null,
  activity: null,
  progressPct: 0,
  progressLabel: '',
  elapsedSec: 0,
  romStalledAt47: false,
  imagesFlashed: false,
  rebootedRecovery: false,
  copySideloaded: false,
  romSideloaded: false,
  gappsSideloaded: false,
  manualComboOpen: false,
  previewOverrideStep: null,
};

const el = (id) => document.getElementById(id);

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GiB`;
  }
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
  }
  if (bytes >= 1024) {
    return `${(bytes / 1024).toFixed(1)} KiB`;
  }
  return `${bytes} B`;
}

function appendLog(line) {
  const box = el('log-output');
  const stamp = new Date().toISOString().slice(11, 23);
  box.textContent += `[${stamp}] ${line}\n`;
  box.scrollTop = box.scrollHeight;
}

function setStatus(id, text, kind = '') {
  const node = el(id);
  node.textContent = text;
  node.className = 'status-line';
  if (kind === 'ok') {
    node.classList.add('status-ok');
  } else if (kind === 'err') {
    node.classList.add('status-err');
  } else {
    node.classList.add('muted');
  }
}

function setProgress(prefix, pct, label) {
  const wrap = el(`${prefix}-progress-wrap`);
  wrap.classList.remove('hidden');
  el(`${prefix}-progress`).value = Math.max(0, Math.min(100, Math.round(pct)));
  el(`${prefix}-progress-pct`).textContent = `${Math.round(pct)}%`;
  el(`${prefix}-progress-label`).textContent = label;
}

function renderMetaGrid(containerId, pairs) {
  const grid = el(containerId);
  grid.replaceChildren();
  for (const [label, value] of pairs) {
    const item = document.createElement('div');
    item.className = 'meta-item';
    const l = document.createElement('span');
    l.className = 'meta-label';
    l.textContent = label;
    const v = document.createElement('span');
    v.className = 'meta-val';
    v.textContent = String(value);
    item.append(l, v);
    grid.append(item);
  }
  grid.classList.remove('hidden');
}

function preflightComplete() {
  return el('chk-stock-ota').checked && el('chk-backup').checked && el('chk-power').checked;
}

function buildSnapshot() {
  return {
    preflightComplete: preflightComplete(),
    hasBundle: Boolean(state.bundle),
    hasGapps: Boolean(state.gapps),
    adbConnected: Boolean(state.adbClient),
    adbUnlocked: Boolean(state.adbInfo?.unlocked),
    adbNeedsOemUnlock: Boolean(state.adbInfo && state.adbInfo.isMindOne && !state.adbInfo.unlocked && !state.adbInfo.oemUnlockAllowed),
    battery: state.adbInfo?.battery ?? null,
    fbConnected: Boolean(state.fbClient),
    fbUnlocked: Boolean(state.fbClient && state.fbInfo && state.fbInfo.unlocked),
    slot: state.fbInfo?.currentSlot || state.adbInfo?.slot || 'a',
    imagesFlashed: state.imagesFlashed,
    rebootedRecovery: state.rebootedRecovery,
    recoveryOpened: el('chk-recovery-ready').checked,
    copySideloaded: state.copySideloaded,
    formatted: el('chk-formatted').checked,
    romSideloaded: state.romSideloaded,
    slotSwitched: el('chk-slot-switched').checked,
    gappsSideloaded: state.gappsSideloaded,
    busyStep: state.busyStep,
    activity: state.activity,
    progressPct: state.progressPct,
    progressLabel: state.progressLabel,
    elapsedSec: state.elapsedSec,
    romStalledAt47: state.romStalledAt47,
    manualComboOpen: state.manualComboOpen,
  };
}

function renderStepProgressAndPhone() {
  const snap = buildSnapshot();
  const { statuses, doneCount } = computeStepStatuses(snap);

  el('overall-progress-badge').textContent = `${doneCount} / ${STEP_META.length} steps done`;

  const strip = el('step-strip');
  strip.replaceChildren();
  for (const item of statuses) {
    const meta = STEP_META[item.step];
    const card = el(`step-${item.step}`);
    const badge = el(`badge-step-${item.step}`);
    const num = el(`num-step-${item.step}`);

    card.classList.toggle('card-done', item.status === 'done');
    card.classList.toggle('card-active', item.status === 'active');
    card.classList.toggle('card-busy', item.status === 'busy');

    badge.textContent = item.status === 'done' ? 'Done' : item.label;
    badge.className = `step-badge step-badge-${item.status}`;
    num.textContent = item.status === 'done' ? '✓' : String(item.step);

    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `step-pill step-pill-${item.status}`;
    const pNum = document.createElement('span');
    pNum.className = 'step-pill-num';
    pNum.textContent = item.status === 'done' ? '✓' : String(item.step);
    const pTxt = document.createElement('span');
    pTxt.textContent = meta.short;
    pill.append(pNum, pTxt);
    pill.addEventListener('click', () => {
      state.previewOverrideStep = item.step;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      renderStepProgressAndPhone();
    });
    strip.append(pill);
  }

  const scene = resolvePhoneScene(snap, state.previewOverrideStep);
  renderMindOnePhoneSvg(el('phone-svg-mount'), scene);
  el('phone-badge').textContent = scene.badge;
  el('phone-title').textContent = scene.title;
  el('phone-caption').textContent = scene.caption;
  el('phone-action-hint').textContent = scene.actionHint;
  el('phone-nav-pos').textContent = state.previewOverrideStep === null
    ? `Live · ${scene.step} / 8`
    : `Step ${scene.step} / 8`;
  el('btn-phone-auto').classList.toggle('hidden', state.previewOverrideStep === null);
}

function renderPostRomPrompt() {
  const box = el('post-rom-prompt-callout');
  if (!state.romSideloaded) {
    box.classList.add('hidden');
    return;
  }
  box.replaceChildren();
  const title = document.createElement('div');
  title.className = 'phone-action-title';
  title.textContent = 'On your MindOne screen right now';
  const ol = document.createElement('ol');
  ol.className = 'phone-steps';

  const lines = state.gapps
    ? [
        'Recovery asks: "Do you want to reboot to recovery now?" — tap Yes so MindOne switches to the newly flashed slot.',
        'Once Recovery restarts, tap Apply update → Apply from ADB, then continue to Step 8 below.',
      ]
    : [
        'Recovery asks: "Do you want to reboot to recovery now?" — tap No (not needed for vanilla LineageOS).',
        'Tap Reboot system now on MindOne to boot into LineageOS 24.',
      ];
  for (const text of lines) {
    const li = document.createElement('li');
    li.textContent = text;
    ol.append(li);
  }
  box.append(title, ol);
  box.classList.remove('hidden');
}

function refreshControls() {
  const env = detectHostEnvironment();
  const usbReady = env.hasWebUsb && env.isSecureContext;
  const readyPreflight = preflightComplete();
  const hasBundle = Boolean(state.bundle);
  const adbConnected = Boolean(state.adbClient);
  const adbMindOne = Boolean(state.adbInfo && state.adbInfo.isMindOne);
  const fbUnlocked = Boolean(state.fbClient && state.fbInfo && state.fbInfo.unlocked);

  const btnLoadR2 = el('btn-load-r2');
  if (btnLoadR2) {
    btnLoadR2.disabled = state.busy || !state.r2Release;
  }
  const btnClearR2 = el('btn-clear-r2-cache');
  if (btnClearR2) {
    btnClearR2.classList.toggle('hidden', !state.r2Cached);
    btnClearR2.disabled = state.busy;
  }

  el('adb-block').classList.toggle('hidden', state.adbSkipped);
  el('btn-show-adb').classList.toggle('hidden', !state.adbSkipped);
  el('btn-skip-adb').disabled = state.busy;
  el('btn-show-adb').disabled = state.busy;
  el('btn-connect-adb').disabled = state.busy || !usbReady;
  el('btn-recheck-adb').classList.toggle('hidden', !adbConnected);
  el('btn-recheck-adb').disabled = state.busy || !adbConnected;
  el('btn-adb-reboot-fb').classList.toggle('hidden', !adbConnected);
  el('btn-adb-reboot-fb').disabled = state.busy || !adbConnected || !adbMindOne;
  el('btn-disconnect-adb').classList.toggle('hidden', !adbConnected);
  el('btn-disconnect-adb').disabled = state.busy;

  el('btn-connect-fb').disabled = state.busy || !usbReady;
  el('btn-unlock-fb').classList.toggle('hidden', !state.fbClient || !state.fbInfo || state.fbInfo.unlocked);
  el('btn-unlock-fb').disabled = state.busy || !readyPreflight;
  el('btn-disconnect-fb').classList.toggle('hidden', !state.fbClient);
  el('btn-disconnect-fb').disabled = state.busy;

  el('btn-flash-images').disabled = state.busy || !readyPreflight || !hasBundle || !fbUnlocked;
  el('btn-reboot-recovery').disabled = state.busy || !state.fbClient;

  el('btn-sideload-copy').disabled = state.busy || !usbReady || !readyPreflight || !hasBundle;
  el('btn-sideload-rom').disabled =
    state.busy || !usbReady || !readyPreflight || !hasBundle || !el('chk-formatted').checked;

  const hasGapps = Boolean(state.gapps);
  el('gapps-stopgate').classList.toggle('hidden', !hasGapps);
  el('vanilla-finish').classList.toggle('hidden', hasGapps);
  el('btn-sideload-gapps').disabled =
    state.busy || !usbReady || !hasGapps || !el('chk-slot-switched').checked;

  renderPostRomPrompt();
  renderStepProgressAndPhone();
}

function renderEnvironmentBanners() {
  const env = detectHostEnvironment();
  const warnings = el('env-warnings');
  warnings.replaceChildren();

  const badge = el('env-badge');
  badge.textContent = `${env.os.toUpperCase()} · ${env.hasWebUsb ? 'WebUSB Ready' : 'No WebUSB'}`;

  const addBanner = (cls, title, body) => {
    const div = document.createElement('div');
    div.className = `callout ${cls}`;
    const strong = document.createElement('strong');
    strong.textContent = `${title}: `;
    div.append(strong, document.createTextNode(body));
    warnings.append(div);
  };

  if (!env.isSecureContext) {
    addBanner(
      'callout-danger',
      'Insecure context',
      'WebUSB requires HTTPS or http://localhost (127.0.0.1). Open this page over HTTPS or localhost.',
    );
  }
  if (!env.hasWebUsb) {
    addBanner(
      'callout-danger',
      'Browser not supported',
      'Use a desktop Chromium browser (Chrome, Edge, Brave). Firefox, Safari, and iOS browsers do not support WebUSB.',
    );
  }
  if (env.isMacVerified && env.hasWebUsb) {
    addBanner(
      'callout-ok',
      'macOS Chrome WebUSB verified',
      'Full Stock Android 15 → LineageOS 24 + GApps flow (ADB, Fastboot, and Recovery Sideload) is verified on macOS Chrome. Run "adb kill-server" first if Android platform-tools are installed so Chrome can claim USB.',
    );
  }
  if (env.needsWinUsbDriver) {
    addBanner(
      'callout-info',
      'Windows USB driver note',
      'Windows requires a WinUSB driver (Google USB Driver or Zadig) bound to MindOne Fastboot (0e8d:201c) and Recovery ADB interfaces.',
    );
  }
  if (env.needsUdevRules) {
    addBanner(
      'callout-info',
      'Linux USB permission note',
      'Ensure udev rules allow user access to 0e8d:201c, 0e8d:2000, 18d1:4ee0, 18d1:4ee7, and 18d1:d001, and run "adb kill-server" before connecting.',
    );
  }
}

function renderBundleTable(bundle) {
  const body = el('file-table-body');
  body.replaceChildren();
  const rows = [
    ...ALLOWED_PARTITIONS.map((part) => bundle.images[part]),
    bundle.copyZip,
    bundle.romZip,
  ];
  for (const item of rows) {
    const tr = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.textContent = item.filename;
    const tdSize = document.createElement('td');
    tdSize.textContent = formatBytes(item.size);
    const tdSha = document.createElement('td');
    tdSha.textContent = `${item.sha256.slice(0, 16)}…`;
    const tdOk = document.createElement('td');
    tdOk.textContent = 'Verified';
    tdOk.className = 'status-ok';
    tr.append(tdName, tdSize, tdSha, tdOk);
    body.append(tr);
  }
  el('file-table').classList.remove('hidden');

  if (bundle.manifest) {
    const certRaw = bundle.manifest.ota_cert_sha256 || '';
    const certLabel =
      bundle.otaCertStatus === 'community'
        ? `Community key OK (${certRaw.slice(0, 23)}…)`
        : bundle.otaCertStatus === 'custom'
          ? `NON-COMMUNITY KEY (${certRaw.slice(0, 23)}…)`
          : 'missing';
    const pairs = [
      ['Release tag', bundle.manifest.release_tag || 'n/a'],
      ['LineageOS', `${bundle.manifest.lineage_version || '24.0'} (${bundle.manifest.release_type || 'UNOFFICIAL'})`],
      ['Device', bundle.manifest.device || 'mindone'],
      ['OTA cert SHA-256', certLabel],
    ];
    renderMetaGrid('manifest-meta', pairs);
  } else {
    el('manifest-meta').classList.add('hidden');
  }
}

async function getOpfsReleaseDir(tag, create) {
  if (!navigator.storage || typeof navigator.storage.getDirectory !== 'function') {
    throw new Error('Browser storage (OPFS) is unavailable in this context; download the release folder from GitHub and use "Choose local folder".');
  }
  const root = await navigator.storage.getDirectory();
  const cacheRoot = await root.getDirectoryHandle(OPFS_ROOT_DIR, { create });
  if (create) {
    for await (const [entryName] of cacheRoot.entries()) {
      if (entryName !== tag) {
        await cacheRoot.removeEntry(entryName, { recursive: true }).catch(() => {});
      }
    }
  }
  return cacheRoot.getDirectoryHandle(tag, { create });
}

async function hasOpfsCachedRelease(tag, romFilename, romSize) {
  try {
    const dir = await getOpfsReleaseDir(tag, false);
    const handle = await dir.getFileHandle(romFilename);
    const file = await handle.getFile();
    return typeof romSize === 'number' && romSize > 0 ? file.size === romSize : file.size > 0;
  } catch {
    return false;
  }
}

function updateR2ButtonLabel() {
  const btn = el('btn-load-r2');
  if (!btn || !state.r2Release) {
    return;
  }
  const isJa = document.documentElement.lang === 'ja';
  const tag = state.r2Release.tag;
  if (state.r2Cached) {
    btn.textContent = isJa ? `キャッシュ済み ${tag} を検証（R2）` : `Verify cached ${tag} (R2)`;
  } else {
    btn.textContent = isJa ? `公式リリースを取得（${tag} · R2）` : `Download official release (${tag} · R2)`;
  }
}

async function discoverR2Release() {
  const btn = el('btn-load-r2');
  if (!btn) {
    return;
  }
  try {
    const resp = await fetch(FEED_PATH, { cache: 'no-cache' });
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const feed = await resp.json();
    const first = Array.isArray(feed) ? feed[0] : null;
    const rom = first && Array.isArray(first.files) ? first.files[0] : null;
    if (!rom || typeof rom.url !== 'string' || !rom.url.startsWith(ALLOWED_R2_PREFIX)) {
      throw new Error('No R2 release URL in updater feed');
    }
    const slash = rom.url.lastIndexOf('/');
    const baseUrl = rom.url.slice(0, slash);
    const tag = baseUrl.slice(ALLOWED_R2_PREFIX.length);
    if (!/^[A-Za-z0-9._-]+$/.test(tag) || !/^lineage-[A-Za-z0-9._-]+\.zip$/i.test(String(rom.filename || ''))) {
      throw new Error('Unexpected R2 release tag or filename');
    }
    state.r2Release = {
      tag,
      baseUrl,
      romFilename: rom.filename,
      romSize: typeof rom.size === 'number' ? rom.size : null,
      romSha256: typeof rom.sha256 === 'string' ? rom.sha256.toLowerCase() : '',
    };
    state.r2Cached = await hasOpfsCachedRelease(tag, rom.filename, state.r2Release.romSize);
    updateR2ButtonLabel();
    appendLog(`Official R2 release available: ${tag} (${baseUrl})`);
  } catch (err) {
    state.r2Release = null;
    btn.classList.add('hidden');
    appendLog(`R2 release auto-discovery skipped (${err.message}); local folder selection remains available.`);
  } finally {
    refreshControls();
  }
}

async function fetchToOpfsFile(dir, url, filename, expectedSize, onChunk) {
  if (typeof expectedSize === 'number' && expectedSize > 0) {
    try {
      const existingHandle = await dir.getFileHandle(filename);
      const existingFile = await existingHandle.getFile();
      if (existingFile.size === expectedSize) {
        onChunk(expectedSize);
        appendLog(`Reusing cached OPFS artifact: ${filename} (${formatBytes(expectedSize)})`);
        return existingFile;
      }
    } catch {
    }
  }
  const resp = await fetch(url, { mode: 'cors', cache: 'no-cache' });
  if (!resp.ok || !resp.body) {
    throw new Error(`Failed to fetch ${filename} from R2 (HTTP ${resp.status})`);
  }
  const fileHandle = await dir.getFileHandle(filename, { create: true });
  const writable = await fileHandle.createWritable();
  const reader = resp.body.getReader();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      await writable.write(value);
      onChunk(value.byteLength);
    }
    await writable.close();
  } catch (err) {
    await writable.abort().catch(() => {});
    await dir.removeEntry(filename).catch(() => {});
    throw err;
  }
  return fileHandle.getFile();
}

async function loadReleaseFromR2() {
  if (!state.r2Release) {
    return;
  }
  const { tag, baseUrl, romFilename, romSha256 } = state.r2Release;
  state.busy = true;
  state.busyStep = 1;
  state.previewOverrideStep = null;
  state.bundle = null;
  el('file-table').classList.add('hidden');
  el('manifest-meta').classList.add('hidden');
  setStatus('bundle-status', `Fetching ${tag} metadata from Cloudflare R2…`);
  setProgress('hash', 0, `Connecting to dl.nonbiri.dev (${tag})…`);
  refreshControls();
  try {
    const [sumsResp, manifestResp] = await Promise.all([
      fetch(`${baseUrl}/SHA256SUMS`, { mode: 'cors', cache: 'no-cache' }),
      fetch(`${baseUrl}/release-manifest.json`, { mode: 'cors', cache: 'no-cache' }),
    ]);
    if (!sumsResp.ok) {
      throw new Error(`Failed to fetch SHA256SUMS (HTTP ${sumsResp.status})`);
    }
    if (!manifestResp.ok) {
      throw new Error(`Failed to fetch release-manifest.json (HTTP ${manifestResp.status})`);
    }
    const sumsText = await sumsResp.text();
    const manifestText = await manifestResp.text();
    const expectedHashes = parseSha256Sums(sumsText);
    const manifest = JSON.parse(manifestText);
    const expectedSizes = validateReleaseManifest(manifest, expectedHashes);
    if (manifest.release_tag && manifest.release_tag !== tag) {
      throw new Error(`Release tag mismatch: manifest=${manifest.release_tag}, feed=${tag}`);
    }
    if (romSha256 && expectedHashes.get(romFilename) !== romSha256) {
      throw new Error(`Feed vs SHA256SUMS mismatch for ${romFilename}`);
    }

    const artifactNames = [
      ...ALLOWED_PARTITIONS.map((part) => `${part}.img`),
      COPY_PARTITIONS_FILENAME,
      romFilename,
    ];
    const totalExpected = artifactNames.reduce((acc, name) => acc + (expectedSizes.get(name) || 0), 0);
    const dir = await getOpfsReleaseDir(tag, true);

    const fileMap = new Map();
    fileMap.set('SHA256SUMS', new File([sumsText], 'SHA256SUMS', { type: 'text/plain' }));
    fileMap.set('release-manifest.json', new File([manifestText], 'release-manifest.json', { type: 'application/json' }));

    let downloadedBytes = 0;
    appendLog(`Loading ${artifactNames.length} artifacts for ${tag} from Cloudflare R2…`);
    for (const name of artifactNames) {
      const expectedSize = expectedSizes.get(name) || 0;
      const fileObj = await fetchToOpfsFile(dir, `${baseUrl}/${name}`, name, expectedSize, (delta) => {
        downloadedBytes += delta;
        const pct = totalExpected > 0 ? Math.min(100, (downloadedBytes * 100) / totalExpected) : 0;
        setProgress('hash', pct, `R2 download: ${name} (${formatBytes(downloadedBytes)} / ${formatBytes(totalExpected)})`);
      });
      fileMap.set(name, fileObj);
    }

    setStatus('bundle-status', 'Verifying SHA-256 checksums locally…');
    appendLog('Download complete; verifying SHA-256 checksums locally…');
    let bundle;
    try {
      bundle = await verifyReleaseBundle(fileMap, {
        onFileProgress: ({ filename, done, total }) => {
          const pct = total > 0 ? (done * 100) / total : 100;
          setProgress('hash', pct, `SHA-256: ${filename} (${formatBytes(done)} / ${formatBytes(total)})`);
        },
      });
    } catch (verifyErr) {
      const root = await navigator.storage.getDirectory();
      const cacheRoot = await root.getDirectoryHandle(OPFS_ROOT_DIR, { create: false }).catch(() => null);
      if (cacheRoot) {
        await cacheRoot.removeEntry(tag, { recursive: true }).catch(() => {});
      }
      state.r2Cached = false;
      updateR2ButtonLabel();
      throw verifyErr;
    }

    state.bundle = bundle;
    state.r2Cached = true;
    updateR2ButtonLabel();
    setProgress('hash', 100, 'All 8 release artifacts verified (R2)');
    renderBundleTable(bundle);
    const certSuffix =
      bundle.otaCertStatus === 'community'
        ? ' Community OTA signing key verified.'
        : bundle.otaCertStatus === 'custom'
          ? ' WARNING: non-community OTA signing key in manifest — verify release origin.'
          : '';
    setStatus(
      'bundle-status',
      `Verified from R2: 6 images, ${bundle.copyZip.filename}, and ${bundle.romZip.filename}.${certSuffix}`,
      bundle.otaCertStatus === 'custom' ? 'err' : 'ok',
    );
    appendLog(
      `R2 release bundle verified OK: ${bundle.romZip.filename} (otaCert=${bundle.otaCertStatus}${
        bundle.manifest?.ota_cert_sha256 ? ` ${bundle.manifest.ota_cert_sha256}` : ''
      })`,
    );
  } catch (err) {
    setStatus('bundle-status', `R2 load failed: ${err.message}`, 'err');
    appendLog(`ERROR [r2]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    refreshControls();
  }
}

async function clearR2Cache() {
  state.busy = true;
  refreshControls();
  try {
    if (navigator.storage && typeof navigator.storage.getDirectory === 'function') {
      const root = await navigator.storage.getDirectory();
      await root.removeEntry(OPFS_ROOT_DIR, { recursive: true }).catch(() => {});
    }
    state.r2Cached = false;
    updateR2ButtonLabel();
    appendLog('Cleared cached R2 release files from browser storage.');
  } finally {
    state.busy = false;
    refreshControls();
  }
}

async function handleReleaseSelection(fileList) {
  if (!fileList || fileList.length === 0) {
    return;
  }
  state.busy = true;
  state.busyStep = 1;
  state.previewOverrideStep = null;
  state.bundle = null;
  el('file-table').classList.add('hidden');
  el('manifest-meta').classList.add('hidden');
  setStatus('bundle-status', 'Verifying SHA-256 checksums locally…');
  refreshControls();
  try {
    appendLog(`Verifying ${fileList.length} selected release file(s)…`);
    const bundle = await verifyReleaseBundle(fileList, {
      onFileProgress: ({ filename, done, total }) => {
        const pct = total > 0 ? (done * 100) / total : 100;
        setProgress('hash', pct, `SHA-256: ${filename} (${formatBytes(done)} / ${formatBytes(total)})`);
      },
    });
    state.bundle = bundle;
    setProgress('hash', 100, 'All 8 release artifacts verified');
    renderBundleTable(bundle);
    const certSuffix =
      bundle.otaCertStatus === 'community'
        ? ' Community OTA signing key verified.'
        : bundle.otaCertStatus === 'custom'
          ? ' WARNING: non-community OTA signing key in manifest — verify release origin.'
          : '';
    setStatus(
      'bundle-status',
      `Verified 6 images, ${bundle.copyZip.filename}, and ${bundle.romZip.filename}.${certSuffix}`,
      bundle.otaCertStatus === 'custom' ? 'err' : 'ok',
    );
    appendLog(
      `Release bundle verified OK: ${bundle.romZip.filename} (otaCert=${bundle.otaCertStatus}${
        bundle.manifest?.ota_cert_sha256 ? ` ${bundle.manifest.ota_cert_sha256}` : ''
      })`,
    );
  } catch (err) {
    setStatus('bundle-status', `Verification failed: ${err.message}`, 'err');
    appendLog(`ERROR [bundle]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    refreshControls();
  }
}

async function handleGappsSelection(fileList) {
  if (!fileList || fileList.length === 0) {
    return;
  }
  state.busy = true;
  state.busyStep = 1;
  state.gapps = null;
  setStatus('gapps-status', 'Hashing GApps package…');
  refreshControls();
  try {
    const map = indexSelectedFiles(fileList);
    const zips = [...map.entries()].filter(([name]) => name.toLowerCase().endsWith('.zip'));
    if (zips.length !== 1) {
      throw new Error(`Select exactly one GApps .zip file (found ${zips.length})`);
    }
    const [zipName, zipFile] = zips[0];
    const sidecar = map.get(`${zipName}.sha256sum`) || map.get(`${zipName}.sha256`) || null;
    const rec = state.bundle?.manifest?.gapps_recommended;
    const expectedSha = rec && rec.name === zipName ? rec.sha256 || '' : '';
    const info = await verifyGappsPackage(zipFile, { sidecarFile: sidecar, expectedSha256: expectedSha });
    state.gapps = info;
    const badge = info.verifiedAgainstExpected ? 'SHA-256 matched sidecar/manifest' : `SHA-256 ${info.sha256.slice(0, 16)}… (no sidecar)`;
    setStatus('gapps-status', `Ready: ${info.filename} (${formatBytes(info.size)}) — ${badge}`, 'ok');
    appendLog(`GApps ready: ${info.filename} sha256=${info.sha256}`);
  } catch (err) {
    setStatus('gapps-status', `GApps error: ${err.message}`, 'err');
    appendLog(`ERROR [gapps]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    refreshControls();
  }
}

function renderAdbInspection(info) {
  const unlockText = info.unlocked
    ? 'Unlocked (ready)'
    : info.oemUnlockAllowed
      ? 'Locked (OEM unlock ON)'
      : 'Locked (OEM unlock OFF)';
  renderMetaGrid('adb-device-info', [
    ['Device / Model', `${info.device || '?'} / ${info.model || '?'}`],
    ['Current OS', info.osLabel],
    ['Active slot', info.slot ? `_${info.slot}` : 'unknown'],
    ['Bootloader', unlockText],
    ['Battery', info.battery !== null ? `${info.battery}%` : 'unknown'],
  ]);

  const guide = el('adb-guidance');
  if (!info.isMindOne) {
    guide.className = 'callout callout-danger';
    guide.textContent = `Connected device (${info.device || info.model || 'unknown'}) does not identify as iKKO MindOne. Disconnect before continuing.`;
    setStatus('adb-status', 'Non-MindOne device detected — reboot blocked for safety.', 'err');
    return;
  }

  if (!info.unlocked && !info.oemUnlockAllowed) {
    guide.className = 'callout callout-warn';
    guide.textContent =
      'Bootloader is locked and OEM unlocking is OFF. On MindOne open Settings -> System -> Developer options -> enable OEM unlocking, then click Re-check before rebooting to Fastboot.';
    setStatus('adb-status', 'MindOne connected. Enable OEM unlocking on the phone, then click Re-check.', 'err');
    return;
  }

  if (info.battery !== null && info.battery < 25) {
    guide.className = 'callout callout-warn';
    guide.textContent = `Battery is low (${info.battery}%). Charge MindOne above 30% before flashing.`;
    setStatus('adb-status', `MindOne connected (${info.osLabel}), but battery is low (${info.battery}%).`, 'err');
    return;
  }

  guide.className = 'callout callout-ok';
  guide.textContent = info.unlocked
    ? 'MindOne is verified and already unlocked. Click "Reboot to Fastboot" to jump straight to Option B without hardware key combos.'
    : 'MindOne is verified with OEM unlocking enabled. Click "Reboot to Fastboot", then unlock in Option B and confirm on the phone screen.';
  setStatus('adb-status', `Connected via ADB to MindOne (${info.osLabel}, slot _${info.slot || '?'}).`, 'ok');
}

async function connectAdb() {
  state.busy = true;
  state.busyStep = 2;
  state.activity = null;
  state.previewOverrideStep = null;
  setStatus('adb-status', 'Select MindOne in the browser USB picker…');
  el('adb-guidance').classList.add('hidden');
  refreshControls();
  try {
    if (state.adbClient) {
      await state.adbClient.close();
      state.adbClient = null;
      state.adbInfo = null;
    }
    const client = await AdbDeviceClient.requestDevice(navigator.usb, { onLog: appendLog });
    const conn = await client.connect({
      onWaitingForApproval: () => {
        state.activity = 'adb-approval';
        setStatus('adb-status', 'Tap "Allow" on the "Allow USB debugging?" prompt on the MindOne screen…');
        const guide = el('adb-guidance');
        guide.className = 'callout callout-info';
        guide.textContent =
          'Look at the MindOne screen and tap Allow on the "Allow USB debugging?" prompt (you can tick "Always allow from this computer").';
        renderStepProgressAndPhone();
      },
    });
    state.activity = null;
    if (conn.mode === 'sideload') {
      await client.close();
      const guide = el('adb-guidance');
      guide.className = 'callout callout-info';
      guide.textContent =
        'MindOne is already in Recovery ADB Sideload mode. You can proceed directly to Steps 5, 7, or 8.';
      setStatus('adb-status', 'Device is in Recovery ADB Sideload mode.', 'ok');
      return;
    }
    state.adbClient = client;
    setStatus('adb-status', 'Reading MindOne status over ADB…');
    const info = await client.inspectDevice();
    state.adbInfo = info;
    renderAdbInspection(info);
  } catch (err) {
    setStatus('adb-status', `ADB connect failed: ${err.message}`, 'err');
    appendLog(`ERROR [adb]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    state.activity = null;
    refreshControls();
  }
}

async function recheckAdb() {
  if (!state.adbClient) {
    return;
  }
  state.busy = true;
  state.busyStep = 2;
  setStatus('adb-status', 'Re-checking MindOne status over ADB…');
  refreshControls();
  try {
    const info = await state.adbClient.inspectDevice();
    state.adbInfo = info;
    renderAdbInspection(info);
  } catch (err) {
    setStatus('adb-status', `ADB re-check failed: ${err.message}`, 'err');
    appendLog(`ERROR [adb re-check]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    refreshControls();
  }
}

async function rebootAdbToFastboot() {
  if (!state.adbClient) {
    return;
  }
  state.busy = true;
  state.busyStep = 2;
  state.previewOverrideStep = null;
  setStatus('adb-status', 'Sending reboot:bootloader to MindOne…');
  refreshControls();
  try {
    await state.adbClient.reboot('bootloader');
    await state.adbClient.close();
    state.adbClient = null;
    state.adbInfo = null;
    el('adb-device-info').classList.add('hidden');
    const guide = el('adb-guidance');
    guide.className = 'callout callout-ok';
    guide.textContent =
      'MindOne is rebooting into Fastboot (~5 seconds). Once the Fastboot screen appears, click "Connect Fastboot (WebUSB)" in Option B below.';
    setStatus('adb-status', 'Sent reboot:bootloader. Continue with Option B (Fastboot) below.', 'ok');
    el('fb-block').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (err) {
    setStatus('adb-status', `Reboot to Fastboot failed: ${err.message}`, 'err');
    appendLog(`ERROR [adb reboot]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    refreshControls();
  }
}

async function disconnectAdb() {
  if (!state.adbClient) {
    return;
  }
  await state.adbClient.close();
  state.adbClient = null;
  state.adbInfo = null;
  el('adb-device-info').classList.add('hidden');
  el('adb-guidance').classList.add('hidden');
  setStatus('adb-status', 'ADB disconnected.');
  appendLog('ADB disconnected.');
  refreshControls();
}

async function connectFastboot() {
  state.busy = true;
  state.busyStep = 2;
  state.previewOverrideStep = null;
  setStatus('fb-status', 'Requesting Fastboot USB device…');
  refreshControls();
  try {
    if (state.fbClient) {
      await state.fbClient.close();
      state.fbClient = null;
      state.fbInfo = null;
    }
    const chunkSize = Number.parseInt(el('select-fb-chunk').value, 10) || 1048576;
    const sendZlp = el('chk-fb-zlp').checked;
    const client = await FastbootClient.requestDevice(navigator.usb, {
      onLog: appendLog,
      chunkSize,
      sendZlp,
    });
    const info = await client.inspectMindOne();
    state.fbClient = client;
    state.fbInfo = info;
    renderMetaGrid('fb-device-info', [
      ['Product', info.product],
      ['Bootloader unlocked', info.unlocked ? 'yes' : `no (${info.unlockedRaw})`],
      ['Active slot', `_${info.currentSlot}`],
      ['Max download', formatBytes(info.maxDownloadSize)],
    ]);
    if (info.unlocked) {
      setStatus('fb-status', `Connected to unlocked MindOne (${info.product}) on slot _${info.currentSlot}.`, 'ok');
    } else {
      setStatus('fb-status', `Connected to LOCKED MindOne (${info.product}). Unlock bootloader before flashing.`, 'err');
    }
    appendLog(`Fastboot ready: product=${info.product} unlocked=${info.unlocked} slot=_${info.currentSlot} chunk=${chunkSize} zlp=${sendZlp}`);
  } catch (err) {
    setStatus('fb-status', `Fastboot connect failed: ${err.message}`, 'err');
    appendLog(`ERROR [fastboot]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    refreshControls();
  }
}

async function unlockBootloader() {
  if (!state.fbClient) {
    return;
  }
  const confirmed = window.confirm(
    'Unlocking the bootloader will factory-reset and wipe all user data on MindOne. Proceed and confirm on the phone screen?',
  );
  if (!confirmed) {
    return;
  }
  state.busy = true;
  state.busyStep = 2;
  state.activity = 'fastboot-unlock';
  state.previewOverrideStep = null;
  setStatus('fb-status', 'Sending flashing unlock — press Volume Up on MindOne to confirm…');
  refreshControls();
  try {
    await state.fbClient.flashingUnlock();
  } catch (err) {
    setStatus('fb-status', `Unlock failed: ${err.message}`, 'err');
    appendLog(`ERROR [unlock]: ${err.message}`);
    state.busy = false;
    state.busyStep = null;
    state.activity = null;
    refreshControls();
    return;
  }
  try {
    const info = await state.fbClient.inspectMindOne();
    state.fbInfo = info;
    renderMetaGrid('fb-device-info', [
      ['Product', info.product],
      ['Bootloader unlocked', info.unlocked ? 'yes' : `no (${info.unlockedRaw})`],
      ['Active slot', `_${info.currentSlot}`],
      ['Max download', formatBytes(info.maxDownloadSize)],
    ]);
    setStatus(
      'fb-status',
      info.unlocked ? 'Bootloader unlocked.' : 'Unlock command accepted; reconnect after device reboots if needed.',
      info.unlocked ? 'ok' : '',
    );
  } catch (err) {
    appendLog(`[unlock] USB reset after unlock confirmation (${err.message}); reconnect Fastboot.`);
    if (state.fbClient) {
      await state.fbClient.close();
    }
    state.fbClient = null;
    state.fbInfo = null;
    el('fb-device-info').classList.add('hidden');
    setStatus(
      'fb-status',
      'Unlock accepted and device disconnected/reset. Wait for Fastboot (or reboot to Fastboot) and click Connect Fastboot again.',
      'ok',
    );
  } finally {
    state.busy = false;
    state.busyStep = null;
    state.activity = null;
    refreshControls();
  }
}

async function disconnectFastboot() {
  if (!state.fbClient) {
    return;
  }
  await state.fbClient.close();
  state.fbClient = null;
  state.fbInfo = null;
  el('fb-device-info').classList.add('hidden');
  setStatus('fb-status', 'Disconnected.');
  appendLog('Fastboot disconnected.');
  refreshControls();
}

async function flashSixImages() {
  if (!state.fbClient || !state.fbInfo || !state.bundle) {
    return;
  }
  state.busy = true;
  state.busyStep = 3;
  state.activity = 'flashing';
  state.progressPct = 0;
  state.progressLabel = 'Starting…';
  state.previewOverrideStep = null;
  setStatus('flash-status', 'Flashing 6 images to active slot…');
  refreshControls();
  try {
    const slot = state.fbInfo.currentSlot;
    for (let idx = 0; idx < ALLOWED_PARTITIONS.length; idx += 1) {
      const part = ALLOWED_PARTITIONS[idx];
      const target = `${part}_${slot}`;
      const artifact = state.bundle.images[part];
      await state.fbClient.flashPartition(target, artifact.file, {
        onProgress: (done, total) => {
          const overall = ((idx + done / Math.max(1, total)) / ALLOWED_PARTITIONS.length) * 100;
          const label = `[${idx + 1}/6] ${target} (${formatBytes(done)} / ${formatBytes(total)})`;
          state.progressPct = overall;
          state.progressLabel = `[${idx + 1}/6] ${target}`;
          setProgress('flash', overall, label);
          renderStepProgressAndPhone();
        },
      });
    }
    state.imagesFlashed = true;
    state.progressPct = 100;
    setProgress('flash', 100, 'All 6 images flashed OK');
    setStatus('flash-status', `Flashed 6/6 images to slot _${slot}. Proceed to Step 4.`, 'ok');
  } catch (err) {
    setStatus('flash-status', `Flash failed: ${err.message}`, 'err');
    appendLog(`ERROR [flash]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    state.activity = null;
    refreshControls();
  }
}

async function rebootToRecovery() {
  if (!state.fbClient) {
    return;
  }
  state.busy = true;
  state.busyStep = 4;
  state.previewOverrideStep = null;
  refreshControls();
  try {
    await state.fbClient.rebootRecovery();
    await state.fbClient.close();
    state.fbClient = null;
    state.fbInfo = null;
    state.rebootedRecovery = true;
    el('fb-device-info').classList.add('hidden');
    setStatus('fb-status', 'Rebooted into LineageOS Recovery. On MindOne tap Apply update → Apply from ADB.', 'ok');
  } catch (err) {
    setStatus('fb-status', `Reboot failed: ${err.message}`, 'err');
    appendLog(`ERROR [reboot-recovery]: ${err.message}`);
  } finally {
    state.busy = false;
    state.busyStep = null;
    refreshControls();
  }
}

async function runSideload({ fileInfo, progressPrefix, statusId, label, stepNum, activityName }) {
  state.busy = true;
  state.busyStep = stepNum;
  state.activity = activityName;
  state.progressPct = 0;
  state.elapsedSec = 0;
  state.romStalledAt47 = false;
  state.previewOverrideStep = null;
  setStatus(statusId, `Select MindOne Recovery USB device to sideload ${fileInfo.filename}…`);
  if (activityName === 'sideload-rom') {
    el('rom-pause-callout').classList.add('hidden');
  }
  if (activityName === 'sideload-gapps') {
    el('gapps-sig-callout').classList.remove('hidden');
  }
  refreshControls();

  const startedAt = Date.now();
  let lastProgressAt = Date.now();
  let lastPct = 0;
  const ticker = window.setInterval(() => {
    state.elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
    if (activityName === 'sideload-rom') {
      const pausedLong = lastPct >= 35 && Date.now() - lastProgressAt >= 4000;
      const in47Window = lastPct >= 44 && lastPct <= 50;
      if (pausedLong || in47Window) {
        state.romStalledAt47 = true;
        const callout = el('rom-pause-callout');
        callout.textContent =
          `Normal pause at ${Math.round(lastPct)}% (${formatElapsed(state.elapsedSec)} elapsed) — do not unplug USB! MindOne is verifying hashes and writing Step 1/2 → Step 2/2 on internal storage (typically 1–3 minutes). Watch the bottom log on the phone screen.`;
        callout.classList.remove('hidden');
      }
    }
    renderStepProgressAndPhone();
  }, 1000);

  let client = null;
  try {
    client = await AdbSideloadClient.requestDevice(navigator.usb, { onLog: appendLog });
    await client.connect();
    setStatus(statusId, `Sideloading ${fileInfo.filename}…`);
    const res = await client.sideload(fileInfo.file, {
      onProgress: ({ percent, bytesTransferred, bytesPerSec }) => {
        lastProgressAt = Date.now();
        lastPct = percent;
        state.progressPct = percent;
        const mbps = (bytesPerSec / (1024 * 1024)).toFixed(1);
        setProgress(progressPrefix, percent, `${label}: ${formatBytes(bytesTransferred)} (${mbps} MiB/s)`);
        if (activityName === 'sideload-rom' && percent >= 44 && percent <= 50) {
          state.romStalledAt47 = true;
        }
        renderStepProgressAndPhone();
      },
    });
    state.progressPct = 100;
    state.romStalledAt47 = false;
    if (activityName === 'sideload-rom') {
      el('rom-pause-callout').classList.add('hidden');
    }
    if (activityName === 'sideload-gapps') {
      el('gapps-sig-callout').classList.add('hidden');
    }
    setProgress(progressPrefix, 100, `${label} complete (${formatElapsed(state.elapsedSec)})`);
    setStatus(
      statusId,
      `Sideloaded ${fileInfo.filename} OK (${(res.bytesTransferred / res.totalSize).toFixed(2)}x transferred in ${formatElapsed(state.elapsedSec)}). Check phone screen.`,
      'ok',
    );
    return true;
  } catch (err) {
    setStatus(statusId, `Sideload failed: ${err.message}`, 'err');
    appendLog(`ERROR [sideload ${fileInfo.filename}]: ${err.message}`);
    return false;
  } finally {
    window.clearInterval(ticker);
    if (client) {
      await client.close();
    }
    state.busy = false;
    state.busyStep = null;
    state.activity = null;
    state.romStalledAt47 = false;
    refreshControls();
  }
}

function wireEvents() {
  for (const id of ['chk-stock-ota', 'chk-backup', 'chk-power', 'chk-recovery-ready', 'chk-formatted', 'chk-slot-switched']) {
    el(id).addEventListener('change', () => {
      state.previewOverrideStep = null;
      refreshControls();
    });
  }
  el('details-manual-combo').addEventListener('toggle', (ev) => {
    state.manualComboOpen = Boolean(ev.target.open);
    if (state.manualComboOpen) {
      state.previewOverrideStep = null;
    }
    renderStepProgressAndPhone();
  });

  el('btn-phone-prev').addEventListener('click', () => {
    const snap = buildSnapshot();
    const cur = state.previewOverrideStep !== null ? state.previewOverrideStep : resolvePhoneScene(snap).step;
    state.previewOverrideStep = Math.max(0, cur - 1);
    renderStepProgressAndPhone();
  });
  el('btn-phone-next').addEventListener('click', () => {
    const snap = buildSnapshot();
    const cur = state.previewOverrideStep !== null ? state.previewOverrideStep : resolvePhoneScene(snap).step;
    state.previewOverrideStep = Math.min(8, cur + 1);
    renderStepProgressAndPhone();
  });
  el('btn-phone-auto').addEventListener('click', () => {
    state.previewOverrideStep = null;
    renderStepProgressAndPhone();
  });

  if (el('btn-load-r2')) {
    el('btn-load-r2').addEventListener('click', loadReleaseFromR2);
  }
  if (el('btn-clear-r2-cache')) {
    el('btn-clear-r2-cache').addEventListener('click', clearR2Cache);
  }
  el('input-release-dir').addEventListener('change', (ev) => handleReleaseSelection(ev.target.files));
  el('input-release-files').addEventListener('change', (ev) => handleReleaseSelection(ev.target.files));
  el('input-gapps').addEventListener('change', (ev) => handleGappsSelection(ev.target.files));
  el('btn-clear-gapps').addEventListener('click', () => {
    state.gapps = null;
    state.gappsSideloaded = false;
    el('input-gapps').value = '';
    el('chk-slot-switched').checked = false;
    setStatus('gapps-status', 'No GApps package selected (vanilla LineageOS install).');
    refreshControls();
  });

  el('btn-connect-adb').addEventListener('click', connectAdb);
  el('btn-recheck-adb').addEventListener('click', recheckAdb);
  el('btn-adb-reboot-fb').addEventListener('click', rebootAdbToFastboot);
  el('btn-disconnect-adb').addEventListener('click', disconnectAdb);
  el('btn-skip-adb').addEventListener('click', async () => {
    if (state.adbClient) {
      await disconnectAdb();
    }
    state.adbSkipped = true;
    appendLog('Skipped optional ADB step; proceeding directly to Fastboot.');
    refreshControls();
    el('fb-block').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  el('btn-show-adb').addEventListener('click', () => {
    state.adbSkipped = false;
    refreshControls();
  });

  el('btn-connect-fb').addEventListener('click', connectFastboot);
  el('btn-unlock-fb').addEventListener('click', unlockBootloader);
  el('btn-disconnect-fb').addEventListener('click', disconnectFastboot);
  el('btn-flash-images').addEventListener('click', flashSixImages);
  el('btn-reboot-recovery').addEventListener('click', rebootToRecovery);

  el('btn-sideload-copy').addEventListener('click', async () => {
    if (!state.bundle) {
      return;
    }
    const ok = await runSideload({
      fileInfo: state.bundle.copyZip,
      progressPrefix: 'copy',
      statusId: 'copy-status',
      label: 'copy-partitions',
      stepNum: 5,
      activityName: 'sideload-copy',
    });
    if (ok) {
      state.copySideloaded = true;
      el('chk-recovery-ready').checked = true;
      refreshControls();
    }
  });

  el('btn-sideload-rom').addEventListener('click', async () => {
    if (!state.bundle) {
      return;
    }
    if (!state.copySideloaded) {
      const skipOk = window.confirm(
        'Step 5 (copy-partitions-mindone.zip) was not run in this session. On a first-time install from Stock Android, skipping copy-partitions can leave the inactive slot with mismatched firmware. Continue sideloading LineageOS 24 anyway?',
      );
      if (!skipOk) {
        appendLog('ROM sideload cancelled: run Step 5 (copy-partitions-mindone.zip) first on initial Stock install.');
        return;
      }
      appendLog('WARNING: Proceeding with ROM sideload without Step 5 copy-partitions in this session.');
    }
    const ok = await runSideload({
      fileInfo: state.bundle.romZip,
      progressPrefix: 'rom',
      statusId: 'rom-status',
      label: 'LineageOS 24',
      stepNum: 7,
      activityName: 'sideload-rom',
    });
    if (ok) {
      state.romSideloaded = true;
      refreshControls();
    }
  });

  el('btn-sideload-gapps').addEventListener('click', async () => {
    if (!state.gapps) {
      return;
    }
    const ok = await runSideload({
      fileInfo: state.gapps,
      progressPrefix: 'gapps',
      statusId: 'gapps-sideload-status',
      label: 'MindTheGapps 17',
      stepNum: 8,
      activityName: 'sideload-gapps',
    });
    if (ok) {
      state.gappsSideloaded = true;
      refreshControls();
    }
  });

  el('btn-copy-log').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el('log-output').textContent);
      appendLog('Diagnostic log copied to clipboard.');
    } catch (err) {
      appendLog(`Could not copy log: ${err.message}`);
    }
  });
  el('btn-clear-log').addEventListener('click', () => {
    el('log-output').textContent = '';
  });
}

function applyQueryPreview() {
  const mode = new URLSearchParams(window.location.search).get('preview');
  if (!mode) {
    return;
  }
  if (/^[0-8]$/.test(mode)) {
    state.previewOverrideStep = Number.parseInt(mode, 10);
    return;
  }
  if (mode === 'combo') {
    state.manualComboOpen = true;
    el('details-manual-combo').open = true;
  } else if (mode === 'adb') {
    state.busyStep = 2;
    state.activity = 'adb-approval';
  } else if (mode === '47') {
    state.busyStep = 7;
    state.activity = 'sideload-rom';
    state.progressPct = 47;
    state.elapsedSec = 84;
    state.romStalledAt47 = true;
  } else if (mode === 'gapps') {
    state.busyStep = 8;
    state.activity = 'sideload-gapps';
    state.progressPct = 18;
    state.elapsedSec = 11;
  }
}

renderEnvironmentBanners();
wireEvents();
applyQueryPreview();
refreshControls();
discoverR2Release();
appendLog('iKKO MindOne LineageOS 24 Web Installer ready.');
