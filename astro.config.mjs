import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.ASTRO_SITE || 'http://localhost:4321',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  // We have our own CSRF check in every POST endpoint (upload, sections, pages)
  // that validates a cookie + x-csrf-token header pair. Astro 5's built-in
  // checkOrigin blocks form-like POSTs when Origin doesn't match `site`, but
  // our build-time `site` is the dev URL (localhost), not the production
  // domain, so the built-in check would 403 every upload. Disable it.
  security: {
    checkOrigin: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
