---
title: 'Retrieval Is the Product: RAG Strategies That Actually Move Quality'
description: 'Chunking, hybrid search, reranking, query rewriting, contextual retrieval, GraphRAG, and agentic retrieval, and when each one is worth it.'
date: 2026-12-10
tags: ['rag', 'retrieval', 'agents']
category: 'technical'
---

Most RAG systems start the same way: split documents into chunks, embed them, pull the top five by cosine similarity, and paste them into a prompt. That gets you a demo. It rarely gets you a product.

I've shipped a RAG assistant that serves a few hundred people a day with access-controlled organizational knowledge and troubleshooting guides. Almost every quality jump came from changing *retrieval*, not the model. Here's the toolkit, in roughly the order I'd reach for it.

## 1. Fix the Chunks Before Anything Else

Bad chunks poison everything downstream. Fixed-size, 512-token chunks cut tables in half, separate a heading from its content, and strand answers away from their context.

- **Structure-aware chunking.** Split on headings, list boundaries, and table rows, not raw token counts. Markdown and HTML already tell you where ideas start and stop.
- **Keep the breadcrumb.** Prefix each chunk with its document title and heading path (`Runbook > Network > DNS failures`). It costs a few tokens and fixes a large class of "right text, wrong context" misses.
- **Parent–child retrieval.** Embed small chunks for precise matching, but return the larger parent section to the model. You get precision in search and coherence in generation.

## 2. Use Hybrid Search, Always

Vector search is great at meaning and terrible at exact tokens: error codes, SKU names, policy IDs, people's names. Keyword search (BM25) is the opposite. In my experience, combining them (usually with reciprocal rank fusion) is the single cheapest, most reliable win in RAG.

If your users ever paste an error message, you need keyword retrieval.

## 3. Add a Reranker

First-stage retrieval should optimize for *recall*: get the right chunk somewhere in the top 50. A cross-encoder reranker (or a managed semantic ranker) then reorders those 50 by actual relevance to the query, and you keep the top 5–8.

Rerankers are slower than vector lookups, but they only run over a short list. The quality-per-millisecond trade is almost always worth it.

## 4. Rewrite the Query

Users ask questions the way they think, not the way documents are written. A few techniques:

- **Query rewriting.** Have a small model turn a conversational follow-up ("what about for prod?") into a standalone query, using chat history.
- **Multi-query.** Generate 3–4 phrasings and union the results. This helps when vocabulary differs between users and docs.
- **HyDE.** Generate a *hypothetical* answer and embed that instead of the question. Answers look more like documents than questions do.
- **Decomposition.** Split "compare X and Y" into two retrievals rather than hoping one query covers both.

## 5. Contextual Retrieval

Before embedding each chunk, ask a model to write one or two sentences situating it in the whole document: "This section describes the rollback step for the March DNS migration." Prepend that to the chunk for both the embedding and the keyword index.

It costs one model call per chunk at index time, not query time. For corpora where chunks are ambiguous out of context (policies, runbooks, contracts), it's one of the most effective upgrades available.

## 6. Metadata Filters and Security Trimming

The best retrieval is the retrieval you don't have to do. Filter by product, region, document type, or freshness *before* ranking. And if your content has permissions, trim by the user's access at query time. Never rely on the model to "not mention" something it was shown.

For an internal assistant this is non-negotiable. Access control belongs in the retrieval layer, not the prompt.

## 7. GraphRAG for "Connect the Dots" Questions

Vector search answers "what does this document say?" It struggles with "which teams have been affected by this class of issue across all incidents?" Graph-based approaches extract entities and relationships at index time and summarize communities of related content. They're expensive to build and maintain, so reach for them when your questions are genuinely global or multi-hop.

## 8. Agentic Retrieval

Instead of one retrieval per question, give an agent search as a *tool*. It can search, read, notice a gap, refine the query, and search again, and it can choose between sources (docs index, ticket system, wiki). This is where RAG is heading, but it adds latency and cost. I use it when the question is open-ended, and a fixed pipeline when the question is predictable.

## 9. Know When to Say "I Don't Know"

Ground the answer in retrieved context, cite the sources, and give the model explicit permission to say the context doesn't contain the answer. In my assistant, the fallback is a support ticket with the conversation attached. A graceful handoff beats a confident hallucination every time.

## How to Choose

| Symptom | Try first |
| --- | --- |
| Misses exact IDs, error codes, names | Hybrid search |
| Right document, wrong passage | Reranker, better chunking |
| Follow-up questions fail | Query rewriting with history |
| Chunks are ambiguous out of context | Contextual retrieval, breadcrumbs |
| Users see content they shouldn't | Security trimming at retrieval |
| Multi-hop or "across everything" questions | GraphRAG or agentic retrieval |

## Measure, Then Change One Thing

None of this matters without evals. Build a set of 50–200 real questions with expected sources. Track **retrieval** metrics (did the right chunk show up in the top *k*?) separately from **answer** metrics (groundedness, relevance, completeness). If retrieval recall is low, no prompt will save you. If retrieval is good and answers are bad, the problem is generation.

Change one thing, rerun the set, and keep what moves the numbers. I wrote more about that loop in [building evals with Microsoft Foundry](/blog/evals-with-microsoft-foundry).
