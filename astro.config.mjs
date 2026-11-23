import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const hiddenRoutes = ['/404', '/beneath'];

export default defineConfig({
  site: 'https://naen.me',
  integrations: [
    sitemap({
      filter: (page) => !hiddenRoutes.some((route) => page.replace(/\/$/, '').endsWith(route)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
