---
title: "NBS OS"
description: "A finetuned AI model into an OS agent for desktop automation."
image: "/images/nbs-os-base.png"
github: "https://github.com/SomeshRao007/NBS_OS.git"
order: 3
draft: true
---

What if "find files over 100MB modified in the last week" got a correct command back, and nothing left the machine?

## The problem

General-purpose assistants know Linux, but using one means leaving the terminal, pasting in your context, and trusting a cloud endpoint with your system state. NBS OS is a Debian-based distribution with a fine-tuned model built in, one that knows your distro, working directory and session history.

## What I built

The interesting problem was never calling an LLM. It was making a 4B model on consumer hardware reliable enough to trust with shell commands. The fine-tuned model alone scored 88% on a 164-question evaluation set. A harness around it, covering routing, retrieval, validation and sandboxing, raised that to 98.8%. Each generated command is checked against real `--help` schemas, classified by risk, and run inside a bubblewrap sandbox.

- Qwen3.5-4B, QLoRA fine-tuned and quantized to GGUF Q4_K_M
- llama.cpp for local inference, with OpenRouter as an opt-in cloud backend
- Python daemon on D-Bus, with FAISS memory and MiniLM embeddings
- KDE Plasma widget and PySide6 settings app
- Debian live-build for the bootable ISO

## Where it landed

Every stage works end to end, from training data to a bootable ISO. There is no published ISO release yet, so you build it locally with `docker-build.sh` inside a Debian 13 container. The model ships separately on Hugging Face as `SomeshRao007/qwen_os_ai` under Apache-2.0. Known gaps are the `debugging` and `systemd` domains at 87.5% and 80%, and per-token replies in the chat UI, which are scaffolded but not wired up.

<!-- TODO(somesh): whether you use it daily -->

Curious how a 4B model reaches 98.8%? The harness is the part I would open first. [See the code on GitHub](https://github.com/SomeshRao007/NBS_OS.git) or ask Jarvis how it works.
