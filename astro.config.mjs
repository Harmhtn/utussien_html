// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://utkunstigevissersussien.nl',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // Alles als losse bestanden, zodat de strikte CSP geen inline code hoeft toe te staan
    inlineStylesheets: 'never',
  },
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
});
