# Plan: migrate someshrao.fyi from Vite SPA to Astro, and fix the security holes on the way

## Progress (branch `feat/astro-migration`)
- [x] 0.1 Branch created, visual baseline (21 screenshots, dark + light + chat open) in session scratchpad `baseline/`
- [x] 0.2/0.3 npm uninstall/install (run by orchestrator, not the subagent)
- [x] Phase 0 coded (Sonnet) → Opus review (round 1: 5 must-fix + 5 from the orchestrator's browser check; round 2: clean)
- [x] Gate 0 → commit d967aa4. Build OK. The `AIza` and `GEMINI_API_KEY` greps are empty. Bio count 2, 6 OG tags. Intro, theme persistence and nav anchors work. No console errors. Section heights match live within 4px at 1280×800. Contact is +4px from v4's `space-y` margin moving to the bottom; accepted.
- [x] D.6 npm audit fix (orchestrator, no --force). 3 high remain, all in `@astrojs/vercel` → `@vercel/routing-utils` → `path-to-regexp@6.1.0`: build-time only and pinned by Vercel on purpose. The only fix is a breaking adapter downgrade. Accepted.
- [x] Phase 1-B coded (Sonnet) → Opus review (session 2): 1 must-fix (a). Nits fixed: `.story` wrapper moved to a `<div>` around `<Content/>`, internal card links drop `rel`. Story `<article>` gets `pt-10 md:pt-20` (the fixed header covered the back link; found at the gate).
- [x] Phase 1-D coded (Sonnet) → Opus review (session 2). Must-fix (b): an `astro:build:done` integration in `astro.config.mjs` unshifts a `/(.*)` `continue` route with the 4 headers into `.vercel/output/config.json`, and `vercel.json` `headers` were removed (one source).
- [x] Gate 1 (session 2). Build OK. `config.json` routes[0] has the 4 headers; the `/` route has the hashed CSP plus `style-src-attr 'unsafe-inline'`. Built `index.html` has 16 GitHub hrefs (15 cards + profile), so (c) was a `grep -c` line-count artifact. No `projects/` pages in the build. Dev: `/projects/{faciolock,rackd,home-inviolability}` return 200, the 15 cards link to `/projects/<id>` with no target, and there are no console errors in either theme.
  - Gate fix: Astro CSP is unsupported under the Vite dev server, but the adapter still sent the header in dev and blocked every HMR `<style>`. `security.csp` is now `!process.argv.includes('dev') && {…}`, so it is on for builds only.
  - Dev server note: a stale `astro dev` from session 1 (pid 28312) holds port 4321 and the lock. Session 2 uses the `portfolio-s2` launch config (port 4322, `--ignore-lock`). Its entry in `.claude/launch.json` is local only and is not committed.

### HAND-OFF STATE (session 1 → session 2, 2026-11-29) — resolved by session 2, kept for history
Session 1 stopped at the user's context threshold. The working tree has the 1-B and 1-D edits plus the `package-lock.json` change from `npm audit fix`, all uncommitted. Phase 0 is committed (d967aa4).
- **Session 1 already ran `npm run build` with 1-B and 1-D in the tree.** It exited 0.
  - The only warning: Shiki inline styles vs CSP. This is acceptable, because `style-src-attr 'unsafe-inline'` allows style attributes.
  - The CSP header is present in `.vercel/output/config.json` for route `/`. It has script and style hashes, plus `style-src-attr 'unsafe-inline'`.
  - No `projects/` pages are built (all drafts). robots.txt is OK.
- **Next steps, in order:**
  1. Spawn the Opus reviewers for 1-B and 1-D. Re-use the review checklists: the 1-B review covers the 15 `.md` files, the schema, the callers of the new `createChatbotSystemInstruction(data, projects)`, `[id].astro` and the carousel `target`. The 1-D review covers the CSP API shape, `insertScriptHash` byte-exactness, the analytics scripts, the honeypot and the README.
  2. Send must-fix items to fresh Sonnet coders. The old agents belong to session 1. Each coder owns only that package's files.
  3. Run Gate 1 (the dev checks from 1-B), then make the two commits.
- **Open issues found at the gate, to resolve:**
  - (a) **1-D folded the `introSeen` line into Base.astro's hashed boot script.** `src/pages/index.astro` (1-B's file) still has its own unhashed `is:inline` intro script, which the CSP will block. Delete it from `index.astro`.
  - (b) **The `vercel.json` `headers` may NOT be applied.** `@astrojs/vercel` writes `.vercel/output/config.json` itself and does not merge `vercel.json` headers; it only reads `trailingSlash`. This is unverified. Check the Vercel docs or a preview deploy.
    - If the headers are not applied, emit X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy some other way. Options: Astro middleware cannot help static pages; a post-build step could patch `config.json` routes; or check `@astrojs/vercel` options for custom headers.
    - Gate 3 (preview) must confirm them either way.
  - (c) **The built `index.html` has only 1 `href="https://github.com`.** Check that all 15 carousel cards link to GitHub in the build. CoverFlow may render only the active card's link, so compare with live.
- [x] Phase 2-A coded (Sonnet, session 2) → Opus review PASS. Orchestrator pre-check: build OK, `node --test` 7/7, both key greps empty, the prompt is only in `functions/_render.func` server chunks, `/api/{chat,live-token}` → `_render`. Without `.env`, dev API routes return 500 `EnvInvalidVariables` (expected).
- [x] Phase 2-C calibration: faciolock FAIL (invented claims) → revised; rackd PASS (nits) → revised; re-review running. Style-guide "Calibration changes" block added to the 2-C section.
- [x] Phase 2-C remaining 13 drafts. Per pair: 2 Haiku agents → one Opus reviewer checks each draft → revisions via SendMessage to the same Haiku. The Haiku prompt points at todo.md lines 734-790.
  - PASS: faciolock, rackd, nbs-os, queue-driven-autoscaling (revisions used Opus's exact wording; the orchestrator verified them).
  - PASS after revision (Opus wording applied verbatim, orchestrator-verified): email-agents, odoo-module-automation, multimodal-agentic-ai.
  - ssl-certificate-migration: PASS after its nits revision. Verified "include_role", "Traefik account key" and the new TODO; the frontmatter is untouched. One `/etc/letsencrypt` mention remains, which should be in `## The problem`. Confirm it is not a leftover bullet.

### Session 3 progress (2026-11-29)
- All 15 drafts are written. Opus reviews write their findings to `/home/coka/.config/Claude/side-session-notes/local_ed3a35b0-b4e3-4d4d-8cf7-090260fb49af/review-*.md`. Pairs under review: proactive+gitops, add-a-pinch+spend-track, 2048+smart-patient, home-inviolability.
- Gate 2 step 3: the user renamed the `.env` key to `GEMINI_API_KEY`.
  - Gate fix: `gemini.ts` pins `httpOptions.apiVersion: 'v1beta'`. SDK 3.x defaults to v1, which returned 400 "Developer instruction is not enabled for api version v1".
  - curl: chat 200 with text, evil origin 403, 21 messages 400, live-token 200 `{token}`.
- Gate 2 step 4: browser text chat on `/projects/faciolock` → `POST /api/chat` 200, answer rendered, no console errors. Voice is the user's to test.
- Gate 2 step 5: `/projects/{rackd,nbs-os,email-agents}` return 200 with the 3 sections. TODO comments ship as HTML comments, so remove them before setting `draft: false`.
- The 4322 dev server was restarted under session 3 (`preview_start portfolio-s2`).
- Draft status:
  - PASS (12): the 8 from session 2, plus add-a-pinch, spend-track and home-inviolability, each revised from the Opus findings files.
  - Revising (fresh Haiku): proactive-autoscaling, gitops-argocd.
  - FAIL, revision queued: the-ugly-2048 and smart-patient-health-monitoring (findings in `review-2048-smartpatient.md`).
  - Verify every revision with the scratchpad `check.sh` (words, todo, readme, fm, link, jarvis). Re-create it if the scratchpad is gone.
- **2-C done:** all 15 drafts passed Opus review. Revisions were verified with `check.sh` (150–300 words, ≤1 TODO, no "README", frontmatter unchanged, exact github link, Jarvis close). The 14 TODOs are listed in the Review section.
- **Gate 2 passed (session 3):** `node --test` 9/9; `npm run build` Complete; `grep -rl AIza .vercel/output/` and `grep -rl GEMINI_API_KEY .vercel/output/static/` both empty (exit 1); local API curls OK; browser text chat OK; 3 drafts render.

### HAND-OFF STATE (session 2 → session 3, 2026-11-29)
Session 2 stopped at the user's context limit. Committed: a75424d and 2df2206 (gate 1). Everything below is UNCOMMITTED in the working tree.
- **2-A (server-side Gemini): coded and Opus-PASSED.** Last change: `.filter(m => m.text)` on chat history. The orchestrator pre-checked `node --test` (9/9), the build, and that both key greps are empty.
- **Drafts PASSED (8):** faciolock, rackd, nbs-os, queue-driven-autoscaling, email-agents, odoo-module-automation, multimodal-agentic-ai, ssl-certificate-migration.
- **Drafted, review NOT done (stopped at hand-off, so re-run):** proactive-autoscaling + gitops-argocd, then add-a-pinch + spend-track. Use one Opus reviewer per pair, with the same checklist as before (todo.md lines 734-797).
  - gitops left no TODO; check its claim that the README states an outcome.
  - spend-track's README is a single line ("expense tracker in kotlin"). Have Opus derive the problem and decision from the repo code.
  - add-a-pinch: make sure no README login credentials appear in the story.
- **Not started:** the-ugly-2048, smart-patient-health-monitoring, home-inviolability. Use the same Haiku prompt as the others: point it at todo.md lines 734-797, 150–280 words, "never refer to the README", link to the exact frontmatter URL including `.git`, at most 1 specific TODO.
- **Revisions:** for each FAIL, send Opus's exact replacement lines to a Haiku agent (the drafting agents belong to session 2, so use a fresh one). Then verify the replaced lines with grep yourself.
- **`.env` blocker for gate 2 step 3:** the user created `.env`, but with the variable named `GEMINI_KEY`. The code and Vercel expect `GEMINI_API_KEY`. Ask the user to rename it, and never read the file.
- **Dev server:** a stale `astro dev` (pid 28312) holds 4321. Use `preview_start portfolio-s2` (port 4322, `--ignore-lock`). That entry in `.claude/launch.json` is local only; do not commit it, and remove it at the end.
- **Then:** Gate 2 as written (commits: `fix(chatbot): …` with 2-A files; `docs(projects): …` with the .md files plus todo.md), then Phase 3 (final Opus review of `git diff main...feat/astro-migration`, push the branch only, open the PR titled `feat(site): migrate to Astro, server-side Gemini, security headers`, never merge), M1–M5 to the user, the TODO list from all 15 drafts, and the Review section.
- **Context rule:** hand off at ~190k (75% of 260k). Session 2 overshot. Spawn and review fewer agents per turn, and save state after every pair.
- 2-A fixes applied: `node --test` 9/9, build OK, greps empty. **Opus re-review PASS.** The last one-liner (`.filter(m => m.text)` on history) was sent to the coder.
- 2-A review (session 2): 5 must-fixes sent to the 2-A coder:
  1. `sendRealtimeInput({audio})`
  2. await `live.connect`
  3. late `getUserMedia` mic leak
  4. clamp history text per role
  5. `thinkingBudget: 0` + empty text → 502
  
  Plus nits.
- The user created `.env`, but with the name `GEMINI_KEY`. The code and Vercel use `GEMINI_API_KEY`, so ask the user to rename it. Never read the file.
- [x] Gate 2 → commits
- [x] Phase 3 final Opus review: 2 must-fix.
  1. A notes line pointed at credentials in another public repo. Removed, and the unpushed commit was amended.
  2. Stopping voice during the token fetch left the mic running. Fixed in c810952.
  
  After the fixes, the gates were re-run: tests 9/9, build OK, greps empty, bio count 2, 6 OG tags, 4 headers in routes[0], CSP on `/`. Then the branch was pushed and the PR opened.

## Review (session 3, 2026-11-29)
**Shipped on `feat/astro-migration`:** d967aa4 (Astro islands), a75424d (content collection + story pages), 2df2206 (CSP/headers/honeypot), 402ea54 (server-side Gemini), df10b85 (15 story drafts), c810952 (voice-stop fix). `main` was not touched.

**Gates:** 0 (d967aa4), 1 (session 2) and 2 (session 3) all passed. Command output is in the Progress entries above.

**Deviations from the plan, all deliberate:**
- Security headers come from an `astro:build:done` hook in `astro.config.mjs`. The Vercel adapter ignores `vercel.json` headers. Confirm with `curl -I` on the preview.
- CSP is off under `astro dev`, which Astro doesn't support.
- The server Gemini client is pinned to `v1beta`, because SDK 3.x defaults to v1, which rejects `systemInstruction`.
- The schema uses `z.url()` (Zod 4).
- Story styles use `<style is:global>` with a `.story` wrapper.

**Not verified here:**
- Voice, because the pane has no mic. The user tests it, including "click the mic, then stop at once": expect no mic indicator and no audio.
- On the preview deploy: response headers, zero CSP violations, and `isSameOrigin` behind Vercel.

**TODOs in the drafts (14; gitops-argocd has none):**
- faciolock: which laptop/IR camera, and daily use?
- rackd: how you use it, and since when.
- nbs-os: daily use?
- queue-driven-autoscaling: what the scaling runs showed.
- email-agents: why you built it, and whether you use it.
- odoo-module-automation: whether it runs on your Odoo servers today.
- multimodal-agentic-ai: which mode you ran, and how the answers held up.
- ssl-certificate-migration: which server, and whether Certbot renewals worked.
- proactive-autoscaling: where the paper was published or submitted.
- add-a-pinch: who used the hosted copy.
- spend-track: daily use?
- the-ugly-2048: the grade or feedback.
- smart-patient-health-monitoring: how far the build got.
- home-inviolability: whether you run it at home, and what it caught.

The TODOs are HTML comments that ship in the page source, so remove each one before setting `draft: false`.

**Final-review nits left as follow-ups:**
- Lazy-load `@google/genai` (~437 KB chunk).
- The Contact `<form>` has no method/action fallback for submits without JS.
- The footer year is fixed at build time.
- The GitHub/Jarvis CTA is duplicated on story pages.
- Jarvis gets only the one-line project descriptions.
- 29 image preloads.
- Storage access is unguarded.
- `githubUrl` is unused in the island props.
- The story hero `<img>` has no width/height.
- `onerror` status is overwritten.
- README: add a test command.

Full list: the final-review notes in the session notes folder.

Session rule (user, 2026-11-29): when the orchestrator's context reaches ~260k tokens, save progress here and hand off to a new session that continues from this checklist.

Installed (by orchestrator): astro 7.4.13, @astrojs/react 7.1.9, @astrojs/vercel 11.0.22, @astrojs/sitemap 3.7.6, tailwindcss + @tailwindcss/vite 4.3.5, @google/genai 3.6.1, @vercel/analytics 2.0.1, @vercel/speed-insights 2.1.1, @astrojs/check 0.9.12, typescript 5.8.3. npm skipped protobufjs's postinstall (allowScripts); harmless.

Lessons from Phase 0 (Tailwind v3 CDN → v4.3):
- v4 `leading-*` beats responsive `bp:text-*` line-height, so add a `bp:leading-*` reset.
- Unlayered custom CSS beats utilities, so put such rules in `@layer base`.
- The 4.3 default `--font-sans` differs, so pin the v3 stack.
- The built-in `container` keeps its breakpoint max-widths; override with `max-width: none` from 40rem.
- Buttons get `cursor: default`.
- Rolldown fails on value imports of types, so use `import type`.
- Browser-pane IntersectionObserver stalls while the pane or tab is hidden, so `client:visible` islands look unhydrated. This is not a site bug.

Checked for 2-A (`@google/genai` 3.6.1 `dist/genai.d.ts`): `GoogleGenAI.authTokens` is the `Tokens` class, and `create({ config: CreateAuthTokenConfig })` takes `uses`, `expireTime`, `newSessionExpireTime`, `liveConnectConstraints {model, config}`, `lockAdditionalFields` and `httpOptions`. It returns `AuthToken { name }`. The A.5 sketch matches. Don't confuse it with `ai.interactions.authTokens` (a different API).


## Context

**Why we are doing this.** Vercel Analytics shows 3 visits in 31 days, all direct. The site is a client-only React SPA, so:
- Google, LinkedIn and WhatsApp receive an empty `<div id="root">`, which means no indexable content and blank link previews.
- There is only one URL, `/`.
- There are no meta, OG or sitemap tags.

The fix is pre-rendered HTML plus one page per project. Astro does that with your existing React components as islands.

**Why the security work rides along.**
- `vite.config.ts:14` copies `GEMINI_API_KEY` into the public JS bundle, and `Chatbot.tsx:14` calls Gemini straight from the browser. Anyone can take the key.
- The CSP is a `<meta>` tag with `'unsafe-inline'` scripts. `X-Frame-Options`, `frame-ancestors` and `Permissions-Policy` are ignored when set through meta, and no HTTP security headers exist at all.
- The Contact form's honeypot is rendered but never sent.
- `npm audit` reports 1 critical and 10 high vulnerabilities.

**Outcome.**
- The site serves the same look as today, server-rendered.
- `/projects/<id>` story pages are built from Markdown in this repo.
- Gemini is called only from the server: text goes through a server route, and voice uses short-lived single-use tokens.
- Real security headers and CSP are sent at the HTTP layer, and the API is rate-limited by the Vercel WAF on the free plan.

### Decisions already locked (by you)
| Topic | Decision |
|---|---|
| Content location | `.md` files in this repo, `src/content/projects/`. No CI and no second repo. |
| Tailwind | **v4** (CSS-first config through `@tailwindcss/vite`) |
| API abuse | **Vercel WAF rate-limit rule, Hobby plan, action = Deny.** No paid services and no subscriptions. |
| Voice chat | **Keep**, through Gemini ephemeral tokens issued by a server route |
| Case studies | **A Haiku subagent drafts all 15**: short and story-led, ending on a curious note |
| Key leak | Fixed in this migration. The key is rotated after deploy (manual step M1). |

### Facts verified while planning
- Versions: Astro **7.4**, `@astrojs/react` 7.1, `@astrojs/vercel` 11, `@astrojs/sitemap` 3.7, Tailwind 4.3, `@google/genai` 3.6 (the repo has ^1.28), `@vercel/analytics` 2.0, `@vercel/speed-insights` 2.1. Both Vercel packages export `./astro`.
- Vercel project `portfolio` (`prj_bLXNOdw7ZJdQvkWBbNI8tHVnT8ri`):
  - Node `24.x` (Astro 7 needs 22+).
  - **framework preset is `vite`.** This must become `astro`. We set it in `vercel.json`.
  - `GEMINI_API_KEY` already exists as a *sensitive* env var for production and preview.
  - Preview deployments are behind Vercel SSO.
- The Gemini Developer API supports ephemeral tokens through `client.authTokens.create(...)`, v1alpha only. Their parameters:
  - `uses`, `expireTime`, `newSessionExpireTime`.
  - `liveConnectConstraints {model, config}` plus `lockAdditionalFields: []`, which locks the model and config server-side.
- Astro `security.csp` auto-hashes the scripts and styles it emits. `Astro.csp.insertStyleResource({resource:"'unsafe-inline'", kind:'attribute'})` allows only inline `style=""` attributes, which framer-motion needs. `@astrojs/vercel` `staticHeaders: true` sends the CSP as a real HTTP header.
- Vercel WAF on Hobby: rate limiting is available, but only **one rate-limit rule** per project, fixed window, keyed by IP. Some Hobby users report that the 429 action prompts for Pro, so **Deny (403)** is used.
- No Google key was ever committed to git (`git log --all -S AIza` is empty). The leak is through the built bundle only.

### Corrections to the change map shown earlier
- `hooks/useTheme.ts` is **kept and modified**, not deleted. It is scoped to the Header island.
- Additional new files:
  - `src/components/islands.tsx`
  - `src/components/IntroScreen.tsx`
  - `src/lib/chat-config.ts`
  - `src/lib/server/*`
  - `public/favicon.svg`
  - `.env.example`

---

## How the next session runs this plan (orchestration)

- **On approval (this session):** copy this file to `.claude/notes/todo.md` in the repo, as an untracked file. Nothing is committed and `main` is untouched. The next session creates `feat/astro-migration`, and that file comes along. Commit it on the branch only. That file is the single source the next session works from. Tick checkboxes and add a Review section there as each phase gate passes. No code changes happen in this session.

- **Branch: all work happens on `feat/astro-migration`.**
  - `main` is never touched: no commits, pushes, rebases or merges into it.
  - The orchestrator commits only on the branch and opens a PR. **You merge it yourself** when you're satisfied. That merge is the production deployment.
  - Until then, production keeps serving the current site.
- **Orchestrator** = the main session. It:
  - creates the branch;
  - spawns subagents;
  - runs every build and check at the phase gates;
  - commits on the branch after each gate.
- **Subagents.** `general-purpose` is the coding-capable agent type: it has Read, Edit, Write and Bash. The `model` parameter picks who does the work.
  | Role | Agent type | Model | Used for |
  |---|---|---|---|
  | Coder | `general-purpose` | `sonnet` | Phases 0, 1-B, 1-D, 2-A |
  | Story writer | `general-purpose` | `haiku` | Phase 2-C, **one draft per agent** |
  | Reviewer | `general-purpose` | `opus` | Checks every finished work package and every draft. **Read-only**: it may run `git diff`, `grep` and `node --test`, and it must not edit files. |
- Give each subagent its section of this file **verbatim**, plus the "Rules for every subagent" below.
- **Opus review loop (after every Sonnet work package, before its gate):**
  1. The Sonnet coder reports done.
  2. Spawn the Opus reviewer with:
     - that package's section of this plan;
     - its "Owns" file list;
     - the command `git diff -- <owned files>`.
  3. The reviewer returns findings as **must-fix** (a deviation from the plan, a bug, a security regression, a file outside ownership) or **nit**, each with file:line.
  4. The orchestrator sends the must-fix items back to **the same** Sonnet agent through `SendMessage`, so the agent keeps its context.
  5. Re-review only the changed lines.
  6. After 2 rounds that still have must-fix items, stop and ask you.
  7. Then run the gate.
- **Parallel agents share one checkout** and own disjoint files (listed per work package). They **do not run `npm install`, `astro build`, `astro dev` or `astro check`**. Concurrent builds collide on `.astro/` and `.vercel/`. Only the orchestrator builds, at the gates.

```
Phase 0  Foundation ............ Sonnet → Opus review ───────────┐ gate 0 (orchestrator builds + compares visuals)
Phase 1  B: content + pages ..... Sonnet → Opus review ─┐        │
         D: hardening ........... Sonnet → Opus review ─┴────────┤ gate 1
Phase 2  A: chatbot via server .. Sonnet → Opus review ─┐        │
         C: story drafts ........ Haiku, 1 draft each,  │        │
                                  max 2 running at once,│        │
                                  Opus reviews each ────┴────────┤ gate 2
Phase 3  Ship ................... orchestrator opens PR → you test the preview → you merge
```

### Rules for every subagent
1. Touch only the files your work package owns. If you need a change elsewhere, report it; don't make it.
2. Before using any Astro, Tailwind v4, `@google/genai` or Vercel API, check current usage through **Context7** (`/withastro/docs`, `/tailwindlabs/tailwindcss.com`, `/websites/googleapis_github_io_js-genai`) or the installed `node_modules/**/*.d.ts`. Don't work from memory: these are fast-moving libraries.
3. Never print, log or hardcode secrets. Never read `.env`. Never put a Gemini key, or anything derived from it, in client code.
4. Never show raw errors to users. Show generic messages in the UI and use `console.error` on the server only.
5. Code style:
   - Keep the existing patterns and names.
   - Minimal diffs.
   - Early returns.
   - No `try/catch` except around external I/O (fetch, Gemini, `request.json()`).
   - Comments only for a non-obvious "why".
6. Don't change visual design, copy or animations unless your package says so.
7. Finish with a list of files changed and anything you could not do.

---

## Target structure

```
astro.config.mjs            NEW   site, react(), sitemap(), vercel adapter, tailwind vite plugin, env schema, csp
vercel.json                 NEW   framework: astro + security headers
tsconfig.json               MOD   extends astro/tsconfigs/base, @/* -> src/*
package.json                MOD   astro scripts + deps
.env.example                NEW   GEMINI_API_KEY=
public/favicon.svg          NEW   (decoded from index.html's base64 favicon)
public/robots.txt           NEW
public/images/**            KEEP  unchanged paths (/images/...)
src/
  content.config.ts         NEW   projects collection
  content/projects/*.md     NEW   15 files (frontmatter from PROJECTS_DATA + story body)
  layouts/Base.astro        NEW   <head> SEO, theme script, global.css, analytics
  pages/index.astro         NEW   replaces App.tsx
  pages/projects/[id].astro NEW   story page
  pages/api/chat.ts         NEW   server: text chat
  pages/api/live-token.ts   NEW   server: ephemeral voice token
  lib/chat-config.ts        NEW   shared non-secret constants (models, limits)
  lib/server/gemini.ts      NEW   server-only Gemini client + system prompt
  lib/server/chat-request.ts(+ .test.ts) NEW  request validation
  lib/utils.ts              MOVED
  styles/global.css         NEW   Tailwind v4 + theme vars + former inline CSS
  components/islands.tsx    NEW   AnimatedSection-wrapped section islands
  components/IntroScreen.tsx NEW  extracted from App.tsx
  components/**             MOVED (git mv), edits listed per package
  hooks/useTheme.ts         MOVED + MOD
  constants.tsx, types.ts   MOVED + MOD
DELETED: index.html, index.tsx, App.tsx, vite.config.ts, metadata.json,
         components/icons/TechIcons.tsx, components/ui/{button,card,carousel,checkbox,dock,input,label,textarea}.tsx
```

---

## Phase 0: Foundation (1 Sonnet agent)

**Owns:** everything not yet in `src/`, plus all new files listed in this phase.
**Result:** the site builds with Astro and looks and behaves like today. The chatbot shows its "unavailable" message until Phase 2. That is intended: the key must not come back into the client.

### 0.1 Branch and visual baseline (orchestrator, before spawning)
- **Intention:** get a reference for "looks the same".
- **Motive:** the Tailwind v4 class changes are subtle, so we need something to compare against.
- **Action:**
  - `git switch -c feat/astro-migration`.
  - In the browser pane, open https://someshrao.fyi. Take a screenshot of each section (intro, hero, stats, skills, timeline, projects, certifications, testimonials, learning, contact, footer, chatbot open) in **dark and light** mode.
  - Keep the screenshots in the session scratchpad.

### 0.2 Delete dead code and unused dependencies
- **Intention:** port only what is used.
- **Motive:** nine files and eight packages are imported by nothing (confirmed by the import audit). Each one would otherwise need checking for SSR safety, Tailwind v4 and CVEs.
- **Action:**
  - Delete `components/icons/TechIcons.tsx` (empty) and `components/ui/{button,card,carousel,checkbox,dock,input,label,textarea}.tsx`.
  - `npm uninstall three @react-three/fiber @react-three/drei embla-carousel-react @radix-ui/react-checkbox @radix-ui/react-label @radix-ui/react-slot class-variance-authority`.

### 0.3 Install the Astro stack
- **Intention:** Astro 7 with React islands, Vercel output and a sitemap.
- **Motive:** Astro pre-renders HTML and hydrates only the interactive parts.
- **Action:**
  - `npm uninstall vite @vitejs/plugin-react @types/node`
  - `npm i astro @astrojs/react @astrojs/vercel @astrojs/sitemap tailwindcss @tailwindcss/vite @google/genai@latest @vercel/analytics@latest @vercel/speed-insights@latest`
  - `npm i -D @astrojs/check typescript @types/react @types/react-dom`
  - Scripts: `"dev": "astro dev", "build": "astro build", "preview": "astro preview", "check": "astro check"`. Keep `"type": "module"`.
  - `@google/genai` jumps from 1.x to 3.x. Before touching Chatbot code in Phase 2, check its changelog for breaking changes in `models.generateContent` and `live.connect`.

### 0.4 Move the source into `src/`, set up TypeScript
- **Intention:** the standard Astro layout.
- **Motive:** Astro routes from `src/pages`. Keeping everything under `src/` also keeps the `@/` alias simple.
- **Action:**
  - `git mv components hooks lib types.ts constants.tsx src/`. History is preserved and there are no content edits in this step.
  - `tsconfig.json`:
    ```json
    { "extends": "astro/tsconfigs/base",
      "include": [".astro/types.d.ts", "**/*"], "exclude": ["dist", ".vercel"],
      "compilerOptions": { "jsx": "react-jsx", "jsxImportSource": "react",
        "paths": { "@/*": ["./src/*"] } } }
    ```
  - Existing imports such as `@/components/ui/...`, `@/lib/utils` and `@/constants` then resolve unchanged.
  - Use `base`, not `strict`. Strict would turn this migration into a type-fixing exercise.

### 0.5 `astro.config.mjs` and `vercel.json`
- **Intention:** a static site by default, with server functions only where a route opts in.
- **Motive:**
  - `output: 'static'` (the default) keeps every page as plain HTML on the CDN, which is free and fast.
  - The two API routes use `prerender = false` and become Vercel functions.
  - The Vercel project preset is `vite` today, so `vercel.json` must override it, or Vercel will look for `dist/`.
- **Action:**
  ```js
  // astro.config.mjs
  import { defineConfig, envField } from 'astro/config';
  import react from '@astrojs/react';
  import sitemap from '@astrojs/sitemap';
  import vercel from '@astrojs/vercel';
  import tailwindcss from '@tailwindcss/vite';

  export default defineConfig({
    site: 'https://someshrao.fyi',
    integrations: [react(), sitemap()],
    adapter: vercel(),            // Phase 1-D adds { staticHeaders: true } + security.csp
    vite: { plugins: [tailwindcss()] },
    env: { schema: {
      GEMINI_API_KEY: envField.string({ context: 'server', access: 'secret' }),
    } },
  });
  ```
  ```json
  // vercel.json (Phase 1-D adds "headers")
  { "$schema": "https://openapi.vercel.sh/vercel.json", "framework": "astro" }
  ```
  - Add `.astro/` and `.vercel/` to `.gitignore`.
  - Update `.claude/launch.json` to port `4321` (the command `npm run dev` stays the same).

### 0.6 Tailwind v4 build (replaces the CDN)
- **Intention:** compile only the classes actually used, with the same look.
- **Motive:**
  - `cdn.tailwindcss.com` is a runtime compiler that Tailwind says not to use in production. It slows the first paint.
  - It also forces `'unsafe-inline'` into the CSP.
- **Action:**
  1. Create `src/styles/global.css` with the following. Copy the values from the current `index.html`: CSS vars at lines 16–55, h2 styles at 57–73, config at 77–134.
     - `@import "tailwindcss";`
     - `@custom-variant dark (&:where(.dark, .dark *));`, which replaces `darkMode: 'class'`.
     - The `:root { --background: … }` and `.dark { … }` HSL variable blocks, verbatim.
     - `@theme inline { --color-border: hsl(var(--border)); --color-input: …; --color-ring: …; --color-background: …; --color-foreground: …; --color-primary: hsl(var(--primary)); --color-primary-foreground: …; }`, and the same for secondary, destructive, muted, accent, popover and card. Then `--radius-lg: var(--radius); --radius-md: calc(var(--radius) - 2px); --radius-sm: calc(var(--radius) - 4px); --animate-pulse-slow: pulse 3s cubic-bezier(0.4,0,0.6,1) infinite;`.
     - `@utility container { margin-inline: auto; padding-inline: 2rem; }`, plus `max-width: 1400px` at the 2xl breakpoint. This replicates the v3 `container` config.
     - The terminal-style `main section h2` rules, the `::after` blinking cursor and the reduced-motion rule, verbatim.
     - The v3 border-color compatibility base layer from the Tailwind v4 upgrade guide, so borders without a color stay gray-200 as before.
  2. Class sweep in `src/components/**` for the v3→v4 renames. Take the list from the official upgrade guide (Context7: `/tailwindlabs/tailwindcss.com`, "changes from v3"), for example:
     - `shadow-sm→shadow-xs`, `shadow→shadow-sm`
     - `blur-sm→blur-xs`, `blur→blur-sm`
     - `backdrop-blur-sm→backdrop-blur-xs`
     - `outline-none→outline-hidden`
     - bare `ring` → `ring-3`
     - `flex-shrink-0→shrink-0`, `flex-grow→grow`
     - `*-opacity-*` → `/<opacity>` modifiers

     **Do not rename `rounded-sm/md/lg`**: the theme overrides them through `--radius-*`, exactly as v3 did. Bare `rounded` (v3 = 0.25rem) should become `rounded-sm` only if v4's bare `rounded` differs. Check against the guide.
     Use grep, e.g. `grep -rnE '\b(shadow|blur|backdrop-blur|ring|outline-none|flex-shrink|flex-grow|bg-opacity|text-opacity|border-opacity)\b' src/components`.
  3. Drop `animate-in fade-in duration-1000` from the old App wrapper. That is a `tailwindcss-animate` plugin the CDN never loaded, so it does nothing today.
- **Check (gate 0):** compare against the 0.1 screenshots, in both themes.

### 0.7 `src/layouts/Base.astro`: one `<head>` for every page
- **Intention:** each page gets its own title, description, canonical URL, OG and Twitter tags, and preview image.
- **Motive:**
  - These are the tags LinkedIn, WhatsApp and Google read.
  - Their absence was fix #1 in the traffic review.
- **Action:**
  - Props: `title`, `description`, `image` (a path under `/public`, default `/images/me.jpeg`), `type` (`'website' | 'article'`, default `website`).
  - `<html lang="en" class="scroll-smooth">`.
  - In the head:
    - charset and viewport.
    - `<title>`, `<meta name="description">`.
    - `<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site)}>`.
    - `og:title`, `og:description`, `og:type`, `og:url`, `og:image` (absolute, through `new URL(image, Astro.site)`) and `og:site_name = "Somesh Rao Coka"`.
    - `twitter:card` (`summary_large_image` for articles, `summary` for the home page) with title, description and image.
    - `<link rel="icon" href="/favicon.svg">`. Decode the base64 from `index.html:5` into `public/favicon.svg`.
    - `<link rel="sitemap" href="/sitemap-index.xml">`.
    - `<meta name="referrer" content="strict-origin-when-cross-origin">`.
    - The theme script from 0.8, as `<script is:inline>`.
    - `import '../styles/global.css'`.
    - `<slot name="head" />` for page-specific head content.
  - Body: `class="bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200"`, then `<slot />`. At the end of the body:
    ```astro
    import Analytics from '@vercel/analytics/astro'
    import SpeedInsights from '@vercel/speed-insights/astro'
    ```
    These replace the React `<Analytics/>` and `<SpeedInsights/>` from `App.tsx:169-170`.
  - Do **not** carry over the old CSP or security `<meta http-equiv>` tags. Phase 1-D sets them as real HTTP headers.

### 0.8 Theme without a flash and without cross-island context
- **Intention:** dark/light works the same, with no flash of the wrong theme.
- **Motive:**
  - Today `ThemeProvider` reads `localStorage` in a `useState` initializer. That would make server and client disagree (a hydration mismatch) and causes a flash.
  - React context also can't span separate islands.
  - The only consumers are the two `ThemeToggle`s, and both sit inside `Header`.
- **Action:**
  1. Theme script in the Base head:
     ```html
     <script is:inline>
       document.documentElement.classList.add(localStorage.getItem('theme') === 'light' ? 'light' : 'dark');
     </script>
     ```
     The default stays dark, as today.
  2. `src/hooks/useTheme.ts`:
     - The state's initial value is always `'dark'`.
     - A mount `useEffect` sets the state from `document.documentElement.classList.contains('dark')`.
     - `toggleTheme` computes the next theme, swaps the `light`/`dark` class on `<html>`, writes `localStorage`, then sets state.
     - **Remove the effect that writes the class on every render**. It would overwrite the stored theme on mount.
     - Keep the `useTheme` export and the throw-outside-provider behavior.
  3. `src/components/Header.tsx`: wrap its returned JSX in `<ThemeProvider>`. Remove `ThemeProvider` from everywhere else.

### 0.9 Intro boot screen becomes an overlay, not a gate
- **Intention:** visitors still see the boot animation once per browser session. The real content is in the HTML underneath.
- **Motive:**
  - `App.tsx:110` returns *only* the intro until Enter is pressed. Ported as-is, crawlers would see a black screen and the migration would gain nothing.
  - The intro also uses `sessionStorage` and `matchMedia` during render, which can't run on the server.
- **Action:**
  1. Move `BOOT_LINES` and `IntroScreen` from `App.tsx` into `src/components/IntroScreen.tsx`. Make it self-contained:
     - If `sessionStorage.introSeen === '1'` at mount, render `null`.
     - `onEnter` sets `sessionStorage.introSeen = '1'`, adds the `intro-seen` class to `<html>`, sets local state to unmount, and removes the Enter key listener.
  2. In the `index.astro` head slot:
     ```html
     <script is:inline>
       if (sessionStorage.getItem('introSeen') === '1') document.documentElement.classList.add('intro-seen');
     </script>
     ```
  3. In `index.astro`, before the content:
     ```astro
     <div id="intro" class="fixed inset-0 z-[100] bg-[#05070a] overflow-auto">
       <IntroScreen client:only="react" />
     </div>
     ```
     In `global.css`: `.intro-seen #intro { display: none }` and `html:not(.intro-seen) body { overflow: hidden }`.
     The black cover is static HTML, so there is no flash of content before the island loads. Crawlers get the full DOM underneath.

### 0.10 Page composition: `src/components/islands.tsx` and `src/pages/index.astro`
- **Intention:** each section is pre-rendered and hydrates only when needed.
- **Motive:**
  - Astro can't hydrate React components passed as children from `.astro`. They would render as dead HTML.
  - Today every section is wrapped in `AnimatedSection` (framer-motion), so the wrapper and the section must be one island.
  - `lazy()` and `Suspense` are no longer needed, because `client:visible` does lazy loading.
- **Action:**
  - `src/components/islands.tsx`: one named export per section, each wrapping the existing component in `AnimatedSection` with the same `id`, `className` and `delay` as `App.tsx:120-161`. Example:
    ```tsx
    export const StatsSection = ({ data }) => <AnimatedSection delay={0.2}><Stats data={data} /></AnimatedSection>;
    export const SkillsSection = ({ data }) => <AnimatedSection id="skills" className="pt-20 -mt-20"><Skills data={data} /></AnimatedSection>;
    // HeroSection (id="home"), TimelineSection, ProjectsSection, CertificationsSection,
    // TestimonialsSection, LearningSection, ContactSection — same pattern, same ids
    ```
  - `src/pages/index.astro`:
    - Use `<Base title="Somesh Rao Coka | DevOps & AI Engineer" description="DevOps & AI engineer working with Kubernetes, AWS, Terraform and agentic AI. Projects, case studies and an AI assistant that answers questions about my work.">`.
    - Import `INITIAL_DATA` from `@/constants`.
    - Render the same order as `App.tsx`:
      ```
      <BlueprintGrid client:idle />
      <div class="min-h-screen flex flex-col font-sans">
        <Header client:load name=… />
        <main class="flex-grow container mx-auto px-4 md:px-8 py-8">
          <HeroSection client:load data={personalInfo} />
          <StatsSection client:visible data={stats} />
          <SkillsSection client:visible … />  <TimelineSection client:visible … />
          <ProjectsSection client:visible … /> <CertificationsSection client:visible … />
          <TestimonialsSection client:visible … /> <LearningSection client:visible … />
          <ContactSection client:visible formspreeEndpoint=… />
        </main>
        <Footer name=… />            <!-- no directive: static HTML, zero JS -->
        <Chatbot client:idle />     <!-- Phase 2 removes the systemInstruction prop -->
      </div>
      ```
    - Head slot: the intro script from 0.9, and a JSON-LD `Person` block with `name`, `url` (site), `jobTitle`, `image` (absolute `/images/me.jpeg`) and `sameAs` (the LinkedIn, GitHub and Instagram URLs from `PERSONAL_INFO.socialLinks`). Use `<script type="application/ld+json" set:html={JSON.stringify(person)} />`.
  - For Phase 0, Chatbot still receives `systemInstruction={createChatbotSystemInstruction(INITIAL_DATA)}`.
  - Then delete `App.tsx`, `index.tsx`, `index.html`, `vite.config.ts` and `metadata.json`.

### 0.11 SSR correctness fixes (small edits in existing components)
- **Intention:** server HTML and the first client render match, and important text is in the HTML.
- **Motive:**
  - A mismatch makes React throw away the server HTML (a hydration error).
  - Some text is currently only produced by JavaScript, so crawlers never see it.
- **Action:**
  - `Certifications.tsx:56, :72`: replace the `Math.random()` used during render (serial number and barcode bars) with a deterministic value derived from the card index or title, for example a small hash or a seeded LCG. Keep the visual output similar.
  - `Timeline.tsx:34, :77`: add `timeZone: 'UTC'` to the `toLocaleDateString` options. Server (UTC) and visitor then agree. This also fixes visitors west of UTC seeing the previous month.
  - `Testimonials.tsx` (`ScrambleText`):
    - Keep the scramble animation, but mark the animated span `aria-hidden="true"`.
    - Add `<span className="sr-only">{text}</span>` with the real quote, so the quote is in the HTML for crawlers and screen readers.
  - `Skills.tsx`: add a `<ul className="sr-only">` listing every skill name from `data`. The terminal only renders skills after the user types a command, so today crawlers see none of the Kubernetes, AWS and similar keywords.
  - `Header.tsx:26-33, :45`: change `href: '#x'` to `href: '/#x'`, so the nav also works from `/projects/*` pages. On `/` the browser still scrolls without reloading.
  - `Chatbot.tsx:14`:
    - Replace `process.env.GEMINI_API_KEY` with `undefined as string | undefined`.
    - Add the comment `// Phase 2 moves Gemini calls to /api — key never ships to the browser`.
    - `process` does not exist in Astro client code, and the existing "not configured" message then shows.

### Gate 0 (orchestrator)
1. `npm install && npm run build` succeeds with no hydration or type errors in the output.
2. `grep -rl "AIza" .vercel/output/` returns **nothing**. Same for `grep -rl "GEMINI_API_KEY" .vercel/output/static/`.
3. `grep -c "DevOps Engineer at Cloudpepper" .vercel/output/static/index.html` ≥ 1: the bio is in the HTML. `grep -o 'property="og:[a-z_:]*"' .vercel/output/static/index.html` lists the OG tags.
4. `preview_start portfolio` (port 4321), then check:
   - The intro shows, Enter dismisses it, and reloading in the same tab skips it.
   - The theme toggles, persists across reloads, and there is no flash.
   - Nav anchors work.
   - The console shows **no hydration warnings**.
   - Every section looks like the 0.1 screenshots in both themes.
5. Commit `refactor(site): migrate Vite SPA to Astro static islands`.

---

## Phase 1: two Sonnet agents in parallel

### 1-B: Content collection and project story pages
**Owns:**
- `src/content.config.ts`
- `src/content/projects/*.md`
- `src/pages/projects/[id].astro`
- `src/pages/index.astro`
- `src/constants.tsx`
- `src/types.ts`
- `src/components/Projects.tsx`
- `src/components/ui/CoverFlowCarousel.tsx`

**B.1 Collection schema.**
- **Intention:** projects become Markdown with typed frontmatter.
- **Motive:** a new case study should be one new file, not a code change. There should also be one source of truth: the carousel, the pages and the chatbot all read from it.
- **Action:**
  ```ts
  // src/content.config.ts
  import { defineCollection } from 'astro:content';
  import { glob } from 'astro/loaders';
  import { z } from 'astro/zod';
  const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),          // the existing card summary
      image: z.string().optional(),     // path under /public, e.g. /images/faciolock.png
      github: z.string().url().optional(), // check the Zod version shipped by astro/zod
      order: z.number(),                // carousel order
      draft: z.boolean().default(true),
    }),
  });
  export const collections = { projects };
  ```

**B.2 Migrate the 15 entries.**
- **Intention:** the same cards, now driven by files.
- **Action:** for each entry in `PROJECTS_DATA` (`constants.tsx:243-334`), in the current order:
  - Create `src/content/projects/<id>.md`. Copy `title` and `description`, map `imageUrl` to `image` and `githubUrl` to `github`, set `order` to 1–15 and `draft: true`.
  - The body is the single line `<!-- story: Phase 2-C -->`.
  - File ids, in order: `faciolock`, `rackd`, `nbs-os`, `queue-driven-autoscaling`, `email-agents`, `odoo-module-automation`, `multimodal-agentic-ai`, `ssl-certificate-migration`, `proactive-autoscaling`, `gitops-argocd`, `add-a-pinch`, `spend-track`, `the-ugly-2048`, `smart-patient-health-monitoring`, `home-inviolability`.

**B.3 `constants.tsx`.**
- **Intention:** remove the duplicate project data and fix prompt bugs.
- **Motive:**
  - `constants.tsx:409` looks up a `Twitter` link that doesn't exist, so the prompt contains `undefined`.
  - Line 423 asks for Markdown, but the chat shows plain text, so users see literal `**` characters.
- **Action:**
  - Delete `PROJECTS_DATA` and the `projects` key of `INITIAL_DATA`.
  - Change the signature to `createChatbotSystemInstruction(data: typeof INITIAL_DATA, projects: { title: string; description: string }[])`, and pass `projects` through to `createPortfolioDataString`.
  - Build the "Contact & Socials" lines from `socialLinks.map(...)` instead of looking up three fixed names.
  - Fix the `e-_g.` typo at line 421.
  - Change the Markdown instruction to: "Reply in plain text, no Markdown."

**B.4 `types.ts` and `Projects.tsx`.**
- `Project` becomes `{ title; description; imageUrl?; githubUrl?; href: string }`. Drop the unused `interactiveComponent`.
- `Projects.tsx` maps `url: project.href`.

**B.5 `CoverFlowCarousel.tsx`.**
- **Motive:** links currently always open in a new tab. Internal story links should open in the same tab.
- **Action:** `target={item.url.startsWith('/') ? undefined : '_blank'}`. Keep `rel` on external links.

**B.6 `index.astro`.**
- Use `getCollection('projects')`, sorted by `order`, and map each entry to `Project`:
  - `href`: `/projects/${id}` if the page is published (`!draft || import.meta.env.DEV`), otherwise `github ?? '#'`.
- Pass the result to `ProjectsSection`.
- Pass the same list's `{title, description}` into the Phase 0 `createChatbotSystemInstruction` call, so the new signature compiles.

**B.7 `src/pages/projects/[id].astro`.**
- **Intention:** one indexable story page per project.
- **Motive:** every page is another way for people to find you through search, and something to share on LinkedIn.
- **Action:**
  - `getStaticPaths` builds the collection, filtered by `({ data }) => import.meta.env.DEV || !data.draft`, so drafts are visible in `npm run dev` only.
  - Use `const { Content } = await render(entry)`.
  - Use `<Base title={`${title} | Somesh Rao Coka`} description={description} image={image} type="article">`.
  - Render, in order:
    - `<Header client:load name=…/>`
    - an `<article class="container …">` with a back link `← All projects` to `/#projects`, an `<h1>`, a hero `<img>` (if set, with `alt=title`), `<Content />`, a GitHub link (`rel="noopener noreferrer"`), and the closing line *"Curious how it works under the hood? Open the chat (bottom-right) and ask Jarvis about {title}."*
    - `<Footer/>`
    - `<Chatbot client:idle/>`
  - Style the Markdown body with a small scoped `<style>` in this file (h2, p, ul, code, a; both themes). **No new typography plugin.**

**Gate (part of gate 1):**
- In `npm run dev`, `/projects/faciolock` renders and the carousel card links there in the same tab.
- In `npm run build`, no `projects/` pages are generated (all drafts), and cards link to GitHub.

### 1-D: Security hardening
**Owns:**
- `astro.config.mjs`
- `vercel.json`
- `src/layouts/Base.astro`
- `public/robots.txt`
- `src/components/Contact.tsx`
- `.gitignore`
- `.env.example`
- `README.md`
- `package.json` and `package-lock.json` (audit fixes only)

**D.1 CSP as an HTTP header, with hashes instead of `'unsafe-inline'`.**
- **Intention:** scripts run only from this site, or from inline scripts Astro has hashed.
- **Motive:** today's meta CSP allows any inline script, and `frame-ancestors` in meta does nothing.
- **Action:**
  - In `astro.config.mjs`, set `adapter: vercel({ staticHeaders: true })` and:
    ```js
    security: { csp: { directives: [
      "default-src 'self'",
      "img-src 'self' data: https:",
      "font-src 'self'",
      "connect-src 'self' https://formspree.io wss://generativelanguage.googleapis.com",
      "form-action 'self' https://formspree.io",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ] } },
    ```
    Check the exact `security.csp` shape in Context7, `/withastro/docs` configuration reference.
  - In `Base.astro` frontmatter: `Astro.csp?.insertStyleResource({ resource: "'unsafe-inline'", kind: 'attribute' })`. framer-motion and React put `style=""` attributes in the server HTML. Only *attributes* are allowed, not `<style>` blocks or scripts.
  - Known follow-on: `Chatbot.tsx`'s inline `<style>` block would be blocked. Phase 2-A moves it to `global.css`.
  - The Vercel preview toolbar may be blocked on preview deploys. That's acceptable.

**D.2 `vercel.json` headers.**
- **Intention:** clickjacking, MIME sniffing and permission hardening that browsers actually enforce.
- **Action:** add, for `"source": "/(.*)"`:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), geolocation=(), payment=(), microphone=(self)`. The microphone is needed for voice chat.

  Don't add HSTS. Vercel already sends it; confirm at gate 3.

**D.3 `public/robots.txt`.**
```
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://someshrao.fyi/sitemap-index.xml
```

**D.4 Contact form.**
- **Motive:**
  - The `_gotcha` honeypot at `Contact.tsx:291` is never included in the POST body (`:69-74`), so bots aren't filtered.
  - Fields have no length limits.
- **Action:**
  - Read the honeypot value through a ref or state. If it's non-empty, skip the `fetch` and show the normal success state, so the bot learns nothing. Otherwise include `_gotcha: ''` in the payload.
  - Add `maxLength`: name 100, email 254, message 5000.
  - Error handling is already generic. Keep it.

**D.5 Repo hygiene.**
- `.gitignore`: add `.env.*` and `!.env.example`. Today only `.env`, `.env.local` and `.env.*.local` are ignored.
- `.env.example`: `GEMINI_API_KEY=`.
- `README.md` (currently 0 bytes), short and factual:
  - stack;
  - `npm i`, `cp .env.example .env`, `npm run dev`;
  - "the Gemini key is server-only (`astro:env/server`), never `PUBLIC_`";
  - how to add a case study (a new `.md` in `src/content/projects/`, `draft: false` to publish).

**D.6 Dependencies.**
- After Phase 0's fresh install, run `npm audit --omit=dev`, then `npm audit fix` (**no `--force`**).
- Report what remains. Target: 0 critical and 0 high in production dependencies. The old `vite@6`, `protobufjs` and `ws` advisories should be gone with the new dependency tree.

### Gate 1 (orchestrator)
- `npm run build` succeeds.
- `cat .vercel/output/config.json | jq '.routes[] | select(.headers) | .headers' | head` shows `content-security-policy`. If the exact path differs, find where `staticHeaders` writes it.
- Run the dev checks from 1-B.
- Commit:
  - `feat(projects): markdown case-study collection and story pages`
  - `fix(security): CSP and security headers over HTTP, working honeypot`

---

## Phase 2: Sonnet and Haiku in parallel

### 2-A: Gemini moves server-side (Sonnet)
**Owns:**
- `src/lib/chat-config.ts`
- `src/lib/server/**`
- `src/pages/api/**`
- `src/components/Chatbot.tsx`
- `src/pages/index.astro` and `src/pages/projects/[id].astro`, **only** the `<Chatbot>` line
- `src/styles/global.css`, append only

**Intention:** the key exists only in the Vercel function environment. The browser sends questions and gets answers or a short-lived voice token.

**Motive:**
- Anyone can copy the key from the bundle today and use it for their own projects.
- Client-side limits (`Chatbot.tsx:7-8`) reset on reload, and the client also sends the system prompt (`Chatbot.tsx:278, 320`).

**A.1 `src/lib/chat-config.ts`.** These are non-secret values, shared by client and server, so the locked token config and the client's `live.connect` can't drift apart:
```ts
export const TEXT_MODEL = 'gemini-2.5-flash';
export const LIVE_MODEL = 'gemini-3.1-flash-live-preview';
export const VOICE_NAME = 'Zephyr';
export const MAX_HISTORY = 20;
export const MAX_USER_CHARS = 500;
export const MAX_MODEL_CHARS = 4000;
```
These are the current values from `Chatbot.tsx:185, 277, 303, 317`.

**A.2 `src/lib/server/gemini.ts`** (server-only; importing `astro:env/server` makes a client import fail the build):
- `import { GEMINI_API_KEY } from 'astro:env/server'`.
- `export const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY })`.
- `export async function getSystemInstruction()`:
  - Build once and cache in a module-level promise.
  - Call `createChatbotSystemInstruction(INITIAL_DATA, (await getCollection('projects')).map(p => ({ title: p.data.title, description: p.data.description })))`.
  - Include all 15 projects: the descriptions are already public.
- `export function isSameOrigin(request: Request)`:
  - Return `request.headers.get('origin') === new URL(request.url).origin`.
  - This works for production, preview and localhost.
  - Comment: it blocks *other websites* from calling the API through visitors' browsers. It does not stop scripts, which is the WAF's job.

**A.3 `src/lib/server/chat-request.ts` and `chat-request.test.ts`.**
- **Motive:** validating input from the internet is the trust boundary, so it gets one runnable check.
- **Action:**
  - Write the pure function `parseChatMessages(body: unknown): { role: 'user' | 'model'; text: string }[] | null`. It returns `null` unless all of these hold:
    - `body.messages` is an array of 1–`MAX_HISTORY` items;
    - each item has `role` of `user` or `model` and a string `text`;
    - user text ≤ `MAX_USER_CHARS` and model text ≤ `MAX_MODEL_CHARS`;
    - the last item is from `user`.
  - Write a `node:test` file covering: a valid case, empty, too many, a bad role, too long, last message not from `user`, and a non-object body.
  - Run it with `node --test src/lib/server/chat-request.test.ts`. Node 24 strips TypeScript types natively, so import the module with its `.ts` extension.

**A.4 `src/pages/api/chat.ts`:**
```ts
export const prerender = false;
export const POST: APIRoute = async ({ request }) => {
  if (!isSameOrigin(request)) return json({ error: 'forbidden' }, 403);
  const messages = parseChatMessages(await request.json().catch(() => null));
  if (!messages) return json({ error: 'bad_request' }, 400);
  try {
    const res = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
      config: { systemInstruction: await getSystemInstruction(), maxOutputTokens: 800 },
    });
    return json({ text: res.text ?? '' }, 200);
  } catch (err) {
    console.error('chat failed', err);          // server log only
    return json({ error: 'unavailable' }, 502); // generic to the user
  }
};
```
Define `json()` as a 3-line local helper.

**A.5 `src/pages/api/live-token.ts`.** Same guard. Then:
```ts
const now = Date.now();
const token = await ai.authTokens.create({ config: {
  uses: 1,                                                    // one voice session per token
  expireTime: new Date(now + 10 * 60_000).toISOString(),      // session hard-stops at 10 min
  newSessionExpireTime: new Date(now + 60_000).toISOString(), // must connect within 60 s
  liveConnectConstraints: { model: LIVE_MODEL, config: {
    responseModalities: [Modality.AUDIO],
    speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } } },
    systemInstruction: await getSystemInstruction(),
    inputAudioTranscription: {}, outputAudioTranscription: {},
  } },
  lockAdditionalFields: [],            // client can't change model/prompt/config
  httpOptions: { apiVersion: 'v1alpha' },
} });
return json({ token: token.name }, 200);
```
- Wrap the call in `try/catch`, returning a generic 502 like A.4.
- **Check the exact parameter shape** against the installed `@google/genai` types before writing it. The docs are labeled experimental.
- The config matches today's `Chatbot.tsx:275-281` exactly.

**A.6 `Chatbot.tsx`.**
- Remove `getAI()`, the `_ai` singleton and the `systemInstruction` prop. Update the two `<Chatbot>` usages in the `.astro` pages.
- **Text:**
  - `fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: currentHistory.slice(-MAX_HISTORY) }) })`.
  - If the response is not ok (including the WAF's 403), show one generic line: "Jarvis is busy right now. Try again in a minute."
  - Keep the client-side 5/min limiter and the 500-character cap as UX only.
- **Voice:**
  - `POST /api/live-token`, then `new GoogleGenAI({ apiKey: token, httpOptions: { apiVersion: 'v1alpha' } })`.
  - Call `ai.live.connect({ model: LIVE_MODEL, config: { …same as A.5 minus systemInstruction… }, callbacks })`.
- **Fix the two stuck-UI bugs the audit found:**
  - Wrap the `live.connect` and `getUserMedia` awaits in `try/catch`. On failure, call `stopConversation()` and show a generic status.
  - Make `onclose` call `stopConversation()`. Sessions now end at the 10-minute expiry, and the UI must reset.
- Move the inline `<style>` block (`Chatbot.tsx:450-462`: `fade-in-up` and `scan` keyframes plus `.animate-fade-in-up`) to `global.css`, so the strict CSP doesn't block it.

### 2-C: Story drafts for all 15 projects (Haiku, one draft per agent, at most 2 running at once)
**Each Haiku agent owns exactly one file:** only the **body** (below the frontmatter) of `src/content/projects/<id>.md`. It doesn't change the frontmatter and leaves `draft: true`.

**Queue and pacing (orchestrator):**
- Work through the 15 ids in `order`. Start with **2** Haiku agents. Each time one finishes, send its draft to the Opus reviewer, then start the next id. Never run more than 2 Haiku agents at once.
- **Calibration stop:** after the **first 2 drafts**, stop and let Opus review both against the style guide.
  - If there is a systemic problem (tone, length, invented facts, structure), fix the style guide in this brief **before** spawning the rest.
  - Record the change in `.claude/notes/todo.md`.
- **Per-draft Opus review.** The reviewer checks:
  1. word count is 150–300;
  2. the shape is followed (hook, `## The problem`, `## What I built`, `## Where it landed`, curiosity close);
  3. **every factual claim traces to the README or the frontmatter**: no invented metrics, users or employers;
  4. no banned hype words;
  5. the frontmatter is untouched.

  On failure, the orchestrator sends the findings back to **that same** Haiku agent through `SendMessage` for one revision. If it still fails, Opus edits it directly. Opus is read-only for code, but story text is fine to edit.
- Ids, in order: faciolock, rackd, nbs-os, queue-driven-autoscaling, email-agents, odoo-module-automation, multimodal-agentic-ai, ssl-certificate-migration, proactive-autoscaling, gitops-argocd, add-a-pinch, spend-track, the-ugly-2048, smart-patient-health-monitoring, home-inviolability.
- 2-A (Sonnet) runs alongside the Haiku queue. Its files never overlap the `.md` files.

**Intention:** short stories that make a recruiter or engineer want to know more, and open the repo or ask Jarvis.

**Motive:** you asked for story-led, curious, and not too much text.

**Sources (facts only from these):**
- The file's own frontmatter.
- The repo README: `gh api repos/SomeshRao007/<repo>/readme -H 'Accept: application/vnd.github.raw'`, with the repo name taken from the `github` URL.
- `gh repo view SomeshRao007/<repo> --json description,languages,topics`.

If the repo is private or has no README, write from the frontmatter only and put `<!-- TODO(somesh): add the real story details -->` where facts are missing.

**Style guide (identical for all three agents):**
- **150–300 words.** First person ("I"). Plain, confident, no hype words ("revolutionary", "cutting-edge", "seamless", "leverage"). No emojis.
- Shape:
  1. **Opening hook**, 1–2 sentences, no heading. A concrete moment, frustration or question that pulls the reader in. Example of the *style*: "Typing my password forty times a day felt absurd when my laptop already had an infrared camera staring at me."
  2. `## The problem`: 2–3 sentences. What was broken or missing, and why it mattered.
  3. `## What I built`: the journey. One key decision or twist ("the obvious approach failed because…"), then how it works. At most 3–5 bullets for the stack.
  4. `## Where it landed`: the outcome, using **only facts from the sources**. No invented numbers, users, employers or results. If unknown, add the TODO comment.
  5. **Closing curiosity line**, no heading: an open question or teaser, then "See the code on GitHub" (link to `github`, if present) and "or ask Jarvis how it works."
- Markdown only: `##`, paragraphs, bullets, `code`, links. No HTML and no images in the body (the page already shows the hero image).
- Return a list of every TODO left, per file.

**Calibration changes (session 2, after Opus reviewed faciolock: FAIL on invented claims; rackd: PASS with nits). These apply to all remaining drafts:**
- Repo metadata: `gh repo view SomeshRao007/<repo> --json description,languages,repositoryTopics`. gh rejects `topics`.
- `## The problem`: build it only from what the README says the project does, avoids or replaces. No "most X" claims and no claims about other tools unless the README makes them. Describe a named third-party project only in the README's words.
- No implied metrics: no numbers, speeds or durations, even figurative ones ("in a second", "instantly"), unless a source states them. When a source gives a concrete number (counts, limits, versions), use one.
- The twist: if the README tells no story of a failed first attempt, state the key design decision and the reason the README gives for it. Never invent a failed attempt or a timeline.
- No repeats: each section adds new facts. `## Where it landed` covers how the project ships (live URL, packaging, license, tests, roadmap) and is not a recap of the problem.
- Stack bullets follow the decision paragraph directly, with no lead-in line.
- TODO:
  - Use at most one.
  - Put it on its own line at the end of `## Where it landed`.
  - Name the missing fact, e.g. `<!-- TODO(somesh): whether you use it daily -->`.
  - Add it only when no source gives a personal outcome.
  - It does not count toward the word total.
- The example hook describes faciolock only; don't reuse its sentence pattern ("X felt absurd when…").
- Banned words also include: robust, powerful, game-changer, blazing, effortless, innovative, state-of-the-art, next-gen.
- (Added after round 3) Never refer to "the README" in story text. State the fact itself. Don't list the stack more than once.
- (Added after round 3) If the README is a bare template, facts may come from the repo's own code (`gh api repos/.../contents`), but only from what the code plainly shows.

### Gate 2 (orchestrator)
1. Run `node --test src/lib/server/chat-request.test.ts`. It must pass.
2. `npm run build`, then both of these must return **nothing**:
   - `grep -rl "AIza" .vercel/output/`
   - `grep -rl "GEMINI_API_KEY" .vercel/output/static/`
3. Local API (needs your key in `.env`: **you create it, I never read it**). Then `npm run dev`. Don't print the token in logs.
   - `curl -s -X POST localhost:4321/api/chat -H 'Origin: http://localhost:4321' -H 'Content-Type: application/json' -d '{"messages":[{"role":"user","text":"What does Somesh do?"}]}'` → 200 with `text`.
   - The same call with `-H 'Origin: https://evil.example'` → 403.
   - With 21 messages → 400.
   - `curl -s -X POST localhost:4321/api/live-token -H 'Origin: http://localhost:4321'` → 200 with a `token` field.
4. In the browser pane, text chat answers, and DevTools → Network shows only `{messages}` sent (no system prompt, no key). **You test voice yourself**, because the browser pane has no microphone: speak, hear a reply, and see the session end cleanly when you close it.
5. Read 2–3 of the drafts in dev (`/projects/<id>`). The orchestrator lists all TODOs for you.
6. Commits:
   - `fix(chatbot): call Gemini from server routes; voice via ephemeral tokens`
   - `docs(projects): draft case-study stories`

---

## Phase 3: Ship (orchestrator + you)

0. **Final Opus review** of the whole branch, read-only: `git diff main...feat/astro-migration`, checked against this plan end to end. Fix any must-fix items through the owning Sonnet agent, or a fresh one for cross-cutting fixes. Re-run gates 0–2.
1. Push **only the branch** (`git push -u origin feat/astro-migration`) and open a PR into `main`, with the conventional title `feat(site): migrate to Astro, server-side Gemini, security headers`. Vercel builds a preview, behind SSO. **The orchestrator never merges.**
2. Check the preview with the Vercel MCP (`web_fetch_vercel_url`, which handles SSO). The browser pane also works if you sign in. Check:
   - The response headers include `content-security-policy`, `x-frame-options: DENY`, `permissions-policy` and `strict-transport-security`.
   - The HTML contains the bio and the OG tags.
   - The browser console shows **zero CSP violations** on `/` and with the chat open.
   - Text chat works on the preview.
3. Do the manual steps **M1–M5** below.
4. Read the drafts and flip `draft: false` on the ones you're happy with (on the branch). **You merge the PR.** That is the production deployment.
5. Post-merge production checks (the orchestrator can run these when you say the merge is done):
   ```bash
   curl -sI https://someshrao.fyi | grep -iE 'content-security|x-frame|x-content|permissions|referrer|strict-transport'
   curl -s https://someshrao.fyi | grep -c 'DevOps Engineer at Cloudpepper'
   curl -s https://someshrao.fyi/robots.txt
   curl -s https://someshrao.fyi/sitemap-index.xml
   curl -s -o /dev/null -w '%{http_code}\n' -X POST https://someshrao.fyi/api/chat -H 'Origin: https://evil.example' -H 'Content-Type: application/json' -d '{}'
   ```
   Expect the headers present, a count ≥ 1, a robots file, a sitemap, and `403`.
   - Then paste https://someshrao.fyi into the LinkedIn Post Inspector (linkedin.com/post-inspector). A preview with title, description and image should appear.

## Manual steps for you (cost: $0)

- **M1. Rotate the Gemini key (required).** The old key has been readable in the public bundle since the site went live.
  1. In Google AI Studio, create a new key.
  2. In Vercel, go to Project `portfolio` → Settings → Environment Variables → `GEMINI_API_KEY`. Replace the value for Production and Preview (keep it *sensitive*).
  3. Redeploy.
  4. Delete the old key in AI Studio.

  Do this **after** the new code is live. Before that, the old site still needs a key in its bundle.
- **M2. Restrict the new key.** In Google Cloud Console → APIs & Services → Credentials → the key:
  - Under API restrictions, allow only the **Generative Language API**.
  - If billing is enabled on that project, add a budget alert. On the free tier, abuse can only use up quota; it can't cost money.
- **M3. WAF rate limit (free on Hobby).** In Vercel → Project → Firewall → Configure → New Rule:
  - Name `Rate limit API`.
  - If **Request Path** *starts with* `/api/`, then **Rate Limit**, fixed window **60 s**, **20 requests**, key **IP**, action **Deny**.
  - If Hobby doesn't allow these exact numbers, pick the closest allowed values.
  - Publish.
  - The next session can apply this through the Vercel MCP (`put_firewall_config`) instead, **only after asking you**.
  - It's safe to add before the merge: today's production site never calls `/api/*`.
- **M4. Check the Vercel build settings.** In Project → Settings → Build & Deployment, make sure there are no manual overrides on Output Directory or Build Command. `vercel.json` sets `framework: astro`, and a leftover `dist` override would break the deploy.
- **M5. Search engines.** Add someshrao.fyi to Google Search Console and Bing Webmaster Tools and submit `https://someshrao.fyi/sitemap-index.xml`.

## Deliberately skipped (and when to add)
- **Stats count-up shows `0` in the server HTML**: these numbers aren't search terms. Add `sr-only` real values if they ever matter.
- **The hero `<h1>` is "What I Do?", not your name**: the name is carried by `<title>`, OG and JSON-LD. Change it only if you want to touch the design.
- **No-JS visitors see sections at `opacity: 0`** (framer's initial state): rare, and Google renders JS. Add a `<noscript>` style if needed.
- **Generated OG image (1200×630)**: the home page uses `/images/me.jpeg` and project pages use the project image. Drop a `public/og.png` in later for a nicer LinkedIn card.
- **`astro check` with the strict tsconfig, `ScriptProcessorNode` → `AudioWorklet`, chat Markdown rendering**: none are needed for this migration.
- **Upstash or other rate limiters**: you chose zero cost; the WAF covers it.

## Critical files (current → future)
- `App.tsx` → `src/pages/index.astro` + `src/components/islands.tsx` + `src/components/IntroScreen.tsx`
- `index.html` (head, CSS, Tailwind config) → `src/layouts/Base.astro` + `src/styles/global.css`
- `vite.config.ts:14` (key leak) → deleted; key in `src/lib/server/gemini.ts` through `astro:env/server`
- `components/Chatbot.tsx` → `src/components/Chatbot.tsx` + `src/pages/api/{chat,live-token}.ts`
- `constants.tsx:243-334` (`PROJECTS_DATA`) → `src/content/projects/*.md`
- `hooks/useTheme.ts` → `src/hooks/useTheme.ts` (scoped to Header)
- Reused unchanged: `lib/utils.ts` (`cn`), `components/AnimatedSection.tsx`, every section component, `createChatbotSystemInstruction` (new signature only)
