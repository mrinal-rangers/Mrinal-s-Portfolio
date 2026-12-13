---
title: 'Accuracy Is the Product: Building AI Systems You Can Trust'
description: 'A demo that works 80% of the time is impressive. A product that works 80% of the time is broken. How I think about getting AI systems from plausible to correct.'
date: 2026-12-07
tags: ['ai', 'agents', 'evals', 'reliability']
category: 'technical'
---

If I had to describe my work in one sentence, it would be this: **making AI give accurate results.** Not impressive results. Not fluent results. Accurate ones.

That distinction sounds small. In practice it decides whether people use what you build or quietly stop trusting it.

## Plausible Is the Default; Correct Is Engineering

Modern models are extraordinarily good at producing something that *looks* right. That's the default behaviour, and you get it for free. Getting from plausible to correct is where all the real engineering lives.

The gap shows up everywhere:

- A remediation script that's syntactically perfect but targets the wrong resource scope.
- A RAG answer that cites a real document but misreads it.
- An agent that completes a workflow but skips a step that only fails at the very end.

None of these look like errors. That's what makes them dangerous.

## How I Close the Gap

Over the past year or so, building agents for security remediation, retrieval, and evaluation, a few principles have held up:

**1. Ground everything.** The model should answer from evidence you control: retrieved documents, tool output, real state from the system. If it can't point to where an answer came from, treat it as a guess.

**2. Verify by execution, not by reading.** Generated scripts run in a sandbox before anyone trusts them. Generated queries run against real data. "It ran and produced the expected state" beats "it looks right" every time.

**3. Measure with evals, continuously.** Build a test set of real cases, including the ugly ones, and score every change against it. Score per turn *and* per session, because an agent can make every individual step look fine and still fail the task.

**4. Narrow the job.** A focused agent with a few well-described tools is more accurate than a general one with fifty. Accuracy improves when the space of possible mistakes shrinks.

**5. Make uncertainty visible.** Let the system say "I'm not sure" and hand off to a person. A confident wrong answer costs far more than an honest "I don't know."

**6. Keep a human in the loop where it matters.** For actions that are hard to reverse, the agent proposes and a person approves. Autonomy should be earned through measured accuracy, not assumed.

## Trust Is Earned One Correct Answer at a Time

Users forgive slowness. They forgive a clunky interface. They don't forgive being confidently misled, and once trust is gone, it's very hard to win back.

That's why I treat accuracy as the product, not a feature. Everything else, from latency to features to how good the demo looks, only matters once the answers are right.
