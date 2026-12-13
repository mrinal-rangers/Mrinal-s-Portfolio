---
title: 'Everyone Says Code Doesn''t Matter. So Why Is Everyone Rewriting in Rust?'
description: 'The popular line is that AI writes the code, so languages and implementation details no longer matter. Meanwhile the biggest tech companies are quietly rewriting their foundations for efficiency. The engineers who understand why are rare, and getting rarer.'
date: 2026-12-13
tags: ['engineering', 'rust', 'performance', 'ai']
category: 'technical'
---

There is a popular line going around right now: *don't look at the code.* Let the agent write it. Programming languages don't matter anymore. English is the new programming language. Your job is to describe what you want and review the result.

I use agents every day, and I think a lot of that is directionally right. But watch what the biggest engineering organizations are actually *doing*, not what people are posting, and you see something that looks like the opposite.

They are rewriting their foundations. In Rust, and in other languages chosen deliberately for performance and safety. Carefully, expensively, and on purpose.

## What Companies Are Actually Doing

The pattern is hard to miss once you look for it:

- **Cloudflare** replaced its NGINX-based proxy with Pingora, written in Rust, and reported that it uses dramatically less CPU and memory for the same traffic.
- **Discord** moved a latency-critical service from Go to Rust because garbage-collection pauses kept showing up as spikes their users could feel.
- **Android** has been writing new low-level code in Rust, and Google has publicly tied that shift to a steep drop in memory-safety vulnerabilities.
- **Microsoft** has been bringing Rust into Windows and Azure, and has talked openly about moving away from C and C++ for new systems work.
- **The TypeScript team** ported the compiler to Go and got roughly an order-of-magnitude speedup. Not Rust, but the same lesson: the language and runtime you pick change what is possible.

None of these teams believe the code doesn't matter. They are betting a lot of money that it matters enormously.

## Why Now: Compute Is Not Free Anymore

For about fifteen years, the industry got a quiet subsidy. Hardware got cheaper and faster every year, cloud capacity felt infinite, and the rational move was to optimize for developer speed. Throw another instance at it. Add more RAM. Nobody gets promoted for shaving 30% off memory usage.

That subsidy is ending.

AI has turned compute into the scarcest resource in tech. GPUs are allocated, not bought. Memory makers have shifted capacity toward high-bandwidth memory for AI accelerators, and ordinary DRAM has become more expensive and harder to get. Data centers are limited by power and cooling, not just budget. Every CPU cycle and every gigabyte your service wastes is a cycle and a gigabyte that could have gone to something that earns money.

When resources are scarce, efficiency stops being a nice-to-have and becomes a competitive advantage again. A service that does the same work with half the memory means half the machines, half the power, and capacity left over for the work that matters.

## "The Agent Writes the Code" Makes This *More* Important

The obvious counterargument: fine, but an agent can write Rust too. Why does the human need to understand any of it?

Because an agent will happily write *whatever you ask for*. If you don't know that a hot path allocates on every request, you won't ask it to stop. If you don't understand why a garbage collector pauses, you won't recognize the latency spike in your graphs. If you can't read the code, you can't tell an efficient design from one that merely passes the tests.

AI makes producing code cheap. It does not make *judging* code cheap. And efficiency is almost entirely a judgement problem: knowing where the cost is, what the trade-offs are, and which ten lines out of ten thousand actually matter.

"Don't look at the code" works for a weekend prototype. It does not work for the proxy that handles a meaningful share of the internet, or for the inference server whose memory footprint decides how many GPUs you need.

## The Rare Engineer

Here is the part I find most interesting. While the loudest message is "you don't need to understand the details anymore," the people who *do* understand the details are becoming more valuable, not less.

The engineer who can:

- explain where the memory in a process actually goes,
- read a flame graph and know what to fix,
- reason about ownership, lifetimes, and allocation without a compiler error to prompt them,
- choose a language and runtime for the constraints of the problem instead of habit,
- and still use agents to move ten times faster

is rare. Most people are learning to prompt. Very few are learning what to prompt *for*.

When everyone stops looking at the code, the people who still can become the ones everyone else depends on.

## What I'm Doing About It

I'm not giving up agents. I use them for almost everything. But I'm deliberately keeping my hands on the fundamentals:

1. **Read what the agent writes**, especially in hot paths. Fast feedback is useless if nobody checks it.
2. **Measure before and after.** Memory, CPU, latency. If I can't measure an improvement, I didn't make one.
3. **Learn the systems language.** Rust is hard precisely because it makes you think about the things that matter for efficiency. That's the point.
4. **Treat compute as money.** Because it is. Every wasteful design is a bill someone pays later.

The tools changed. The physics didn't. Code still runs on real machines with finite memory and finite cycles, and right now those are scarcer than they've been in a long time.

The code still matters. It might matter more than ever.
