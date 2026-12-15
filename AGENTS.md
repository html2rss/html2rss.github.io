# Repository Guidelines

## Scope and Ownership

This repository (`html2rss.github.io/`) is the public docs and feed-directory site built with Astro/Starlight.
Classify most work here as `docs`.

What this repo owns:

- docs content and navigation under `src/content/docs/`
- docs-specific components and styling under `src/components/`
- feed-directory presentation and client behavior (`src/components/feed-directory/`)

What this repo does not own:

- runtime extractor behavior and CLI semantics (`html2rss/`)
- feed YAML and catalog entries (`html2rss-configs/` → `lib/html2rss/configs/`, `Html2rss::Configs::Catalog`)
- catalog HTTP API (`html2rss-web/` → `GET /api/v1/configs`)

When docs describe behavior from other repos, treat those repos as source-of-truth and update docs to match them.

## Cross-Repo Contracts

Before substantial edits, state cross-repo context in your notes:

- Source-of-truth repo
- Downstream consumer repo(s)
- Whether this change needs coordinated follow-up outside `html2rss.github.io/`

Common contracts:

- Feed Directory browse data comes from `{instance}/api/v1/configs` on a running `html2rss-web` instance (see OpenAPI in `html2rss-web`).
- Served catalog rows are `html2rss-web`'s `Catalog::Entry#to_h`: `id`, `path`, `source`, `directory`, `channel`, `parameters`, plus required `last_result`. `source` is `embedded` for packaged configs. Wire parsing stays in `adapters/catalog-api.ts`.
- Instance URL persistence: default public instance, `#!url=` hash deep link from the web app, browser localStorage, and filter state in URL query params (`q`, `topic`, `lang`, `sort`, `page`).
- Deep link from `html2rss-web`: `https://html2rss.github.io/feed-directory/#!url={encodedInstanceUrl}` must keep working.
- Catalog metadata in YAML (`directory.*`) is authored in `html2rss-configs` only; `html2rss-web` serves it through the `html2rss-configs` gem.
- Ruby gem docs should match `html2rss` behavior and CLI output.
- Web application docs should match `html2rss-web` behavior and published OpenAPI.

If a cross-repo behavior changed but upstream is not updated yet, document the gap clearly instead of inventing new behavior.

## Feed Directory (agent maintenance)

- The browse UI is a **thin client**: fetch catalog JSON from the active instance, render rows client-side, build RSS links from each entry's `path`.
- Do not reintroduce `bin/data-update`, `src/data/configs.json`, or a `html2rss-configs` gem dependency in this repo.
- Wire shape v2 is defined in `html2rss-web` request specs and OpenAPI (`catalog_version: 2`, required `last_result`, `meta.starters`). The browse client supports **`[2]` only** and fails closed on v1.
- When the instance is unreachable or returns `404` with `catalog_disabled`, show an error state — no static fallback list.
- **Wire parsing only in** `src/components/feed-directory/adapters/catalog-api.ts`. Domain modules must not parse API envelopes or wire rows.
- See `CONTEXT.md` for glossary (`FeedDirectoryEntry`, catalog seam, instance persistence contract).

### Module layout (`src/components/feed-directory/`)

| Layer    | Path        | Role                                                                                       |
| -------- | ----------- | ------------------------------------------------------------------------------------------ |
| adapters | `adapters/` | Catalog API fetch/parse, browser storage, URL filters, OPML download                       |
| domain   | `domain/`   | Pure behavior — filters, language, feed URLs, OPML build; no `window` / `document`         |
| app      | `app/`      | State transitions (`directory-state.ts`), view model, event wiring (`FeedDirectoryApp.ts`) |
| ui       | `ui/`       | HTML rendering from `FeedDirectoryViewModel`                                               |
| lib      | `lib/`      | Shared utilities (escape, debounce)                                                        |

Entry point: `feed-directory/FeedDirectory.astro` mounts `FeedDirectoryApp` directly.

## Generated Artifacts

This repo has no generated catalog data. Do not add a packaged-config snapshot back into the docs build.

## Build, Test, and Dev Commands

Run commands from `html2rss.github.io/`:

- `make setup` installs npm dependencies
- `make dev` runs Astro locally
- `make build` builds production output
- `make lint` checks formatting and voice (`npm run lint:voice`)
- `make lintfix` applies formatting fixes
- `make test` runs Vitest on feed-directory pure modules
- `make check` runs `lint` and `test`

Preferred verification flow for docs/content changes:

1. Run targeted check(s) first (`make lint`, `make test`, or `make build`).
2. Run the broader check set before PR (`make lint`, `make test`, and `make build`).
3. For feed-directory UI changes, spot-check against a running instance with catalog enabled (`GET /api/v1/configs` returns entries).

## Docs Authoring Rules

### Site purpose and information architecture

The site is a funnel plus a manual. The funnel takes a self-hoster to a running `html2rss-web` and a first feed in a reader. The manual is reference for Sam (SPA user), Alex (operator) and Morgan (AI/MCP). Riley (configs maintainer) material lives in `html2rss-configs`; cross-repo contribution lives in the `html2rss/workspace` repo. The site links out to both.

Top-level structure:

- Getting Started: Docker, paste a URL, open the feed.
- Feed Directory.
- Guides, grouped by reader.
- How It Works (two pages).
- Reference by surface: `/reference/web`, `/reference/config`, `/reference/cli`, `/reference/mcp`, `/reference/ruby-api`.
- Troubleshooting.
- Get Involved.
- About.

Rules:

- `html2rss-web` is the primary interface; page-URL auto-source is the primary workflow. Introductory pages hand off to the next step; do not fork the reader into parallel "primary" paths.
- Say **Feed Directory** for the curated feed list; avoid "catalog", "included feeds", or "packaged configs" in user-facing copy.
- Do not invent product terms or infrastructure side quests.
- Guide rule: a guide exists only for a reader task that spans several reference pages, ends in a working result, and whose commands were actually run. Guides link to reference for knobs instead of listing them.
- Truth rule: every claim is true for the current source in the sibling repos. Docs describe current behavior only: no migration notes, deprecated or alias names, "no longer", "legacy". Release notes own migrations and history.
- Exception: `/guides/migrate-from-gilcreator/` is deleted on 2027-06-30, with a redirect to `/guides/deploy/`.

### Voice rules

Binding. `npm run lint:voice` (`scripts/voice-lint.mjs`) enforces the banned words.

1. Lead with the task or the fact; no intros that restate the title.
2. Second person, present tense, plain verbs. No seamless/powerful/robust/effortless/leverage, no "Whether you're...", no "In this guide we will".
3. No benefit/feature bullet lists outside the landing page.
4. Name only things that exist in the current release; no "coming soon", no legacy or deprecated names, no apologies.
5. One way to do a task; alternatives only when the reader's situation forces them.
6. Every command block is copy-paste runnable; every config key, env var, CLI flag and MCP tool links to its reference page.
7. No "optional reading", "escape hatch", "advanced", "simply", "just".

Write like a terse senior engineer explaining to a colleague. Short paragraphs. Tables only for true reference data.

### Code Snippets

In docs content (`src/content/docs/**`) and docs-supporting components:

- Do not use triple-backtick fenced code blocks.
- Always render snippets with the `<Code>` component.
- Use this import:
  `import { Code } from '@astrojs/starlight/components';`
- Do not use:
  `import Code from "astro/components/Code.astro";`
- Prefer multiline template literals: `code={\`...\`}`.
- Give every content line the same 2-space base indent (Starlight strips the common indent on render).
- Do not put blank lines inside the template — Prettier MDX strips indentation after blank lines and corrupts nested YAML/Ruby. Separate sections with `#` comment lines instead.
- Do not use `"...\n" +` string concat for snippets unless a concrete Prettier conflict remains after following the no-blank-line rule (should be rare).

### Accuracy Rules

- Docs: a change to a user-facing surface (config keys or defaults, env vars or flags, CLI/MCP verbs, feed output, user-visible error kinds, operator signals such as logs, health, metrics) updates its page on https://html2rss.github.io in a linked docs PR. The README is an entry point: keep only what a reader needs before a first run or first PR; depth lives on the docs site. Rule owner: html2rss/workspace AGENTS.md.
- Prefer concrete, verifiable statements over aspirational wording.
- Keep repo and path references explicit when guidance is cross-repo.
- When referencing commands that belong to another repo, include that repo directory in the command example.

## Commit and PR Expectations

- Keep each commit scoped to one logical docs change.
- Do not mix unrelated changes or unrelated generated diffs.
- In PRs, call out:
  - cross-repo assumptions
  - generated files updated
  - verification commands run
