# someshrao.fyi

Portfolio site with an AI chatbot. Astro (static pages, React islands), Tailwind v4, content collections for project case studies, deployed on Vercel.

## Develop

```bash
npm i
cp .env.example .env   # set GEMINI_API_KEY
npm run dev
npm test               # request-validation tests for /api/chat
```

The Gemini key is server-only (`astro:env/server`). Never prefix it with `PUBLIC_`.

## Add a case study

Add a `.md` file in `src/content/projects/` and set `draft: false` to publish it. Delete any `<!-- TODO -->` comments first: they don't render, but they ship in the page source.

## Security notes

- CSP is sent as an HTTP header (`security.csp` + `staticHeaders` in `astro.config.mjs`); other headers are added to `.vercel/output/config.json` by a build hook in `astro.config.mjs`.
- `npm audit` reports three high findings in `@astrojs/vercel` > `@vercel/routing-utils` > `path-to-regexp@6.1.0`. It runs at build time only and never sees visitor input; the only fix is a breaking adapter downgrade, so it is accepted.
