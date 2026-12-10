# Page map

Status: draft, under review.

Where each page of the current site goes in the [new structure](site-structure.md), and which URL replaces each
current URL.

The current site is the folder `site/` of `MrBogomips/filierai`, read at the tag `filierai--v0.1.0`. Its pages are
still being corrected there; the move in the [migration plan](migration-plan.md) copies them as they are on the
day of the move and compares them with this map first.

## Pages

Each row holds for both languages: the Italian twin moves to the same path under `it/`.

| Current page | Sections | Goes to | Change |
|---|---|---|---|
| `index` (overview) | pitch | Home | Rewritten as the home page |
| | The suite | `concepts/suite/` | Becomes the start of the concept page; the home keeps one paragraph |
| | Status | Home, "Status" | Shortened. The list of pages goes: the navigation replaces it |
| `install` | Requirements, Steps, A local copy, Next | `manual/install/` | Moved |
| | The project's marketplace | `manual/install/`, then `manual/team/` | Moved with the page in wave 0; in wave 2 it becomes the team page and leaves a link |
| `doctor` | Run, Outcomes, Next | `manual/doctor/` | Moved |
| | Checks | `reference/cli/doctor/` | The full list moves to the reference; the how-to keeps a summary |
| `setup` | Start, Phases, Headless, Next | `manual/setup/` | Moved |
| | Interview | `manual/setup/` and `concepts/interview/` | The steps stay; the explanation becomes the concept page in wave 2 |
| `close` | Steps, Verdict, Next | `manual/close/` | Moved |
| `frictions` | Record, Signals | `manual/frictions/` | Moved |
| | Divergences from FilierAI | `manual/frictions/` | Moved; the heading gets its anchor and, in Italian, its translation |
| | the trailers' format | `reference/commit-trailers/` | Extracted in wave 1 |
| `commands` | Check, Coverage, Checks, Plugins, Frictions | `reference/cli/project/` | Moved, one section per command |
| | Doctor | `reference/cli/doctor/` | Moved |
| | the introduction | `reference/cli/` | Becomes the page on the command as a whole |
| `project-folder` | all eight sections | `reference/project-folder/` | Moved unchanged |
| `cases/v1` | all four sections | `cases/v1/` | Moved unchanged |
| `404` | | `404` | Moved; its link to the home takes the new base path |

Nothing on the current site is dropped, except the list of pages in the overview's "Status" section.

One sentence does not move: "The skills this page describes are in development and not released yet", on seven
pages. The documented release ships the five skills; each page keeps only the line with the documented version.

## Pages to bring up to date in the move

The plugin has changed since these pages were last written. They move in wave 0 like the others, and are corrected
in the same step, against the release the site then documents:

| Current page | Missing |
|---|---|
| `setup` | The setup writes `filierai/line.md` at the end of its first phase |
| `project-folder` | `line.md` as a file of the folder, validated by `filierai project check` |
| `commands` | `filierai --version` |

## What the current site lacks

Pages of the new structure with no page to start from:

- every concept page and every use-case page;
- the line: `manual/line/`, `reference/stations/`, `reference/hooks/`, `reference/cli/line/`,
  `reference/line-configuration/`, `reference/line-state/`;
- `reference/skills/`, `reference/commit-trailers/`, `reference/compatibility/`, `reference/`;
- the Quickstart section;
- `manual/team/`, `manual/troubleshooting/`.

## URLs

The site moves from `https://mrbogomips.github.io/filierai/` to `https://mrbogomips.github.io/filierai-docs/`,
as the migration plan explains. Paths are relative to
each base; every row also holds with `it/` in front of both paths.

| Current path | New path |
|---|---|
| `` (the home) | `` |
| `install/` | `manual/install/` |
| `doctor/` | `manual/doctor/` |
| `setup/` | `manual/setup/` |
| `close/` | `manual/close/` |
| `frictions/` | `manual/frictions/` |
| `commands/` | `reference/cli/` |
| `project-folder/` | `reference/project-folder/` |
| `cases/v1/` | `cases/v1/` |

That is nine redirects in each language, eighteen in all. Anchors are kept where the section moves with its page;
a link to `commands/#doctor` lands on `reference/cli/`, which links to the doctor's page.

The pages' own links are written with the base path in them (`/filierai/install/`): the move rewrites all of them,
fourteen in the English pages and those of the Italian ones, to the new base and the new paths.

## Links from elsewhere

Places that link to the current URL and change when the site moves. None is in this repository.

| Where | What |
|---|---|
| `MrBogomips/filierai`, `README.md` | The link to the documentation and the link to the V1 case |
| `MrBogomips/filierai`, `.claude-plugin/plugin.json` | `homepage` |
| The root site, one article in both languages | Links to the FilierAI site |
| The site platform's registry | The entry of the site, from which the root site lists it; the platform's tests and notes that name the address |
