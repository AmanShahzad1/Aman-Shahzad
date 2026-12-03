// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Placeholder domain — replace once the real one is purchased.
// Canonical URLs, Open Graph tags and the sitemap all derive from this.
export default defineConfig({
  site: 'https://amanshahzad.com',
  integrations: [
    sitemap({
      // Internal review page — never index it.
      filter: (page) => !page.includes('/styleguide'),
    }),
  ],
  // Astro 7 defaults to 'jsx', which strips whitespace between inline
  // elements. This site is text-heavy, so keep HTML-aware compression.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
