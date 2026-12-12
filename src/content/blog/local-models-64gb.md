---
title: '64 GB of RAM vs. Codex and Claude Code: What Local Models Can Really Do'
description: 'Which open-weight models fit in 64 GB of RAM, how to run them, and an honest comparison of doing a task by hand, with a local model, and with a frontier coding agent.'
date: 2026-11-26
tags: ['local-models', 'llm', 'developer-tools']
category: 'technical'
---

You don't need a data center to run a useful language model. A laptop or desktop with 64 GB of memory can run open-weight models that would have been state of the art not long ago. Here's what fits, how to run it, and where local models genuinely compete with cloud coding agents like Codex and Claude Code.

> The model landscape changes monthly. Treat the specific models below as examples of size classes, and check what's current before you download.

## What Fits in 64 GB

The rule of thumb: with 4-bit quantization, a model needs roughly **0.5–0.7 GB of memory per billion parameters**, plus headroom for the context window (the KV cache) and your OS. On a 64 GB machine, that gives you a practical ceiling around 70B parameters at 4-bit, with comfortable room at 30B and below.

| Size class | Examples | Approx. memory (4-bit) | Good for |
| --- | --- | --- | --- |
| ~8B | Llama 3.1 8B | 5–6 GB | Fast classification, extraction, autocomplete |
| ~20B | gpt-oss-20b | 13–16 GB | General reasoning, tool use |
| ~27–32B | Gemma 3 27B, Qwen2.5-Coder 32B | 17–22 GB | Coding, solid all-round quality |
| ~30B MoE | Qwen3 30B-A3B | 18–20 GB | Quality of a mid-size model at small-model speed |
| ~70B | Llama 3.3 70B | 40–45 GB | Best quality that fits; slow without a strong GPU or unified memory |

**Mixture-of-experts (MoE)** models deserve special mention. They store many parameters but activate only a few per token, so they run much faster than their size suggests. On CPU-heavy machines they're often the sweet spot.

Where the memory lives matters too. Apple Silicon's unified memory lets the GPU use most of that 64 GB. On a Windows or Linux PC, the model's speed depends on how much fits in GPU VRAM. Whatever spills into system RAM runs on CPU, which works but is much slower.

## How to Run Them

**Ollama** is the easiest start:

```bash
ollama run qwen2.5-coder:32b
ollama run gpt-oss:20b
ollama run llama3.3:70b
```

It exposes an OpenAI-compatible API on `localhost:11434`, so most tools that speak OpenAI can point at it.

**LM Studio** gives you a GUI to browse, download, and chat with models, plus a local server. **llama.cpp** is the engine underneath much of this ecosystem if you want maximum control. On Windows, **Foundry Local** runs models on-device and picks a build optimized for your hardware.

Two settings matter more than people expect:

- **Context length.** A larger context window means a larger KV cache. A model that fits at 8K context may not fit at 64K.
- **Quantization level.** Q4 is the usual sweet spot. Q8 is closer to full quality at roughly twice the memory. Below Q4, quality falls off quickly.

## The Honest Comparison

I compared three ways of doing everyday engineering tasks: doing it **manually**, using a **local model** (chat or a local coding agent), and using a **frontier coding agent** like Codex or Claude Code. These are my qualitative impressions, not a benchmark.

| Task | Manual | Local 30B-class model | Codex / Claude Code |
| --- | --- | --- | --- |
| Write a regex, a SQL query, or a shell one-liner | Slow, error-prone | Great | Great, but overkill |
| Summarize or classify private documents | Slow | Great, and data never leaves the machine | Good, but data leaves the machine |
| Explain an unfamiliar function | Medium | Good | Great |
| Bug fix within a single file | Medium | Decent, needs supervision | Great |
| Multi-file feature across a real repo | Slow but reliable | Struggles with long context and tool use | Strong: plans, edits, runs tests, iterates |
| Large refactor or migration | Very slow | Not reliable | Good with review |

### Where Local Wins

- **Privacy.** Sensitive data, client code, or personal notes never leave your machine.
- **Cost at volume.** Classifying 100,000 records is free after the download.
- **Offline and latency-stable.** No rate limits, no outages, no network.
- **Learning.** Running models yourself teaches you more about how they behave than any API.

### Where Frontier Agents Win

- **Long-horizon, multi-file work.** Agents like Codex and Claude Code can explore a repo, make coordinated edits, run tests, read failures, and try again. Smaller local models lose the thread faster over long tasks.
- **Tool-use reliability.** Frontier models follow tool schemas and recover from errors much more consistently.
- **Your time.** If a cloud agent finishes in 10 minutes what takes a local setup an hour of babysitting, the subscription pays for itself quickly.

## My Setup

I use local models for private data, bulk processing, quick one-liners, and experiments. I use frontier coding agents for real software work across a codebase. I do things manually when the task is small, the stakes are high, and I need to understand every line.

The skill that matters isn't loyalty to one tool. It's knowing which of the three a task needs, and switching without friction.
