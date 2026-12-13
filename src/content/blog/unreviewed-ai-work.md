---
title: 'The Same Pattern at Work: Shipping AI Output Nobody Has Checked'
description: 'Generating work has become nearly free. Reviewing it has not. Why teams are quietly skipping the step that matters most, and the habits that fix it.'
date: 2026-12-09
tags: ['ai', 'code-review', 'engineering-culture', 'agents']
category: 'technical'
---

After watching a claimed Riemann Hypothesis proof circulate without much appetite for expert scrutiny, I started noticing the same pattern much closer to home: at work.

The shape is always the same. Someone uses an agent to produce something big: a 40-file pull request, a design doc, an analysis of a security incident, a migration script. It looks polished. It's confident. And the author is a little reluctant to have anyone go through it carefully.

## Why It Happens

I don't think it's laziness. I think it's a mismatch in speed.

- **Generation got 10x faster. Review did not.** A reviewer still reads at the same speed they always did. When output volume explodes, review becomes the bottleneck, and bottlenecks get skipped.
- **The author doesn't fully own the work.** When you didn't write it, you can't defend every line, so you'd rather nobody asks.
- **Polish hides problems.** AI output is fluent. Fluent text and clean-looking code feel correct, and that feeling replaces actually checking.

The result is a quiet shift from "I wrote this and I'm sure it works" to "the model wrote this and it looks fine."

## Why It's Dangerous

In my world, security remediation, "looks fine" is not a standard. A remediation script that's 95% right can still lock someone out of a production tenant. A summary that confidently misstates one finding can send a team in the wrong direction for a week.

AI doesn't make mistakes more often than people. It makes them **more confidently, at higher volume, and in places nobody is looking**.

## Habits That Fix It

These are the rules I try to follow on my team and in my own work:

1. **You own what you ship, whoever wrote it.** If your name is on the PR, you should be able to explain every change. If you can't, it isn't ready.
2. **Keep changes reviewable.** Ten small PRs beat one giant agent-generated one. Reviewers can actually think about a 200-line change.
3. **Say what you're unsure about.** A PR description that says "I'm not confident about the retry logic" gets a better review than one that pretends to be certain.
4. **Automate the checks you can.** Tests, evals, sandboxes, and policy checks should verify AI output before a human ever looks at it. Humans should spend review time on judgement, not on things a machine can verify.
5. **Use AI to review AI, then use a human.** A second model is a great first pass. It is not the final pass.

## Verification Is the Job Now

When generating work is almost free, the valuable skill is knowing whether the work is right. The engineers I trust most aren't the ones who generate the most output. They're the ones who are happy, even eager, to have their output torn apart before it reaches users.

Whether it's a proof or a pull request, the reluctance to be reviewed is a signal. Usually it means the review is needed most.
