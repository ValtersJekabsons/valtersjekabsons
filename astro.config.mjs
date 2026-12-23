// @ts-check
import { defineConfig } from 'astro/config';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

const sitemapPages = [
  '/',
  '/about/',
  '/car/',
  '/videos/',
  '/photos/',
  '/partners/',
  '/contact/',
];

const sitemapIntegration = {
  name: 'site-sitemap',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const outputDir = fileURLToPath(dir);
      await mkdir(outputDir, { recursive: true });
      const lastmod = new Date().toISOString().slice(0, 10);
      const urls = sitemapPages
        .map(
          (path) =>
            `  <url><loc>https://valtersjekabsons.com${path}</loc><lastmod>${lastmod}</lastmod></url>`,
        )
        .join('\n');
      await writeFile(
        `${outputDir}/sitemap.xml`,
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        'utf8',
      );
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://valtersjekabsons.com',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), sitemapIntegration]
});