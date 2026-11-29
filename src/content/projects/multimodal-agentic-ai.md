---
title: "Multimodal Agentic AI system (coding)"
description: "Multiple agents communicate with each other to solve a single problem efficiently."
image: "/images/multi-modal-ai.png"
github: "https://github.com/SomeshRao007/Multi-Model-AI-System.git"
order: 7
draft: false
---

Today's Tesla stock price and 9^56 are two different jobs. Why should both take the same path?

## The problem

Some questions need live web data, others need step-by-step reasoning. Running every agent on every question spends API calls and compute on steps that question never needed.

## What I built

The key decision was a routing step. An Analyst agent reads each problem first and decides whether it needs internet research or pure logical reasoning. Then only one of the Search Agent or the Reasoning Agent runs, and a Synthesizer compiles the final answer. The reason is compute and API cost: only the agents a problem needs should run. Reasoning happens on local models, so a compound-interest calculation needs no internet access.

- CrewAI 0.152.0 with ConditionalTask support
- Ollama for local models such as Qwen3, Gemma3 and DeepSeek-R1
- OpenRouter for cloud-hosted models
- BraveSearch and website scraping for live information
- Python 3.12+

## Where it landed

It runs from source. You clone the repo, run `pip install -r requirements.txt`, and pick a mode: fully local through Ollama, hybrid with OpenRouter, or OpenRouter only. It needs at least 10GB of VRAM, a 4-core CPU and 16GB of RAM. `system_test.py` checks the Ollama service, installed models, Python packages, the CrewAI integration and model inference. The roadmap includes edge computing for embedded systems, streaming responses and a plugin architecture for new agent specializations. I ran it with DeepSeek, Qwen and Gemma models, and the answers were spot on.

How does the Analyst tell a stock-price question from a math problem? The routing step is where I would start reading. [See the code on GitHub](https://github.com/SomeshRao007/Multi-Model-AI-System.git) or ask Jarvis how it works.
