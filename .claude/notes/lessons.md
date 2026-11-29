# Lessons

## Subagent orchestration in plans (2026-11-29)
Correction: the Astro migration plan had 3 Haiku agents drafting 5 stories each, had no review step, and left the branch policy implicit.
Rules:
- Name the agent type and explain why. `general-purpose` is the coding-capable type; `model` picks Sonnet, Haiku or Opus.
- Content or repetitive work: give each agent **one unit** (one draft), run **at most 2 at a time**, and start the next agent when one finishes.
- Add an **Opus review checkpoint** after every work package and every draft, with a calibration stop after the first 2 drafts.
- All work goes on a feature branch. Never commit to or merge into `main`; the user merges the PR.

## Context hand-off threshold (2026-11-29)
Correction: the user set "at ~260k context, save and hand off". I acknowledged it, then kept going well past it: screenshots, browser measurements and long subagent reports pile up fast.
Rules:
- When the user sets a context threshold, treat it as a hard stop. Hand off early, at about 75% of it, rather than late.
- Check context after every phase gate and after every browser-heavy step. Screenshots and DOM dumps are the expensive part.
- Hand-off order:
  1. stop running subagents;
  2. write the exact state to `.claude/notes/todo.md` (done, in flight, open issues, next command);
  3. `hand_off_to_session`.

## Context hand-off, second miss (2026-11-29, session 2)
Correction: the user said "u r not following context limit". The causes were many parallel agent reports and long hand-written agent prompts, with no running estimate of context use.
Rules:
- Each agent report costs about 1–2k tokens, and each prompt you write costs about 1.5k. After about 25 agent round-trips, assume you are near the limit.
- Save state to todo.md after every review pair, not only at gates, so a hand-off at any moment needs nothing new.
- When the user restates the limit, hand off at the next safe point. Do not dispatch more work first.
