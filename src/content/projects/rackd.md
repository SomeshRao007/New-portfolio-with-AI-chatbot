---
title: "Rackd"
description: "Offline-first workout tracker built with React, TypeScript and Cloudflare."
image: "/images/rackd-favicon.svg"
github: "https://github.com/SomeshRao007/Rackd"
order: 2
draft: true
---

Halfway through a set is the worst moment for a loading spinner. Rackd is the workout tracker I wanted: fast enough to use mid-set, usable with no signal, and able to tell me what to train next.

## The problem

Most trackers stop at logging, and a gym is a poor place to depend on a connection. I wanted an app that records every set reliably, even when the phone has no signal, and that does more than store numbers. Planning the next session should not be a separate chore.

## What I built

The key decision was to make the device the first place a set is saved. Writes go to a local RxDB store on IndexedDB and replicate to Cloudflare D1 once I'm back online. Conflicts use last-write-wins by `updatedAt`, with no CRDTs.

One detail I care about: opening the app never creates a session or moves my plan forward. The day is held in memory and only written on my first real action.

- React 19, TypeScript, Vite and Tailwind CSS
- RxDB on Dexie (IndexedDB) for local-first storage
- Cloudflare Pages Functions and D1 (SQLite) for sync
- Google OAuth and email/password sign-in with stateless JWTs

## Where it landed

Rackd is live at [rackd.someshrao.fyi](https://rackd.someshrao.fyi/). It covers rotating plans, session generation, progression suggestions, readiness check-ins, plan sharing and a library of 1,937 exercises. The optional AI layer and progress photos are still on the roadmap.

<!-- TODO(somesh): how you use Rackd yourself, and since when -->

How much should an app decide for you, and how much should stay in your hands? [See the code on GitHub](https://github.com/SomeshRao007/Rackd) or ask Jarvis how it works.
