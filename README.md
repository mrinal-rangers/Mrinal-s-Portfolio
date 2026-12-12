# mrinaldeb.pages.dev

Personal site and blog of Mrinal Deb, built with [Astro](https://astro.build) and deployed on Cloudflare Pages.

## Structure

- `src/content/blog/`: technical posts (agents, RAG, evals, local models)
- `src/pages/`: home (about, experience, projects, writing), blog with Technical / Non-technical tabs, RSS
- `src/consts.ts`: name, links, and navigation

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

Requires Node 22.12 or later.

## Write a post

Add a Markdown or MDX file to `src/content/blog/` and set `category: technical` or `category: non-technical` in the frontmatter:

```md
---
title: 'Post title'
description: 'One-line summary'
date: 2026-12-12
tags: ['agents']
draft: false
---
```

Posts with `draft: true` show in dev but not in production builds.

## Deploy

```sh
npm run build
npx wrangler pages deploy dist --project-name mrinaldeb
```

To deploy automatically on every push, connect this repo in the Cloudflare dashboard under **Workers & Pages → mrinaldeb → Settings → Builds** (build command `npm run build`, output directory `dist`).
