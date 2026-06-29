import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// En local: base '/' y site el dominio final. En GitHub Pages, el workflow define
// PAGES_BASE=/cafeDelJardin y PAGES_SITE=https://gonzalocvv.github.io
const base = process.env.PAGES_BASE || '/';
const site = process.env.PAGES_SITE || 'https://cafedeljardin.net';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
    }),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
});
