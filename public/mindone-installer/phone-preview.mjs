// SPDX-FileCopyrightText: 2026 The LineageOS Project
// SPDX-License-Identifier: Apache-2.0

const SVG_NS = 'http://www.w3.org/2000/svg';

export const STEP_META = Object.freeze([
  { step: 0, short: 'Checks', title: 'Before you start' },
  { step: 1, short: 'Files', title: 'Verify release files' },
  { step: 2, short: 'Connect', title: 'ADB or Fastboot' },
  { step: 3, short: 'Flash', title: 'Flash 6 boot images' },
  { step: 4, short: 'Recovery', title: 'Boot into Recovery' },
  { step: 5, short: 'Copy A/B', title: 'Sideload copy-partitions' },
  { step: 6, short: 'Format', title: 'Format data & reboot' },
  { step: 7, short: 'ROM', title: 'Sideload LineageOS 24' },
  { step: 8, short: 'Finish', title: 'GApps & first boot' },
]);

export function formatElapsed(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function computeStepStatuses(snap) {
  const preflightOk = Boolean(snap.preflightComplete);
  const hasBundle = Boolean(snap.hasBundle);
  const fbReady = Boolean(snap.fbUnlocked || snap.imagesFlashed || snap.rebootedRecovery || snap.copySideloaded || snap.romSideloaded);
  const imagesDone = Boolean(snap.imagesFlashed || snap.copySideloaded || snap.romSideloaded);
  const recoveryReady = Boolean(snap.rebootedRecovery || snap.recoveryOpened || snap.copySideloaded || snap.formatted || snap.romSideloaded);
  const copyDone = Boolean(snap.copySideloaded);
  const formatDone = Boolean(snap.formatted || snap.romSideloaded);
  const romDone = Boolean(snap.romSideloaded);
  const hasGapps = Boolean(snap.hasGapps);
  const gappsDone = Boolean(snap.gappsSideloaded);

  const doneMap = [
    preflightOk,
    hasBundle,
    fbReady,
    imagesDone,
    recoveryReady,
    copyDone,
    formatDone,
    romDone,
    hasGapps ? gappsDone : romDone,
  ];

  let activeStep = 8;
  for (let i = 0; i < doneMap.length; i += 1) {
    if (!doneMap[i]) {
      activeStep = i;
      break;
    }
  }
  if (typeof snap.busyStep === 'number' && snap.busyStep >= 0 && snap.busyStep <= 8) {
    activeStep = snap.busyStep;
  }

  const statuses = STEP_META.map(({ step }) => {
    if (snap.busyStep === step) {
      return { step, status: 'busy', label: 'In progress' };
    }
    if (doneMap[step]) {
      return { step, status: 'done', label: 'Done' };
    }
    if (step === activeStep) {
      return { step, status: 'active', label: 'Current' };
    }
    if (step === 8 && !hasGapps && !romDone) {
      return { step, status: 'optional', label: 'Final step' };
    }
    return { step, status: 'pending', label: 'Waiting' };
  });

  return { activeStep, statuses, doneCount: doneMap.filter(Boolean).length };
}

export function resolvePhoneScene(snap, overrideStep = null) {
  const { activeStep } = computeStepStatuses(snap);
  const slot = snap.slot || 'a';
  const hasGapps = Boolean(snap.hasGapps);
  const progress = Number.isFinite(snap.progressPct) ? Math.round(snap.progressPct) : 0;
  const elapsed = formatElapsed(snap.elapsedSec || 0);
  const inBusy = typeof snap.busyStep === 'number' && overrideStep === null;

  if (inBusy && snap.activity === 'adb-approval') {
    return {
      id: 'adb-approval',
      step: 2,
      mode: 'android',
      badge: 'On MindOne · Tap Allow',
      title: 'Allow USB debugging',
      caption: 'Tap Allow on the MindOne screen so the browser can inspect slot, battery, and OEM unlock.',
      actionHint: 'Tap Allow on the phone screen',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'android-dialog',
        dialogTitle: 'Allow USB debugging?',
        checkbox: 'Always allow from this computer',
      },
    };
  }

  if (inBusy && snap.activity === 'fastboot-unlock') {
    return {
      id: 'fastboot-unlock',
      step: 2,
      mode: 'fastboot',
      badge: 'On MindOne · Hardware Key',
      title: 'Confirm bootloader unlock',
      caption: 'Press Volume Up on the right edge of MindOne to confirm unlock (wipes user data).',
      actionHint: 'Press Volume Up to confirm',
      buttonsHighlight: ['vol-up'],
      usbActive: true,
      screen: {
        kind: 'fastboot',
        prompt: [
          'Unlock bootloader?',
          'Volume Up = Yes',
          'Volume Down = No',
        ],
        footer: '=> FASTBOOT mode...',
      },
    };
  }

  if (inBusy && snap.activity === 'flashing') {
    return {
      id: 'flashing',
      step: 3,
      mode: 'fastboot',
      badge: `Flashing · ${progress}%`,
      title: 'Writing 6 boot images',
      caption: 'MindOne stays on the iKKO Fastboot screen while the browser writes 6 verified images over USB.',
      actionHint: snap.progressLabel ? `Flashing ${snap.progressLabel} — keep USB plugged in` : 'Do not unplug USB',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'fastboot',
        footer: '=> FASTBOOT mode...',
        progress,
      },
    };
  }

  if (inBusy && snap.activity === 'sideload-copy') {
    return {
      id: 'sideload-copy',
      step: 5,
      mode: 'recovery',
      badge: `Sideloading · ${progress}%`,
      title: 'Copying A/B firmware',
      caption: 'copy-partitions-mindone.zip mirrors stock firmware safely to the inactive slot.',
      actionHint: `Installing copy-partitions (${elapsed})`,
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'recovery-sideload',
        slot,
        heading: 'ADB Sideload',
        progress,
        logs: [
          'Now send the package you want to apply...',
          'Installing update...',
          `Elapsed ${elapsed}`,
        ],
      },
    };
  }

  if (inBusy && snap.activity === 'sideload-rom') {
    const atInstallPause = Boolean(snap.romStalledAt47 || (progress >= 44 && progress <= 50));
    return {
      id: atInstallPause ? 'sideload-rom-47' : 'sideload-rom',
      step: 7,
      mode: 'recovery',
      badge: atInstallPause ? `47% · Step 1/2 → 2/2 (${elapsed})` : `Sideloading · ${progress}%`,
      title: atInstallPause ? 'Normal pause at 47%' : 'Streaming LineageOS 24',
      caption: atInstallPause
        ? 'This pause is normal. MindOne is verifying hashes and writing Step 1/2 → Step 2/2 to internal storage (1–3 min). Do not unplug USB.'
        : 'Streaming lineage-24.0-*.zip directly over WebUSB without loading it into RAM.',
      actionHint: atInstallPause ? `Installing on phone (${elapsed}) — do not unplug` : 'Do not unplug USB',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'recovery-sideload',
        slot,
        heading: 'ADB Sideload',
        progress,
        pulsing: atInstallPause,
        logs: atInstallPause
          ? [
              'Verifying update package...',
              'Installing update...',
              'Step 1/2 → Step 2/2',
              `Elapsed ${elapsed} · normal 1–3 min wait`,
            ]
          : [
              'Now send the package you want to apply...',
              'Installing update...',
              `Step 1/2 · ${progress}%`,
              `Elapsed ${elapsed}`,
            ],
      },
    };
  }

  if (inBusy && snap.activity === 'sideload-gapps') {
    return {
      id: 'gapps-sig-prompt',
      step: 8,
      mode: 'recovery',
      badge: 'On MindOne · Tap Yes',
      title: 'Confirm GApps install',
      caption: 'MindTheGapps uses its own key, so Recovery asks to confirm. For MindTheGapps ONLY, tap Yes (Install anyway).',
      actionHint: 'Tap Yes on MindOne screen',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'recovery-dialog',
        slot,
        heading: 'Signature verification failed',
        body: 'Install anyway?',
        items: [
          { label: 'Yes', active: true, tone: 'warn' },
          { label: 'No', active: false },
        ],
        logs: [
          'Signature verification failed',
          `Progress ${progress}% · ${elapsed}`,
        ],
      },
    };
  }

  if (overrideStep === null && snap.manualComboOpen) {
    return {
      id: 'recovery-combo',
      step: 4,
      mode: 'bootmenu',
      badge: 'Hardware Key Combo',
      title: 'Select Boot Mode menu',
      caption: 'From power-off: hold top-left key + Power. Top-left moves cursor; Volume Down confirms [Recovery Mode].',
      actionHint: 'Hold Top-Left + Power, confirm with Vol Down',
      buttonsHighlight: ['top-left', 'power', 'vol-down'],
      usbActive: false,
      screen: {
        kind: 'bootmenu',
        items: [
          { label: '[Recovery Mode]', selected: true },
          { label: '[Fastboot Mode]', selected: false },
          { label: '[Normal Boot]', selected: false },
        ],
      },
    };
  }

  const targetStep = overrideStep !== null ? overrideStep : activeStep;

  if (targetStep === 0) {
    return {
      id: 'preflight',
      step: 0,
      mode: 'android',
      badge: 'Step 0 · Prerequisites',
      title: 'Prepare MindOne',
      caption: 'Confirm Stock Android 15 is up to date, back up personal data, and keep battery above 50%.',
      actionHint: 'Tick the 3 safety checks on the left',
      buttonsHighlight: [],
      usbActive: false,
      screen: {
        kind: 'android-idle',
        subtitle: 'Stock Android 15',
        pill: 'Check OTA & back up',
      },
    };
  }

  if (targetStep === 1) {
    return {
      id: 'bundle',
      step: 1,
      mode: 'android',
      badge: snap.hasBundle ? 'Step 1 · Verified' : 'Step 1 · Release Files',
      title: snap.hasBundle ? '8 release files verified' : 'Verify release files',
      caption: snap.hasBundle
        ? 'All 6 images, copy-partitions, and LineageOS 24 matched SHA256SUMS locally.'
        : 'Select the downloaded release folder on the left. Files are hashed locally before touching USB.',
      actionHint: snap.hasBundle ? 'Proceed to Step 2' : 'Choose release folder on the left',
      buttonsHighlight: [],
      usbActive: false,
      screen: {
        kind: 'android-idle',
        subtitle: snap.hasBundle ? 'SHA-256 verified' : 'Not connected yet',
        pill: snap.hasBundle ? '6 imgs + 2 zips OK' : 'Local check only',
      },
    };
  }

  if (targetStep === 2) {
    if (snap.adbNeedsOemUnlock) {
      return {
        id: 'adb-oem',
        step: 2,
        mode: 'android',
        badge: 'On MindOne · Settings',
        title: 'Enable OEM unlocking',
        caption: 'Open Settings → System → Developer options and turn on OEM unlocking, then click Re-check.',
        actionHint: 'Enable OEM unlocking on MindOne',
        buttonsHighlight: [],
        usbActive: true,
        screen: {
          kind: 'android-settings',
          header: 'Developer options',
          items: [
            { label: 'OEM unlocking', sub: 'Allow bootloader to be unlocked', on: true, highlight: true },
            { label: 'USB debugging', sub: 'Enabled', on: true, highlight: false },
          ],
        },
      };
    }
    if (snap.adbConnected) {
      return {
        id: 'adb-ready',
        step: 2,
        mode: 'android',
        badge: 'ADB Connected',
        title: 'Ready to reboot to Fastboot',
        caption: 'MindOne verified over ADB. Click Reboot to Fastboot on the left to skip manual key combos.',
        actionHint: 'Click Reboot to Fastboot',
        buttonsHighlight: [],
        usbActive: true,
        screen: {
          kind: 'android-idle',
          subtitle: 'USB debugging connected',
          pill: snap.adbUnlocked ? `Slot _${slot} · Unlocked` : `Slot _${slot} · OEM unlock ON`,
        },
      };
    }
    return {
      id: 'fastboot',
      step: 2,
      mode: 'fastboot',
      badge: snap.fbConnected ? (snap.fbUnlocked ? 'Fastboot · Unlocked' : 'Fastboot · Locked') : 'Step 2 · Fastboot',
      title: snap.fbConnected ? 'MindOne in Fastboot' : 'Fastboot screen on MindOne',
      caption: snap.fbConnected
        ? (snap.fbUnlocked
          ? `Connected to unlocked MindOne on slot _${slot}. Ready for Step 3.`
          : 'Bootloader is locked. Click Unlock Bootloader and confirm with Volume Up.')
        : 'In Fastboot mode, MindOne shows the iKKO splash with "=> FASTBOOT mode..." at the bottom.',
      actionHint: snap.fbConnected ? (snap.fbUnlocked ? 'Proceed to Step 3' : 'Click Unlock Bootloader') : 'Connect Android or Fastboot',
      buttonsHighlight: snap.fbConnected && !snap.fbUnlocked ? ['vol-up'] : [],
      usbActive: Boolean(snap.fbConnected),
      screen: {
        kind: 'fastboot',
        footer: '=> FASTBOOT mode...',
      },
    };
  }

  if (targetStep === 3) {
    return {
      id: 'flash-ready',
      step: 3,
      mode: 'fastboot',
      badge: snap.imagesFlashed ? 'Step 3 · Flashed 6/6' : 'Step 3 · Fastboot',
      title: snap.imagesFlashed ? '6 boot images flashed' : 'Flash 6 boot images',
      caption: snap.imagesFlashed
        ? `6 verified images written to slot _${slot}. Proceed to Step 4 to boot Recovery.`
        : 'MindOne stays on the Fastboot screen while 6 boot/recovery images are flashed.',
      actionHint: snap.imagesFlashed ? 'Proceed to Step 4' : 'Click Flash 6 Images',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'fastboot',
        footer: '=> FASTBOOT mode...',
        progress: snap.imagesFlashed ? 100 : null,
      },
    };
  }

  if (targetStep === 4) {
    return {
      id: 'recovery-apply',
      step: 4,
      mode: 'recovery',
      badge: 'On MindOne · Recovery',
      title: 'Open Apply from ADB',
      caption: 'In LineageOS Recovery, tap Apply update, then tap Apply from ADB.',
      actionHint: 'Tap Apply update → Apply from ADB',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'recovery-menu',
        slot,
        sub: false,
        items: [
          { label: 'Reboot system now', active: false },
          { label: 'Apply update', active: true },
          { label: 'Factory reset', active: false },
          { label: 'Advanced', active: false },
        ],
      },
    };
  }

  if (targetStep === 5) {
    return {
      id: 'sideload-copy-ready',
      step: 5,
      mode: 'recovery',
      badge: 'On MindOne · ADB Sideload',
      title: 'Ready for copy-partitions',
      caption: 'Tap Apply from ADB until MindOne shows "Now send the package…", then click Sideload on the left.',
      actionHint: 'Tap Apply from ADB on MindOne',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'recovery-menu',
        slot,
        sub: true,
        heading: 'Apply update',
        items: [
          { label: 'Apply from ADB', active: true },
          { label: 'Choose from internal storage', active: false },
        ],
      },
    };
  }

  if (targetStep === 6) {
    return {
      id: 'recovery-format',
      step: 6,
      mode: 'recovery',
      badge: 'On MindOne · 3 Taps',
      title: 'Format data & reboot Recovery',
      caption: '1) Factory reset → Format data. 2) Advanced → Reboot to recovery. 3) Apply update → Apply from ADB.',
      actionHint: 'Format data → Reboot to recovery → Apply from ADB',
      buttonsHighlight: [],
      usbActive: false,
      screen: {
        kind: 'recovery-menu',
        slot,
        sub: false,
        items: [
          { label: 'Reboot system now', active: false },
          { label: 'Apply update', active: false },
          { label: 'Factory reset', active: true },
          { label: 'Advanced', active: true },
        ],
      },
    };
  }

  if (targetStep === 7) {
    return {
      id: 'sideload-rom-ready',
      step: 7,
      mode: 'recovery',
      badge: 'Step 7 · LineageOS 24',
      title: 'Ready to sideload ROM',
      caption: 'With MindOne on ADB Sideload, click Sideload on the left. Expect a normal 1–3 min pause at 47% (Step 1/2 → 2/2).',
      actionHint: 'Click Sideload LineageOS 24',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'recovery-sideload',
        slot,
        heading: 'ADB Sideload',
        progress: 0,
        logs: [
          'Now send the package you want to apply',
          'to the device with "adb sideload"...',
        ],
      },
    };
  }

  if (hasGapps && !snap.gappsSideloaded) {
    if (!snap.slotSwitched) {
      return {
        id: 'post-rom-reboot',
        step: 8,
        mode: 'recovery',
        badge: 'On MindOne · Tap Yes',
        title: 'Reboot to recovery now?',
        caption: 'Right after the ROM finishes, Recovery asks to reboot to recovery to switch to the new slot. Tap Yes, then open Apply update → Apply from ADB.',
        actionHint: 'Tap Yes on MindOne → Apply from ADB',
        buttonsHighlight: [],
        usbActive: false,
        screen: {
          kind: 'recovery-dialog',
          slot,
          heading: 'Reboot to recovery?',
          body: 'To install additional packages, reboot recovery first.',
          items: [
            { label: 'Yes', active: true, tone: 'accent' },
            { label: 'No', active: false },
          ],
        },
      };
    }
    return {
      id: 'gapps-sig-ready',
      step: 8,
      mode: 'recovery',
      badge: 'On MindOne · GApps',
      title: 'Sideload MindTheGapps 17',
      caption: 'Click Sideload GApps on the left. When Recovery displays "Signature verification failed", tap Yes (Install anyway).',
      actionHint: 'Click Sideload GApps, then tap Yes on phone',
      buttonsHighlight: [],
      usbActive: true,
      screen: {
        kind: 'recovery-dialog',
        slot,
        heading: 'Signature verification failed',
        body: 'Install anyway?',
        items: [
          { label: 'Yes', active: true, tone: 'warn' },
          { label: 'No', active: false },
        ],
      },
    };
  }

  return {
    id: 'reboot-system',
    step: 8,
    mode: 'recovery',
    badge: 'Installation Complete',
    title: 'Reboot system now',
    caption: snap.romSideloaded && !hasGapps
      ? 'If Recovery asks "Reboot to recovery now?", tap No, then tap Reboot system now.'
      : 'Everything is installed. Tap Reboot system now on MindOne to boot into LineageOS 24.',
    actionHint: 'Tap Reboot system now on MindOne',
    buttonsHighlight: [],
    usbActive: false,
    screen: {
      kind: 'recovery-menu',
      slot,
      sub: false,
      items: [
        { label: 'Reboot system now', active: true },
        { label: 'Apply update', active: false },
        { label: 'Factory reset', active: false },
        { label: 'Advanced', active: false },
      ],
      logs: ['Install completed with status 0.'],
    },
  };
}

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) {
      node.setAttribute(k, String(v));
    }
  }
  if (text !== null) {
    node.textContent = text;
  }
  return node;
}

function renderRecoveryHeader(g, slot, showBack) {
  if (showBack) {
    g.append(
      svgEl('path', {
        d: 'M 40 36 L 32 42 L 40 48 M 32 42 L 47 42',
        class: 'scr-teal-stroke',
        'stroke-width': 2.1,
        fill: 'none',
      }),
    );
  }
  g.append(
    svgEl('rect', { x: 132, y: 28, width: 76, height: 28, rx: 14, class: 'scr-teal-stroke', 'stroke-width': 2, fill: 'none' }),
    svgEl('circle', { cx: 149, cy: 42, r: 4.4, class: 'scr-teal-fill' }),
    svgEl('circle', { cx: 170, cy: 37, r: 6.4, class: 'scr-teal-stroke', 'stroke-width': 2.2, fill: 'none' }),
    svgEl('circle', { cx: 191, cy: 42, r: 4.4, class: 'scr-teal-fill' }),
    svgEl('line', { x1: 22, y1: 68, x2: 124, y2: 68, class: 'scr-teal-stroke', 'stroke-width': 1.1 }),
    svgEl('text', { x: 170, y: 72, 'text-anchor': 'middle', class: 'scr-mono scr-teal-text', 'font-size': 9.5, 'letter-spacing': 1.8 }, 'RECOVERY'),
    svgEl('line', { x1: 216, y1: 68, x2: 318, y2: 68, class: 'scr-teal-stroke', 'stroke-width': 1.1 }),
    svgEl('text', { x: 24, y: 90, class: 'scr-mono scr-teal-dim', 'font-size': 9.5 }, 'Version 24.0'),
    svgEl('text', { x: 24, y: 103, class: 'scr-mono scr-teal-dim', 'font-size': 9.5 }, 'Product name - mindone'),
    svgEl('text', { x: 24, y: 116, class: 'scr-mono scr-teal-dim', 'font-size': 9.5 }, `Active slot: ${slot}`),
    svgEl('text', { x: 294, y: 90, 'text-anchor': 'end', class: 'scr-mono scr-teal-text', 'font-size': 9.5 }, '97%'),
    svgEl('rect', { x: 300, y: 81, width: 16, height: 9, rx: 1.5, class: 'scr-teal-stroke', 'stroke-width': 1.2, fill: 'none' }),
    svgEl('rect', { x: 302, y: 83, width: 12, height: 5, rx: 0.6, class: 'scr-teal-fill' }),
  );
}

function renderScreenContent(g, screen) {
  g.append(svgEl('rect', { x: 9, y: 11, width: 322, height: 376, rx: 4, class: 'scr-oled' }));

  if (screen.kind === 'recovery-menu' || screen.kind === 'recovery-dialog' || screen.kind === 'recovery-sideload') {
    renderRecoveryHeader(g, screen.slot || 'a', Boolean(screen.sub || screen.kind === 'recovery-sideload'));
    let y = 138;
    if (screen.heading) {
      g.append(svgEl('text', { x: 24, y, class: 'scr-sans scr-white', 'font-size': 13, 'font-weight': 600 }, screen.heading));
      y += 16;
    }

    if (screen.kind === 'recovery-menu') {
      for (const item of screen.items) {
        g.append(
          svgEl('rect', {
            x: 18,
            y,
            width: 304,
            height: 36,
            rx: 3,
            class: item.active ? 'scr-rec-row-active' : 'scr-rec-row',
          }),
          svgEl('text', {
            x: 30,
            y: y + 22,
            class: item.active ? 'scr-sans scr-white' : 'scr-sans scr-muted',
            'font-size': 12.5,
            'font-weight': item.active ? 600 : 400,
          }, item.label),
        );
        y += 42;
      }
    } else if (screen.kind === 'recovery-dialog') {
      g.append(svgEl('text', { x: 24, y: y + 6, class: 'scr-sans scr-muted', 'font-size': 11.5 }, screen.body));
      y += 28;
      for (const item of screen.items) {
        const cls = item.active
          ? (item.tone === 'warn' ? 'scr-rec-row-warn' : 'scr-rec-row-active')
          : 'scr-rec-row';
        g.append(
          svgEl('rect', { x: 18, y, width: 304, height: 38, rx: 3, class: cls }),
          svgEl('text', {
            x: 30,
            y: y + 23,
            class: item.active ? 'scr-sans scr-white' : 'scr-sans scr-muted',
            'font-size': 13,
            'font-weight': item.active ? 600 : 400,
          }, item.label),
        );
        y += 44;
      }
    } else if (screen.kind === 'recovery-sideload') {
      g.append(
        svgEl('rect', { x: 18, y, width: 304, height: 34, rx: 3, class: 'scr-rec-row' }),
        svgEl('text', { x: 30, y: y + 21, class: 'scr-sans scr-muted', 'font-size': 12.5 }, 'Cancel'),
        svgEl('rect', { x: 22, y: y + 54, width: 296, height: 10, rx: 5, class: 'scr-bar-track' }),
        svgEl('rect', {
          x: 22,
          y: y + 54,
          width: Math.max(8, Math.round((296 * Math.max(0, Math.min(100, screen.progress || 0))) / 100)),
          height: 10,
          rx: 5,
          class: screen.pulsing ? 'scr-bar-fill scr-bar-pulse' : 'scr-bar-fill',
        }),
        svgEl('text', { x: 318, y: y + 80, 'text-anchor': 'end', class: 'scr-mono scr-teal-text', 'font-size': 11 }, `${screen.progress || 0}%`),
      );
    }

    const logs = screen.logs || [];
    let ly = 330;
    for (const line of logs.slice(0, 4)) {
      g.append(svgEl('text', { x: 22, y: ly, class: 'scr-mono scr-log', 'font-size': 9.2 }, line.slice(0, 44)));
      ly += 14;
    }
    return;
  }

  if (screen.kind === 'fastboot') {
    g.append(
      svgEl('text', {
        x: 170,
        y: 186,
        'text-anchor': 'middle',
        class: 'scr-brand',
        'font-size': 34,
        'letter-spacing': 3,
      }, 'iKKO'),
      svgEl('text', {
        x: 170,
        y: 208,
        'text-anchor': 'middle',
        class: 'scr-mono scr-muted',
        'font-size': 9.5,
        'letter-spacing': 2.2,
      }, 'MINDONE'),
    );
    if (screen.prompt) {
      let py = 248;
      for (const line of screen.prompt) {
        g.append(svgEl('text', { x: 170, y: py, 'text-anchor': 'middle', class: 'scr-mono scr-white', 'font-size': 11 }, line));
        py += 18;
      }
    }
    if (typeof screen.progress === 'number') {
      g.append(
        svgEl('rect', { x: 46, y: 256, width: 248, height: 6, rx: 3, class: 'scr-bar-track' }),
        svgEl('rect', {
          x: 46,
          y: 256,
          width: Math.round((248 * Math.max(0, Math.min(100, screen.progress))) / 100),
          height: 6,
          rx: 3,
          class: 'scr-bar-fill',
        }),
      );
    }
    g.append(svgEl('text', { x: 24, y: 364, class: 'scr-mono scr-white', 'font-size': 11.5 }, screen.footer || '=> FASTBOOT mode...'));
    return;
  }

  if (screen.kind === 'bootmenu') {
    g.append(svgEl('text', { x: 24, y: 54, class: 'scr-mono scr-white', 'font-size': 12.5 }, 'Select Boot Mode:'));
    let y = 114;
    for (const item of screen.items) {
      if (item.selected) {
        g.append(svgEl('rect', { x: 18, y: y - 18, width: 304, height: 28, rx: 3, class: 'scr-rec-row-active' }));
      }
      g.append(
        svgEl('text', {
          x: 28,
          y,
          class: item.selected ? 'scr-mono scr-white' : 'scr-mono scr-muted',
          'font-size': 12,
        }, item.selected ? `${item.label}   <<==` : item.label),
      );
      y += 38;
    }
    g.append(svgEl('text', { x: 24, y: 362, class: 'scr-mono scr-muted', 'font-size': 9.5 }, '[Top-Left: move · Vol Down: select]'));
    return;
  }

  g.append(
    svgEl('rect', { x: 9, y: 11, width: 322, height: 376, rx: 4, class: 'scr-android-bg' }),
    svgEl('text', { x: 24, y: 34, class: 'scr-mono scr-android-muted', 'font-size': 10 }, '12:00'),
    svgEl('text', { x: 316, y: 34, 'text-anchor': 'end', class: 'scr-mono scr-android-muted', 'font-size': 10 }, '95%'),
  );

  if (screen.kind === 'android-dialog') {
    g.append(
      svgEl('rect', { x: 24, y: 98, width: 292, height: 194, rx: 14, class: 'scr-dialog-card' }),
      svgEl('text', { x: 42, y: 132, class: 'scr-sans scr-dialog-title', 'font-size': 14.5, 'font-weight': 600 }, screen.dialogTitle),
      svgEl('text', { x: 42, y: 158, class: 'scr-sans scr-android-muted', 'font-size': 11 }, 'The computer RSA key fingerprint'),
      svgEl('text', { x: 42, y: 174, class: 'scr-sans scr-android-muted', 'font-size': 11 }, 'is generated locally in this browser.'),
      svgEl('rect', { x: 42, y: 196, width: 14, height: 14, rx: 3, class: 'scr-accent-fill' }),
      svgEl('text', { x: 64, y: 207, class: 'scr-sans scr-dialog-title', 'font-size': 11 }, screen.checkbox),
      svgEl('rect', { x: 124, y: 242, width: 76, height: 32, rx: 16, class: 'scr-rec-row' }),
      svgEl('text', { x: 162, y: 262, 'text-anchor': 'middle', class: 'scr-sans scr-android-muted', 'font-size': 12 }, 'Cancel'),
      svgEl('rect', { x: 210, y: 242, width: 88, height: 32, rx: 16, class: 'scr-accent-fill' }),
      svgEl('text', { x: 254, y: 262, 'text-anchor': 'middle', class: 'scr-sans scr-white', 'font-size': 12, 'font-weight': 600 }, 'Allow'),
    );
    return;
  }

  if (screen.kind === 'android-settings') {
    g.append(svgEl('text', { x: 24, y: 74, class: 'scr-sans scr-dialog-title', 'font-size': 16, 'font-weight': 600 }, screen.header));
    let y = 102;
    for (const item of screen.items) {
      g.append(
        svgEl('rect', {
          x: 20,
          y,
          width: 300,
          height: 60,
          rx: 10,
          class: item.highlight ? 'scr-setting-hi' : 'scr-dialog-card',
        }),
        svgEl('text', { x: 34, y: y + 24, class: 'scr-sans scr-dialog-title', 'font-size': 13, 'font-weight': 600 }, item.label),
        svgEl('text', { x: 34, y: y + 43, class: 'scr-sans scr-android-muted', 'font-size': 10.5 }, item.sub),
        svgEl('rect', { x: 268, y: y + 19, width: 38, height: 22, rx: 11, class: item.on ? 'scr-accent-fill' : 'scr-rec-row' }),
        svgEl('circle', { cx: item.on ? 295 : 279, cy: y + 30, r: 8, class: 'scr-white-fill' }),
      );
      y += 74;
    }
    return;
  }

  g.append(
    svgEl('text', { x: 170, y: 168, 'text-anchor': 'middle', class: 'scr-display scr-white', 'font-size': 52 }, '12:00'),
    svgEl('text', { x: 170, y: 198, 'text-anchor': 'middle', class: 'scr-sans scr-android-muted', 'font-size': 13 }, screen.subtitle || 'iKKO MindOne'),
    svgEl('rect', { x: 74, y: 228, width: 192, height: 32, rx: 16, class: 'scr-dialog-card' }),
    svgEl('text', { x: 170, y: 248, 'text-anchor': 'middle', class: 'scr-mono scr-teal-text', 'font-size': 11 }, screen.pill || 'Ready'),
    svgEl('rect', { x: 132, y: 372, width: 76, height: 4, rx: 2, class: 'scr-home-bar' }),
  );
}

export function renderMindOnePhoneSvg(container, scene) {
  const hi = new Set(scene.buttonsHighlight || []);
  const svg = svgEl('svg', {
    class: 'mindone-svg',
    viewBox: '-42 -12 424 434',
    role: 'img',
    'aria-label': `iKKO MindOne screen preview: ${scene.title}`,
  });

  const btnRect = (x, y, w, h, key, label, labelX, anchor) => {
    const active = hi.has(key);
    const group = svgEl('g');
    group.append(
      svgEl('rect', {
        x,
        y,
        width: w,
        height: h,
        rx: 1.8,
        class: active ? 'hw-btn hw-btn-active' : 'hw-btn',
      }),
    );
    if (active) {
      group.append(
        svgEl('text', {
          x: labelX,
          y: y + h / 2 + 3.5,
          'text-anchor': anchor,
          class: 'hw-btn-label',
        }, label),
      );
    }
    return group;
  };

  svg.append(
    btnRect(-4, 52, 4, 42, 'top-left', 'Top-L', -9, 'end'),
    btnRect(340, 124, 4, 38, 'vol-up', 'Vol+', 349, 'start'),
    btnRect(340, 166, 4, 38, 'vol-down', 'Vol-', 349, 'start'),
    btnRect(340, 232, 4.5, 70, 'power', 'Pwr', 349, 'start'),
    btnRect(340, 326, 4, 56, 'home', 'Key', 349, 'start'),
  );

  svg.append(
    svgEl('rect', { x: 0, y: 0, width: 340, height: 406, rx: 10, class: 'chassis-outer' }),
    svgEl('rect', { x: 2, y: 2, width: 336, height: 402, rx: 8.5, class: 'chassis-rim' }),
    svgEl('line', { x1: 146, y1: 5.5, x2: 194, y2: 5.5, class: 'chassis-earpiece' }),
  );

  const screenGroup = svgEl('g');
  renderScreenContent(screenGroup, scene.screen);
  svg.append(screenGroup);

  container.replaceChildren(svg);
}
