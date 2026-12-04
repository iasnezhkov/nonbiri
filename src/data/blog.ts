export interface BlogPost {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  excerpt: string;
  published: string;
  readingTime: string;
  category: string;
  tags: readonly string[];
  ogImage: string;
  ogImageAlt: string;
}

export const MINDONE_OG_IMAGE = '/images/mindone/09-og-mindone-launch-1200x630.jpg';
export const MINDONE_OG_ALT =
  'iKKO MindOne in the Snap-In keyboard and CS43198 DAC case running LineageOS 24 (Android 17, Linux 6.18 GKI) and Kumi 1.3.1';

export const blogPosts: readonly BlogPost[] = [
  {
    slug: 'mindone-lineageos-24-kumi-release',
    href: '/blog/mindone-lineageos-24-kumi-release',
    title: 'A second life for a second device: LineageOS 24 (Android 17 / Linux 6.18) and Kumi for iKKO MindOne',
    shortTitle: 'A second life for a second device',
    description:
      'Public release of LineageOS 24 on Google’s unmodified Linux 6.18.32 GKI kernel and Kumi 1.3.1 Rust firmware for the iKKO MindOne and Snap-In Case, following the December 2026 end of life of upstream Linux 5.10 LTS.',
    excerpt:
      'Upstream Linux 5.10 LTS hit end of life on December 1, 2026 with 5.10.276. Today the first signed LineageOS 24 release (Android 17, Linux 6.18.32 GKI r15) and Kumi 1.3.1 Rust firmware for the Snap-In keyboard and CS43198 DAC case are live, with a browser WebUSB installer and streaming A/B OTA updates.',
    published: '2026-12-04',
    readingTime: '6 min read',
    category: 'Release',
    tags: ['iKKO MindOne', 'LineageOS 24', 'Linux 6.18 GKI', 'Kumi', 'Rust'],
    ogImage: MINDONE_OG_IMAGE,
    ogImageAlt: MINDONE_OG_ALT,
  },
  {
    slug: 'one-bit-per-reboot-linux-618-no-uart',
    href: '/blog/one-bit-per-reboot-linux-618-no-uart',
    title: 'One Bit Per Reboot: Climbing Linux 5.10 to 6.18 on a Phone With No UART',
    shortTitle: 'One Bit Per Reboot: Linux 5.10 to 6.18 Without UART',
    description:
      'Porting a retail MediaTek MT6789 phone from closed vendor Linux 5.10 across 6.1 and 6.12 to Google’s unmodified Linux 6.18.32 GKI kernel without vendor source, UART, or working pstore.',
    excerpt:
      'Seventeen silent black-screen reboots, five broken crash-log channels, a 1-bit binary oracle built out of /proc/pl_lk watchdog status, raw block-layer dmesg dumps over /logo, swapped kCFI vendor hooks, and the static gates that stayed behind.',
    published: '2026-12-04',
    readingTime: '11 min read',
    category: 'Kernel Bring-Up',
    tags: ['Linux 6.18', 'Android GKI', 'MT6789', 'Kleaf', 'Debugging'],
    ogImage: MINDONE_OG_IMAGE,
    ogImageAlt: MINDONE_OG_ALT,
  },
] as const;
