// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://cgpahelper.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const exclude = [
          '/404',
          '/500',
          '/board-cgpa-calculator'
        ];
        return !exclude.some((path) => page.endsWith(path) || page.endsWith(path + '/'));
      },
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
