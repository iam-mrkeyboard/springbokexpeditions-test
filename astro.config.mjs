import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import studioCMS from 'studiocms';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.ASTRO_SITE || 'http://localhost:4321',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [studioCMS()],
  vite: {
    plugins: [tailwindcss()],
  },
});
