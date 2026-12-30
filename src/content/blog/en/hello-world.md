---
title: "Hello, world!"
description: "First post on the new bincat.me — a classic start plus a quick tour of the Astro architecture, Cloudflare deploys and GitHub setup."
pubDate: 2026-12-29
tags: ["meta", "astro", "cloudflare"]
---

Every new project deserves a proper first output.

```sh
./bin/cat --greet
# Hello, world!
```

For years, `bincat.me` was a single static HTML page with a couple of links and an ASCII cat hiding in the source code. That little cat is still here—now with a proper home for writing and sharing what I build.

Going forward, I’ll use this space to write about:

- **Software engineering** across web and mobile apps.
- **Open-source tools** I build and maintain, like [Salem](/projects#salem) and [Capere](/projects#capere).
- **Homelabs and self-hosting**—running your own services on modest hardware without handing everything over to a cloud account.
- **AI and LLMs**—ethical, realistic and responsible ways to use them, even for non-technical people.

No CMS, no tracking scripts and no newsletter modal ambushing you halfway down the page. Just plain Markdown files in a [public Git repository](https://github.com/adrhem/bincat), compiled into static HTML.

## How this site is built

Since the whole repository is public, here is the short version of what powers it and why.

### Why Astro

I wanted a blog managed straight from Git without dragging a client-side framework along just to render text. **Astro** compiles everything to static HTML and CSS in `dist/` with zero framework JavaScript shipped to the browser—the only script on the page is a few inline lines for the automatic light/dark theme toggle.

A few pieces that keep maintenance low:

- **Typed Content Collections:** posts live as Markdown files under `src/content/blog/en/` and `src/content/blog/es/` validated against a schema at build time.
- **Tailwind CSS v4 + Typography:** minimal custom CSS, with `@tailwindcss/typography` styling Markdown content and Shiki handling dual-theme syntax highlighting.
- **Self-hosted font & zero external tracking:** Open Sans is bundled via `@fontsource-variable/open-sans`, alongside generated RSS feeds (`/rss.xml`, `/es/rss.xml`) and a bilingual sitemap.

### Deployment & PR previews

The site runs on **Cloudflare Workers Static Assets**—just `dist/` configured in `wrangler.jsonc`, with no Worker script to maintain and `$0` monthly cost on the free tier.

- **Pull requests (`.github/workflows/preview.yml`):** every PR opened from this repo builds `dist/`, uploads a temporary Worker version with `wrangler versions upload --preview-alias "pr-<number>"` and posts a live preview URL on `workers.dev` without touching `bincat.me`. Fork PRs skip the upload step so secrets are never exposed.
- **Production (`.github/workflows/deploy.yml`):** merging a PR into `main` runs the checks and deploys automatically to `bincat.me`.

### Repository protections

Before making the repository public, I audited and re-signed the Git history with my SSH key and set up a branch ruleset (`Protect main`) on GitHub:

- **No direct pushes to `main`:** everything goes through a pull request with **squash and merge** only, branch deletion and force-pushes are blocked and branches are cleaned up automatically on merge.
- **Required `check` workflow (`.github/workflows/ci.yml`):** runs `astro sync && tsc --noEmit`, `astro build` and a post-build `node --test` suite that checks generated routes, language attributes, manifest icons and broken internal links. It requires no secrets, so it works on external fork PRs too.
- **Pinned GitHub Actions:** every third-party action is pinned to a full commit SHA with minimal `permissions`.
