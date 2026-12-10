# filierai-docs

The public site of FilierAI, a Claude Code plugin that designs and maintains the engineering harness of a software
project. The plugin's source is in `MrBogomips/filierai`; this repository holds only the site.

This file holds the rules for every agent working in this repository. `CLAUDE.md` is a symbolic link to it: edit
`AGENTS.md`, never the link.

## State of the repository

The site is being designed. The design is in `docs/design/` and is a draft until its documents say otherwise. Until
the migration plan's first phase is done, the published site is still built from `site/` in `MrBogomips/filierai`:
do not scaffold or publish a site from here before then.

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
  of its own.
- English is the default language, at the root; Italian is under `it/`. Every page has an Italian twin with the same
  file name, except the 404 page.
- Every diagram is a Mermaid block with an `accTitle`, as the site platform requires.
- The structure, the page list and the rules for each kind of page are in `docs/design/site-structure.md`. A new
  page enters that list before it is written.

## Working documents

| Location | Role | Git |
|---|---|---|
| `docs/design/` | The site's design: structure, content outline, page map, migration plan, and the mock-ups of the home page under `mocks/`. Authoritative for the site's structure. Each document states whether it is a draft or approved | committed |
| `docs/` | Documentation for the repository's readers (created when first needed) | committed |
| `src/content/docs/` | The published pages, once the site is built here. Authoritative for the content | committed |

Session plans, scratch files and other working material of a single session stay out of this repository.

## Git / PR Working Policy

- Worktree usage: enabled
- Worktree location: integrated (`.claude/worktrees/<name>/`, excluded in `.git/info/exclude`)
- Base branch: main
- Recorded on: 2026-12-10
- Branches are `feature/<slug>` or `fix/<slug>`; every change reaches `main` through a pull request.
- Conventional commits: `<type>(<scope>): <description>`, with `feat`, `fix`, `refactor`, `docs`, `test`, `chore`,
  `perf` or `ci`.
