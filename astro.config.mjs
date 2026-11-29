import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig, envField } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// @astrojs/vercel writes config.json itself and forwards only the CSP header; vercel.json headers are not merged by it.
const securityHeaders = {
  name: 'security-headers',
  hooks: {
    'astro:build:done': async () => {
      const file = new URL('./.vercel/output/config.json', import.meta.url);
      const config = JSON.parse(await readFile(file, 'utf8'));
      // First, with continue, so it applies before the adapter's CSP route (which does not continue) and to /api functions.
      config.routes.unshift({
        src: '/(.*)',
        continue: true,
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Permissions-Policy': 'camera=(), geolocation=(), payment=(), microphone=(self)',
        },
      });
      await writeFile(file, JSON.stringify(config, null, 2));
    },
  },
};

export default defineConfig({
  site: 'https://someshrao.fyi',
  integrations: [react(), sitemap(), securityHeaders],
  adapter: vercel({ staticHeaders: true }),
  security: {
    // Astro's CSP isn't supported under the Vite dev server (it blocks HMR-injected styles); enforce it on builds only.
    csp: !process.argv.includes('dev') && {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https:",
        "font-src 'self'",
        "connect-src 'self' https://formspree.io wss://generativelanguage.googleapis.com",
        "form-action 'self' https://formspree.io",
        "object-src 'none'",
        "base-uri 'self'",
        "frame-ancestors 'none'",
      ],
    },
  },
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      GEMINI_API_KEY: envField.string({ context: 'server', access: 'secret' }),
    },
  },
});
