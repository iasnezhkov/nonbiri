// SPDX-FileCopyrightText: 2026 Ilia Snezhkov
// SPDX-License-Identifier: MIT

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'mindone.nonbiri.dev' && !url.pathname.startsWith('/updater/')) {
      const suffix = url.pathname === '/' ? '' : url.pathname;
      const dest = suffix.startsWith('/mindone')
        ? `https://nonbiri.dev${suffix}${url.search}`
        : `https://nonbiri.dev/mindone${suffix}${url.search}`;
      return Response.redirect(dest, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
