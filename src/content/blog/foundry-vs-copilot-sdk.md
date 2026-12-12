---
title: 'Foundry Agent Service or GitHub Copilot SDK? Picking the Right Agent Platform'
description: 'Two very different ways to build agents. One is a managed enterprise agent platform; the other embeds a coding-agent runtime in your app. How to pick.'
date: 2026-11-19
tags: ['agents', 'microsoft-foundry', 'github-copilot']
category: 'technical'
---

People keep asking me which one to use for their next agent: Microsoft Foundry's Agent Service or the GitHub Copilot SDK. They're not really competitors. They solve different problems, and the right choice usually falls out of one question: *who is the user, and where does the agent live?*

> Both platforms move fast. This reflects how I think about them at the time of writing. Check the current docs for features and pricing.

## Foundry Agent Service in One Paragraph

Foundry Agent Service is a **managed runtime for enterprise agents** in Azure. You define an agent (model, instructions, tools), and the service handles conversation state, tool execution, identity, and observability. It plugs into the rest of Foundry: a broad model catalog, built-in tools like file search, code interpreter, Azure AI Search, and web grounding, OpenAPI and MCP tools, tracing, and the evaluation stack. It's built for agents that serve *your users* or run *your business processes*.

## The GitHub Copilot SDK in One Paragraph

The Copilot SDK gives you programmatic access to the **same agent runtime that powers GitHub Copilot's coding agent**. Instead of building a planning-and-tool-use loop yourself, you embed one that already knows how to read files, run commands, edit code, call MCP servers, and iterate. Its center of gravity is **developer workflows**: agents that operate on repositories, terminals, and engineering systems.

## Side by Side

| | Foundry Agent Service | GitHub Copilot SDK |
| --- | --- | --- |
| Best at | Business and customer-facing agents | Developer and code-centric agents |
| Where it runs | Managed in your Azure subscription | Inside your app or process |
| Identity | Microsoft Entra ID, managed identity, RBAC | GitHub identity and Copilot entitlement |
| Data and tools | Azure AI Search, enterprise data, OpenAPI, MCP | Filesystem, shell, git, MCP servers |
| Models | Broad catalog: OpenAI and many others | Models available through Copilot |
| Multi-agent | Connected agents and workflows | Subagents within the runtime |
| Evals and monitoring | Built in: tracing, evaluators, dashboards | Bring your own |
| Governance | Azure Policy, network isolation, content safety | GitHub org policies |

## When I'd Pick Foundry

- The agent serves **non-developers**: employees, customers, support teams.
- It needs **enterprise data** with access control, like a RAG assistant over internal knowledge.
- You need **network isolation, regional deployment, or compliance** controls.
- You want **evaluations and monitoring** in the same place the agent runs. This is where Foundry shines. Our eval service for multi-agent apps is built on it.

## When I'd Pick the Copilot SDK

- The agent **works on code**: triaging issues, fixing builds, generating migrations, reviewing changes.
- You want a **proven agent loop** without building planning, file editing, and command execution yourself.
- The agent runs **next to developers**: in a CLI, a desktop app, a CI job, or an internal dev tool.
- Your users **already have Copilot**, so identity and model access are solved.

## Using Both

They compose well. A pattern I like: a Foundry-hosted agent handles a security finding end to end (it understands the finding, pulls tenant context, and decides on a remediation), then hands the *code change* to a Copilot-powered coding agent that edits infrastructure-as-code in the right repo and opens a pull request for review.

Business reasoning lives where enterprise data and governance live. Code changes live where developers already work.

## The Question to Ask

Don't ask "which framework is better?" Ask:

1. **Who is the user?** Developers, or everyone else?
2. **What does the agent touch?** Repositories and terminals, or enterprise data and business systems?
3. **Who must be able to audit it?** Engineering leads, or security and compliance?

Answer those three, and the choice is usually obvious.
