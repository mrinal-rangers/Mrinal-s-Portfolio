---
title: 'My Bets on What Comes Next in Tech'
description: 'A handful of technology predictions for the next few years, written down so I can be held to them.'
date: 2026-12-08
tags: ['predictions', 'ai', 'future']
category: 'non-technical'
---

Predictions are cheap unless you write them down and come back to check them. So here are mine. I'll revisit this page every year and mark what I got wrong.

## 1. "Writing Code" Becomes the Small Part of Software Engineering

Agents already write a meaningful share of the code I ship. The trend only goes one way. What doesn't get automated as fast is the work around the code: deciding what to build, defining what "correct" means, designing evals, reviewing, owning incidents. Engineers who treat agents as teammates they need to specify, test, and supervise will compound. Engineers who treat them as autocomplete will be surprised.

**How I'll know I was wrong:** if in three years most teams still measure engineers mainly by lines of code or tickets closed by hand.

## 2. Evals Become as Normal as Unit Tests

Today, many AI features ship on vibes and a few screenshots. That won't survive contact with production, regulation, or customers. I expect every serious AI codebase to have an eval suite that runs in CI, with regressions blocking merges, the same way failing tests do now.

## 3. Small Local Models Handle Most Everyday Tasks

The gap between frontier models and models that run on a laptop keeps shrinking for routine work: summarizing, classifying, extracting, small refactors. Frontier models will stay ahead on hard reasoning, but the default for cheap, private, high-volume tasks moves to local or edge models. Routing between them becomes a standard engineering problem.

## 4. Agents Get Identities, Permissions, and Audit Logs

Right now, many agents run with a human's credentials and broad access. That's a security incident waiting to happen. Agents will get their own identities, least-privilege scopes, and full audit trails, managed centrally like any other workload. Security for agents becomes its own discipline.

## 5. The Interface Moves to Where People Already Are

Fewer new apps, more capability inside the tools people already open every day: chat, email, the IDE, the ticketing system. The winning agents won't ask users to go somewhere new.

## 6. Distribution and Trust Beat Raw Capability

When everyone has access to roughly the same models, the advantage shifts to who has the users, the data, the workflow, and the trust. Being technically better is necessary but rarely sufficient.

---

None of these are certain. That's the point of writing them down. If I'm wrong, I want to know early and update.
