---
title: 'One Generalist or a Team of Specialists? Choosing Your Agent Architecture'
description: 'When a single agent loaded with skills beats a multi-agent system, when it does not, and how to tell which one you need.'
date: 2026-12-03
tags: ['agents', 'architecture', 'multi-agent']
category: 'technical'
---

Every agent project eventually hits the same fork. Do you keep one agent and keep teaching it new things? Or do you split the work across an orchestrator and a set of specialist subagents?

I've built both: production multi-agent applications at work, and [PixelForge](/#projects), where a manager agent coordinates specialized coding agents. Here's how I think about the choice.

## Option A: A Single Agent with Skills

A *skill* is a packaged capability: instructions, maybe a few scripts or templates, and a short description. The agent sees only the descriptions up front. When a task matches, it loads the full skill into context. This is progressive disclosure, and it's why a single agent can know about dozens of capabilities without drowning in them.

**Why it works**

- **One context, one source of truth.** The agent sees the whole conversation, every tool result, every decision. Nothing is lost in handoffs.
- **Simple to debug.** One trace, one loop. When something goes wrong you read it top to bottom.
- **Cheap and fast.** No coordination overhead, no repeated context, no agents summarizing for other agents.
- **Easy to extend.** Adding a capability means writing a skill file, not designing a new agent and its contract.

**Where it breaks**

- **Context pressure.** Long tasks accumulate tool output until the useful signal is buried.
- **No real parallelism.** One loop does one thing at a time.
- **Conflicting instructions.** Twenty skills written by five teams will eventually contradict each other.

## Option B: An Orchestrator with Specialist Subagents

An orchestrator plans the work, delegates pieces to specialists (each with its own prompt, tools, and clean context window), and assembles the results.

**Why it works**

- **Context isolation.** A subagent can read 40 files, then return a 10-line summary. The orchestrator's context stays clean.
- **Parallelism.** Independent subtasks run at the same time. In PixelForge, separate coding agents work in separate terminals at once.
- **Least privilege.** The agent that reads production data doesn't need the tool that deploys. Security boundaries map naturally to agent boundaries.
- **Team ownership.** Different teams can own and evaluate different specialists.

**Where it breaks**

- **Lossy handoffs.** Every delegation is a compression step. The subagent doesn't know what the orchestrator knows, and the summary it returns omits things.
- **Cost and latency multiply.** More agents means more model calls and more repeated context.
- **Harder to debug.** Failures hide in the seams: a vague delegation, a misread result, two agents editing the same file.
- **Harder to evaluate.** You need to score each specialist *and* the orchestration. That's why we built per-turn *and* per-session evals for our multi-agent systems.

## A Decision Checklist

Start with a single agent. Move to an orchestrator only when you can point at one of these:

1. **The context window is the bottleneck.** Tasks fail because exploration output crowds out the goal.
2. **Subtasks are truly independent.** They can run in parallel without sharing state mid-flight.
3. **You need hard permission boundaries.** Some tools must never be reachable from some prompts.
4. **Different owners, different release cycles.** Separate teams need to ship and evaluate their pieces independently.

If none of these apply, more agents will mostly give you more failure modes.

## Patterns That Make Orchestration Work

- **Delegate outcomes, not steps.** "Find every caller of `X` and report file:line" beats "search for X."
- **Give subagents complete context.** They start with nothing. Write the brief as if for a new teammate.
- **Return structured results.** Ask for JSON or a fixed template so the orchestrator can verify instead of reinterpret.
- **Keep writes single-threaded.** Let many agents read in parallel, but be careful with parallel writers to the same resource.
- **Bound everything.** Max turns, max tool calls, max spend per subagent.

## The Hybrid I Actually Recommend

In practice the best systems are usually a **single primary agent with skills, plus the ability to spawn short-lived subagents** for exploration or parallel work. The primary agent owns the conversation and the final answer. Subagents are disposable workers with clean context that return compact results.

You get the debuggability of one agent and most of the scaling benefits of many, and you only pay for orchestration when the task actually needs it.
