import { defineConfig } from 'astro/config';

// En local: base '/' y site el dominio final. En GitHub Pages, el workflow define
// PAGES_BASE=/cafeDelJardin y PAGES_SITE=https://gonzalocvv.github.io
const base = process.env.PAGES_BASE || '/';
const site = process.env.PAGES_SITE || 'https://cafedeljardin.net';

// NOTA: @astrojs/sitemap tiene un bug con i18n+base (crashea en astro:build:done).
// Lo dejamos fuera por ahora para no romper el deploy; se puede re-agregar más adelante.

// https://astro.build/config
export default defineConfig({
  site,
  base,
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
});
