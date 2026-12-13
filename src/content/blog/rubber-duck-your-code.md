---
title: 'Rubber-Duck Your Code Before Anyone Else Has To'
description: 'Explaining your code out loud, to a duck, a teammate, or a model, is still the cheapest bug finder ever invented. Why it works and how I do it in the age of agents.'
date: 2026-12-11
tags: ['engineering', 'code-review', 'debugging']
category: 'technical'
---

Rubber-duck debugging is the oldest trick in software. You put a rubber duck on your desk and explain your code to it, line by line. Somewhere in the middle of the explanation you say "and then this returns the user, because... oh." The duck did nothing. You found the bug.

It sounds like a joke. It is one of the most reliable engineering habits I know.

## Why It Works

When you write code, your brain fills gaps automatically. You *know* what the function is supposed to do, so you read what you meant, not what you wrote.

Explaining forces a different mode. You have to:

- **Make every assumption explicit.** "This list is never empty" sounds wrong the moment you say it out loud.
- **Walk the real path, not the happy path.** Narrating step by step makes you notice the branch you skipped.
- **Translate intent into words.** If you can't explain why a line exists, it probably shouldn't.

The duck is not the reviewer. The act of explaining is.

## Rubber-Ducking in the Age of Agents

Today a lot of the code in my pull requests was first drafted by an agent. That makes rubber-ducking **more** important, not less. When I didn't type the code, my intuition about it is weaker. I haven't earned the mental model yet.

So I've added a few steps to my routine:

1. **Explain the diff to yourself before you open the PR.** If there's a part you can't narrate, you don't understand it well enough to own it.
2. **Make the model explain it back.** Ask a second model, or a fresh session, to describe what the change does and what could break. Compare that to what you *think* it does. The gaps are where bugs live.
3. **Ask for the strongest objection.** "What is the most likely way this fails in production?" is a better prompt than "Is this good?"
4. **Then explain it to a human.** A short note in the PR description saying what changed, why, and what you were unsure about saves reviewers more time than any tool.

## The Cheapest Review You Will Ever Get

A bug found while explaining costs seconds. The same bug found in code review costs a round-trip. Found in production, it costs an incident, a postmortem, and some trust.

Rubber-ducking moves bug-finding as early as it can possibly go: before anyone else has spent a minute on your work. It also makes every later review better, because you arrive knowing exactly where the weak spots are.

Explain your work before you ship it. To a duck, a model, or a teammate. The audience matters much less than the explaining.
