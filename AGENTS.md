# filierai-docs

The public site of FilierAI, a Claude Code plugin that designs and maintains the engineering harness of a software
project. The plugin's source is in `MrBogomips/filierai`; this repository holds only the site.

This file holds the rules for every agent working in this repository. `CLAUDE.md` is a symbolic link to it: edit
`AGENTS.md`, never the link.

## State of the repository

The site's sources are here, moved from `site/` of `MrBogomips/filierai`, and the site is published from this
repository at `https://mrbogomips.github.io/filierai-docs/`. What is left of the move is in
`docs/design/migration-plan.md`.

## Layout

| Path | What it holds |
|---|---|
| `src/content/docs/` | The pages, in English; `it/` under it holds the Italian twins |
| `src/data/release.json` | The pin of the plugin release the site documents: repository, version, tag |
| `src/lib/`, `src/components/` | The build helpers and the `Version` component, which reads the pin |
| `scripts/` | Repository checks, in Node with no dependencies, each with a `node --test` suite |
| `astro.config.mjs` | The site's configuration: the header's links and the sidebar |
| `.github/workflows/` | CI on pull requests (`ci.yml`), publication (`pages.yml`), the watch on plugin releases (`release-watch.yml`) |
| `docs/design/` | The site's design |

## Commands

Requirements: Node 24 and pnpm 11. The platform's packages are private on GitHub Packages: a maintainer reads
them with a classic token that has only `read:packages`, in the user-level `~/.npmrc`, never in the repository.

```sh
pnpm install
pnpm test                   # tests of the build helpers and of the repository checks
pnpm check:release          # the pinned release exists in the plugin's repository (needs the network)
pnpm build                  # astro build and the platform's build checks
pnpm preview                # http://localhost:4321/filierai-docs/
pnpm check:browser          # needs: pnpm exec playwright install chromium
pnpm check:previews
```

## Public repository

- The repository is public. Everything in it is written in English, except the Italian pages of the site.
- Read every change before pushing it. Published text never carries internal identifiers (requirement, decision or
  ticket IDs), local paths, client names or working notes.
- No AI attribution of any kind in commits, pull requests, issues, comments, code or documents: no co-author lines,
  no "generated with" notes, no trailers, no session links.

## Sources of the content

- The site describes what the plugin does at the release it documents. The source of every fact is the plugin's
  repository at that release: its skills, agents, hooks, command-line tool and design documents. Never describe a
  feature from memory or from a plan.
- The suite's principles, taxonomy and reference scenarios belong to `MrBogomips/filierai-hub`. Link to them or
  summarize them; never fork their text into a page that could drift.
- A feature that is not in the documented release is not on the site, the home page included.
- In this repository "harness" means the engineering harness the plugin builds. The tooling that builds the site is
  always "the site platform".

## Site rules

- The site takes its look, URL, languages and checks from the site platform's packages: no colours, fonts or themes
  of its own. Components for the home page are built in the platform, never here. The one exception is the site's
  diagrams, below.
- English is the default language, at the root; Italian is under `it/`. Every page has an Italian twin with the same
  file name, except `404.md`: do not add `it/404.md`.
- The structure, the page list and the rules for each kind of page are in `docs/design/site-structure.md`. A new
  page enters that list before it is written, and enters the sidebar in `astro.config.mjs` when it is written.

## Writing a page

A page is an MDX or Markdown file under `src/content/docs/` with a `title` and a `description` of 70 to 160
characters. The title, with the " · FilierAI" suffix the site adds, is 30 to 60 characters: at most 49 for the
title itself. The home page's title is built from the site's value proposition instead, so the limit does not
apply to `index.mdx`.

- **Version.** A page that describes the plugin says which version it documents, with the `Version` component,
  which reads `src/data/release.json`. Never write the version by hand.
- **The documented release.** The pin moves only in a pull request that also brings the pages up to the new
  release; `release-watch.yml` opens it. Never edit the pin to make a page true.
- **Headings** carry a fixed anchor before their text: `## <a id="status" />Status`. The Italian page keeps the same
  anchors, so links to a heading work in both languages.
- **Links** between pages are absolute paths with the base and a final slash: `/filierai-docs/<page>/`, and
  `/filierai-docs/it/<page>/` in Italian.
- **Callouts**: `:::note`, `:::tip`, `:::caution`. Code fences always name a language (`text` for plain output).
- **Diagrams** are inline SVG components of the site, one per diagram, in `src/components/diagrams/`, by the
  maintainer's decision of 2026-12-10. They use only the theme's diagram tokens (`--diagram-*`), its inks and its
  typefaces, so they follow the theme and the reading mode. Each keeps its English and Italian labels in one source
  and picks them from the page's language, has a title and a description, and scales with its viewBox. A page puts
  the component where the diagram goes; the component adds the numbered figure and its caption.
- **Dates.** A page's date comes from git: a new page builds only once it is committed.

## Working documents

| Location | Role | Git |
|---|---|---|
| `docs/design/` | The site's design: structure, content outline, page map, migration plan, and the mock-ups of the home page under `mocks/`. Authoritative for the site's structure. Each document states whether it is a draft or approved | committed |
| `docs/` | Documentation for the repository's readers (created when first needed) | committed |
| `src/content/docs/` | The published pages. Authoritative for the content | committed |

Session plans, scratch files and other working material of a single session stay out of this repository.

## Git / PR Working Policy

- Worktree usage: enabled
- Worktree location: integrated (`.claude/worktrees/<name>/`, excluded in `.git/info/exclude`)
- Base branch: main
- Recorded on: 2026-12-10
- Branches are `feature/<slug>` or `fix/<slug>`; every change reaches `main` through a pull request.
- Conventional commits: `<type>(<scope>): <description>`, with `feat`, `fix`, `refactor`, `docs`, `test`, `chore`,
  `perf` or `ci`.
