import { defineConfig, envField } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://someshrao.fyi',
  integrations: [react(), sitemap()],
  adapter: vercel(), // Phase 1-D adds { staticHeaders: true } + security.csp
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      GEMINI_API_KEY: envField.string({ context: 'server', access: 'secret' }),
    },
  },
});
