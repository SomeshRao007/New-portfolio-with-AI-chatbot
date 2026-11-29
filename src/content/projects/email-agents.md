---
title: "Email Agents"
description: "Agentic email desktop app built with Tauri, React and TypeScript."
image: "/images/email-message.svg"
github: "https://github.com/SomeshRao007/email-agents.git"
order: 5
draft: true
---

What if every email draft you accepted, edited or rejected shaped the next one?

## The problem

Email Agents is a desktop app that turns a short note and an instruction type into an email body. Its prompt rules ask the model for the body only: no preamble, no `Subject:` line unless asked, no code fences.

## What I built

The key decision was to feed the user's verdicts back into the prompt. Accepted drafts become examples of the tone, length and phrasing to match, edited drafts arrive with a diff of the changes, and rejected drafts become patterns to avoid.

- Tauri 2 shell with React 19 and TypeScript, built with Vite
- Ollama, OpenRouter and NVIDIA as model providers
- Zustand stores (`useAppStore`, `useMemoryStore`, `useSecretsStore`)
- `diff` to turn edits into correction notes

## Where it landed

It is at version 0.1.0 and runs from source through the Tauri CLI. The repo has no release build, license or tests.

<!-- TODO(somesh): why you built it and whether you use it for your own email -->

Can a model learn your tone from the drafts you reject? [See the code on GitHub](https://github.com/SomeshRao007/email-agents.git) or ask Jarvis how it works.
