import type { CollectionEntry } from 'astro:content';

export const DRIVING_IDS = ['gokaku', 'jige'] as const;
export type DrivingId = (typeof DRIVING_IDS)[number];

const DRIVING_SET = new Set<string>(DRIVING_IDS);

export function isDrivingApp(id: string): id is DrivingId {
  return DRIVING_SET.has(id);
}

export function isDrivingPath(path: string, root: string): boolean {
  if (path === `${root}/driving`) return true;
  return DRIVING_IDS.some((id) => path === `${root}/${id}` || path.startsWith(`${root}/${id}/`));
}

export const DRIVING_REGION: Record<DrivingId, { en: string; ja: string }> = {
  gokaku: { en: 'Japan', ja: '日本' },
  jige: { en: 'Taiwan', ja: '台湾' },
};

export const DRIVING_NAV = {
  en: { label: 'Driving', aria: 'Driving test apps' },
  ja: { label: '運転免許', aria: '運転免許試験アプリ' },
} as const;

export const DRIVING_COPY = {
  en: {
    title: 'Driving — Gokaku (Japan) & Jige (Taiwan)',
    description:
      'Two free offline written driving-exam trainers built on one Flutter codebase: Gokaku for Japan (941 true/false questions) and Jige for Taiwan (2,154 three-choice questions and 136 hazard videos).',
    eyebrow: 'Driving tests · Japan & Taiwan',
    heading: 'Driving',
    tagline: 'Two offline exam trainers, one rule: quote the law.',
    summary:
      'Gokaku covers Japan’s written driving exams; Jige covers Taiwan’s 2026 car and motorcycle exams. Both share one Flutter engine, run completely offline with no ads or accounts, and show the governing official text behind every answer.',
    homeTagline: 'Offline written-exam trainers for Japan and Taiwan',
    homeSummary:
      'Built from one codebase and kept as two focused apps — each matching its country’s real exam format, languages and pinned traffic laws, completely offline and free.',
    whyEyebrow: 'One engine, two apps',
    whyTitle: 'Different exams deserve their own app, not a country picker.',
    whyBody:
      'Japan’s test is ○/× wording traps pinned to the National Police Agency rulebook; Taiwan’s 2026 test is all three-choice with 119 bundled hazard-perception videos and ROC statutes. Keeping Gokaku and Jige separate means zero cross-country clutter, smaller installs and store listings written for the people actually taking each test.',
    open: 'Open',
    compare: 'Compare both',
    appStore: 'App Store',
  },
  ja: {
    title: '運転免許 — 合格（日本）と及格（台湾）',
    description:
      'ひとつの Flutter 基盤からつくった無料のオフライン学科試験アプリ2本。日本向けの「合格」（○×941問）と台湾向けの「及格」（3択2,154問・危険予測動画136問）。',
    eyebrow: '運転免許 · 日本と台湾',
    heading: '運転免許',
    tagline: 'ふたつのオフライン対策アプリ、共通の原則は「根拠を原文で示す」こと。',
    summary:
      '「合格」は日本の仮免・本免・外免切替、「及格」は台湾の2026年新制度の普通車・バイク学科試験に対応しています。共通の Flutter エンジンで動き、どちらも完全オフライン・無料・広告なし、すべての解答に公式条文の根拠を添えています。',
    homeTagline: '日本と台湾の運転免許学科試験のための練習アプリ',
    homeSummary:
      'ひとつの基盤から、国ごとの試験形式・出題言語・法令コーパスに合わせて2本に分けてつくっています。どちらも完全オフラインで無料、広告もアカウントもありません。',
    whyEyebrow: 'ひとつの基盤、ふたつのアプリ',
    whyTitle: '国を選ぶ画面ではなく、試験ごとに別のアプリにしています。',
    whyBody:
      '日本の試験は警察庁『交通の教則』に基づく○×のひっかけ問題、台湾の2026年試験は119本の危険予測動画と台湾法令を含む全問3択です。合格と及格を分けることで、余計な切替も容量の無駄もなく、それぞれの受験者にまっすぐ届く形にしています。',
    open: 'くわしく見る',
    compare: '2本をまとめて見る',
    appStore: 'App Store',
  },
} as const;

export function pickDrivingApps<T extends CollectionEntry<'apps'>>(apps: T[]): T[] {
  return DRIVING_IDS.map((id) => apps.find((app) => app.id === id)).filter(
    (app): app is T => app !== undefined,
  );
}
