---
title: 'Measure Before You Ship: Evaluating Multi-Agent Systems with Microsoft Foundry'
description: 'A practical guide to evaluating any multi-agent system with Foundry: built-in evaluators, custom code and LLM-judge evaluators, and scoring per turn and per session.'
date: 2026-12-06
tags: ['evals', 'microsoft-foundry', 'agents', 'multi-agent']
category: 'technical'
---

"It looked good when I tried it" is not an evaluation. As agent systems grow from one prompt to a team of agents calling tools, intuition stops scaling. You need numbers you can track release over release.

I designed an evaluation microservice that's now used by more than five multi-agent applications covering 25+ agents. It's built on Microsoft Foundry's evaluation stack plus our own evaluators. Here's the approach, generalized so you can apply it to any multi-agent system.

## What Makes Multi-Agent Evals Hard

A single chatbot has one input and one output. A multi-agent system has:

- an **orchestrator** that interprets intent and delegates,
- **specialists** that call tools and produce partial results,
- **handoffs** between them, and
- a **session** that spans many turns.

A great final answer can hide a wasteful path, and a correct intermediate step can still lead to a bad session. So evaluate at three levels:

1. **Per turn.** Was this response relevant, grounded, and safe?
2. **Per agent and tool call.** Did the right agent get the task? Did it call the right tool with the right arguments?
3. **Per session.** Did the user's goal get accomplished, and how efficiently?

## Step 1: Capture the Right Data

You can't evaluate what you didn't log. For each turn, record the user query, the final response, the retrieved context (if any), the tool definitions available, the tool calls made (name, arguments, result), which agent handled it, and latency and token counts. Group turns by session ID.

Foundry's tracing (OpenTelemetry-based) captures much of this automatically for agents running in Foundry. For agents running elsewhere, emit the same fields yourself. A flat JSONL file per evaluation run is a perfectly good start.

## Step 2: Use the Built-In Evaluators

The `azure-ai-evaluation` Python SDK ships with evaluators that cover most of the common ground:

- **Quality:** relevance, coherence, fluency, groundedness, retrieval quality, and similarity to a reference answer.
- **Agent-specific:** intent resolution (did it understand what the user wanted?), task adherence (did it follow its instructions and stay on task?), and tool call accuracy (did it pick the right tools with correct arguments?).
- **Safety:** harmful content categories, protected material, and indirect prompt-injection (XPIA) detection.

Most quality evaluators use an LLM as a judge, so you give them a model configuration:

```python
from azure.ai.evaluation import (
    AzureOpenAIModelConfiguration,
    RelevanceEvaluator,
    GroundednessEvaluator,
    IntentResolutionEvaluator,
    TaskAdherenceEvaluator,
    ToolCallAccuracyEvaluator,
)

judge = AzureOpenAIModelConfiguration(
    azure_endpoint="https://<your-resource>.openai.azure.com",
    azure_deployment="<judge-deployment>",
    api_version="<api-version>",
)

relevance = RelevanceEvaluator(model_config=judge)
groundedness = GroundednessEvaluator(model_config=judge)
intent = IntentResolutionEvaluator(model_config=judge)
adherence = TaskAdherenceEvaluator(model_config=judge)
tool_accuracy = ToolCallAccuracyEvaluator(model_config=judge)
```

Use a strong model as the judge, and keep it fixed across runs. Changing the judge changes the ruler.

## Step 3: Write Custom Evaluators

Built-in evaluators measure general quality. Your system also has **domain rules** nobody else knows. A custom evaluator is just a callable that returns a dictionary of scores.

**Code-based evaluators** are deterministic, fast, and free. Use them for anything you can check with logic:

```python
class ToolBudgetEvaluator:
    """Flags sessions where agents call more tools than the task should need."""

    def __init__(self, max_calls: int = 8):
        self.max_calls = max_calls

    def __call__(self, *, tool_calls: list, **kwargs) -> dict:
        count = len(tool_calls)
        return {
            "tool_call_count": count,
            "tool_budget_pass": count <= self.max_calls,
        }


class RoutingEvaluator:
    """Checks the orchestrator delegated to the expected specialist."""

    def __call__(self, *, handled_by: str, expected_agent: str, **kwargs) -> dict:
        return {"routing_correct": handled_by == expected_agent}
```

**LLM-judge evaluators** handle the fuzzy rules: "Did the remediation guidance include a rollback step?" or "Did the agent ask for confirmation before a destructive action?" Write a tight rubric, ask for a score *and* a short reason, and spot-check the judge against human labels before you trust it. Foundry supports prompt-based custom evaluators for exactly this.

## Step 4: Run It

`evaluate()` runs every evaluator over a dataset, maps columns to evaluator inputs, and can log results to your Foundry project so runs are comparable in the portal:

```python
from azure.ai.evaluation import evaluate

result = evaluate(
    data="eval_turns.jsonl",
    evaluators={
        "relevance": relevance,
        "groundedness": groundedness,
        "intent": intent,
        "tool_accuracy": tool_accuracy,
        "tool_budget": ToolBudgetEvaluator(max_calls=8),
        "routing": RoutingEvaluator(),
    },
    evaluator_config={
        "relevance": {"column_mapping": {"query": "${data.query}", "response": "${data.response}"}},
        "routing": {"column_mapping": {
            "handled_by": "${data.handled_by}",
            "expected_agent": "${data.expected_agent}",
        }},
    },
    azure_ai_project="<your Foundry project>",
    output_path="./eval_results.json",
)
```

## Step 5: Roll Turns Up Into Sessions

Per-turn scores don't tell you whether the user got what they came for. For each session, compute:

- **Goal completion.** An LLM judge reads the whole transcript and decides whether the user's goal was met.
- **Turns to resolution.** Fewer is usually better.
- **Worst-turn quality.** One bad answer can ruin a good session, so the minimum often matters more than the average.
- **Handoff health.** How often a specialist's result was ignored, retried, or contradicted.

This per-turn plus per-session split is the core of the service we built. It's what lets one team improve a specialist without accidentally breaking the end-to-end experience.

## Step 6: Make It Continuous

- **Offline, before release:** run a fixed golden dataset (start with 50–200 real, anonymized conversations) on every significant change. Block releases on regressions.
- **Online, in production:** sample live traffic and run the cheaper evaluators continuously, with alerts when scores drift.
- **Close the loop:** every production failure becomes a new test case.

## Lessons Learned

- **Separate retrieval from generation.** If you're doing RAG, score retrieval on its own first. See my post on [RAG strategies](/blog/rag-strategies).
- **Calibrate your judges.** An unvalidated LLM judge is just a confident opinion.
- **Version everything:** dataset, prompts, judge model, and agent configuration. A score without its context is meaningless.
- **Few metrics, well understood.** Five metrics the team trusts beat thirty nobody reads.

Evals are not a phase at the end of a project. They're the steering wheel.
