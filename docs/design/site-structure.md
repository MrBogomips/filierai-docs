# Site structure

Status: draft, under review.

This document fixes the sections of the FilierAI site, its navigation, its URL scheme and the list of its pages.
The content of each page is in the [content outline](content-outline.md); where the pages of the current site go is
in the [page map](page-map.md); how the site moves here is in the [migration plan](migration-plan.md).

## What the site is for

The current site is a set of nine reference pages written while the plugin was built. The new site has four jobs,
one per section:

| Section | Job | Reader |
|---|---|---|
| Home | Say in one screen what FilierAI is, whom it is for and what to do next | Someone who has never heard of it: a technical lead or a developer who works with coding agents |
| Quickstart | Show, step by step, how to install and configure FilierAI and do the first work with it, on two projects: a very small new one and an existing enterprise one | Someone who wants to try it before reading about it |
| Concepts | Explain the philosophy of the product: the problem, the quality cycle, who decides what, and how it applies to a small project and to an enterprise one | Someone deciding whether to adopt it, or a new team member who needs the mental model before the commands |
| Manual | The operations manual: install, set up, run, and the reference of every skill, station, hook, command and file | Someone using the product, often in the middle of a task |

## Design rules

1. **A page answers one kind of question.** A concept page explains why and how something works and names no
   command options. A how-to page gets one task done and explains no theory: it links to the concept. A reference
   page is complete, uniform and dry: it lists every command, field and value, and tells no story.
2. **The site describes the release it documents, the home page included.** No page sells or describes a feature
   that the documented release does not ship. Every reference and how-to page shows the version it documents.
3. **One home for each fact.** A format, a list of values or a rule is stated on one reference page; other pages
   link to it. The suite's principles, taxonomy and scenarios belong to the hub: the site summarizes and links.
4. **Concepts are drawn.** Every concept page has at least one diagram. A diagram shows a mechanism (a flow, a
   state, an exchange, a structure), never decoration.
5. **Two sizes, one product.** Wherever the answer differs between a small project and an enterprise one, the page
   says so in a section of its own, with the same two labels everywhere: "Small project" and "Enterprise project".
6. **Everything within the site platform.** Pages use what the platform offers: the splash template with a hero,
   Starlight's sidebar groups, callouts, numbered figures and code listings; diagrams are the site's own SVG
   components, drawn on the theme's diagram tokens (see [Diagrams](#diagrams)). What the platform
   lacks is listed under [Platform limits](#platform-limits); the home page's new components are built in the
   platform, never here.

## Navigation

The header carries five links, through the platform's `navigation` option: **Quickstart**, **Concepts**,
**Use cases**, **Manual**, **Reference**; in Italian "Quickstart", "Concetti", "Casi d'uso", "Manuale",
"Riferimento". Use cases belong to the conceptual section and Reference to the manual; they get a link
of their own because they are the two destinations readers return to.

The sidebar has these groups, in this order:

| Sidebar group | URL prefix | Section |
|---|---|---|
| Quickstart | `quickstart/` | Quickstart |
| Concepts | `concepts/` | Concepts |
| Use cases | `use-cases/` | Concepts |
| Reference cases | `cases/` | Concepts |
| Get started | `manual/` | Manual |
| How-to guides | `manual/` | Manual |
| Reference | `reference/` | Manual |

The home page is outside the sidebar groups. Italian pages mirror every path under `it/`.

## Pages

Kinds: *splash* (home), *concept*, *use case*, *case* (a reference case from the hub), *tutorial*, *how-to*,
*reference*.

Sources: every page is written from the plugin's repository at the documented release. The table names the main
source so that a writer knows where to start: `skills/`, `agents/`, `hooks/`, `bin/` with `line/` and `project/`,
`docs/design/` and `docs/acceptance/` of `MrBogomips/filierai`; `spec/` of `MrBogomips/filierai-hub`.

Wave: when the page is written. Wave 0 moves the current pages into the new structure with no new content. Wave 1
is the minimum that makes the three sections real. Wave 2 completes them. Later pages wait for something named in
the last column.

### Home

| Path | Page | Kind | Wave | Notes |
|---|---|---|---|---|
| `/` | FilierAI home | splash | 1 | Replaces the current overview. Its layout is chosen between the two [mock-ups](mocks/) and needs new components in the site platform |

### Quickstart

| Path | Page | Kind | Main source | Wave |
|---|---|---|---|---|
| `quickstart/` | Choose your quickstart | tutorial | the two pages below | 1 |
| `quickstart/hello-world/` | Hello World: a new, very small project | tutorial | an end-to-end run of the documented release on a new project | 1, after that run |
| `quickstart/brownfield/` | Brownfield: an existing enterprise project | tutorial | the brownfield reference project | Later: when the brownfield reference project exists |

### Concepts

| Path | Page | Kind | Main source | Wave |
|---|---|---|---|---|
| `concepts/why/` | Why a project needs an engineering harness | concept | plugin README, `PRINCIPLES.md` | 1 |
| `concepts/quality-cycle/` | The quality cycle | concept | principles, `docs/design/project-folder.md` | 1 |
| `concepts/who-decides/` | Who decides: people, agents and reviewers | concept | principles, `docs/design/line-single-task.md` | 1 |
| `concepts/suite/` | The suite: FilierAI, domain plugins and the hub | concept | plugin README, hub `spec/contract.md` | 1 |
| `concepts/interview/` | The setup interview and the taxonomy | concept | `skills/setup/`, hub `spec/taxonomy/` | 2 |
| `concepts/harness-model/` | What the harness is made of: decisions, patterns, checks, roles | concept | `docs/design/project-folder.md` | 2 |
| `concepts/line/` | The line: stations, thresholds and gates | concept | `docs/design/line-single-task.md` | 2 |
| `concepts/frictions/` | Frictions: how the harness learns | concept | `skills/friction/` | 2 |
| `concepts/principles/` | The principles | concept | hub `spec/principles.md` | 2 |
| `concepts/glossary/` | Glossary | reference | all of the above | 1 |

### Use cases

| Path | Page | Kind | Main source | Wave |
|---|---|---|---|---|
| `use-cases/` | Choose your starting point | use case | the pages below | 2 |
| `use-cases/small-project/` | FilierAI on a small project | use case | reference case V1, `docs/acceptance/` | 2 |
| `use-cases/enterprise-project/` | FilierAI on an enterprise project | use case | `docs/design/project-folder.md` (roles, areas, structural decisions), install page (project marketplace) | 2 |
| `use-cases/one-change/` | One change, from request to merge | use case | `docs/design/line-single-task.md`, `docs/acceptance/` | 2 |
| `cases/v1/` | V1: the laboratory equipment register | case | hub `spec/scenarios/`, `filierai-ref-crud` | 0 |
| `cases/<id>/` | Further reference cases | case | hub `spec/scenarios/` | Later: each case enters when the hub publishes its scenario |

### Manual

| Path | Page | Kind | Main source | Wave |
|---|---|---|---|---|
| `manual/install/` | Install FilierAI in Claude Code | how-to | plugin README, `.claude-plugin/plugin.json` | 0 |
| `manual/doctor/` | Check the installation with the doctor | how-to | `skills/doctor/`, `project/doctor.mjs` | 0 |
| `manual/setup/` | Set up a project | how-to | `skills/setup/` | 0 |
| `manual/line/` | Move a task along the line | how-to | `skills/line/`, `docs/design/line-single-task.md` | 1 |
| `manual/close/` | Close a change | how-to | `skills/close/` | 0 |
| `manual/frictions/` | Record frictions in commits | how-to | `skills/friction/` | 0 |
| `manual/team/` | Share FilierAI with a team | how-to | install page (project marketplace, pins), `project/sources.mjs` | 2 |
| `manual/troubleshooting/` | Troubleshooting | how-to | doctor outcomes, the tool's error messages | 2 |
| `manual/update/` | Update and remove FilierAI | how-to | to be established | Later: the plugin documents only what an update asks of a project already set up, which is a section of `manual/install/` |

### Reference

| Path | Page | Kind | Main source | Wave |
|---|---|---|---|---|
| `reference/` | Reference overview | reference | the pages below | 1 |
| `reference/skills/` | Skills | reference | `skills/*/SKILL.md` | 1 |
| `reference/stations/` | Stations of the line | reference | `agents/` | 1 |
| `reference/hooks/` | Hooks | reference | `hooks/hooks.json` | 1 |
| `reference/cli/` | The `filierai` command | reference | `bin/filierai` | 0 |
| `reference/cli/project/` | `filierai project` | reference | `project/` | 0 |
| `reference/cli/line/` | `filierai line` | reference | `line/` | 1 |
| `reference/cli/doctor/` | `filierai doctor` | reference | `project/doctor.mjs` | 0 |
| `reference/project-folder/` | The `filierai/` folder | reference | `docs/design/project-folder.md` | 0 |
| `reference/line-configuration/` | The line's configuration: `line.md` | reference | `docs/design/line-formats.md` | 1 |
| `reference/line-state/` | The line's state: branch, task folders, worktrees | reference | `docs/design/line-formats.md` | 1 |
| `reference/plugins/` | The suite's domain plugins: versions, skills, topics each skill covers | reference | the plugins' declarations at the releases the documented release was checked with, `taxonomy/`, `project/plugins.mjs` | 1 |
| `reference/commit-trailers/` | Commit trailers | reference | `skills/friction/`, `project/` | 1 |
| `reference/compatibility/` | Requirements and compatibility | reference | `.claude-plugin/plugin.json`, plugin README | 1 |
| `reference/releases/` | Release notes | reference | to be established | Later: the plugin has no changelog yet |

The plugin has no slash commands of its own: people start its skills (`/filierai:setup` and the others) and run the
`filierai` command. The reference is therefore organized around five skills, five stations, two hooks, four
command groups (`project`, `line`, `doctor` and `version`, the last a section of `reference/cli/`), the formats of the `filierai/` folder and of the line, and the commit trailers.

Totals: 40 pages in each language (1 home, 2 quickstart, 10 concepts, 4 use cases, 1 reference case, 8 manual,
14 reference), without the three pages marked "Later" and without further reference cases. Wave 0 covers 10,
wave 1 covers 19, wave 2 covers 11.

## Rules for each kind of page

All pages follow the rules of the current site: a title of at most 49 characters, which with the site's suffix
makes 30 to 60; a description of 70 to 160; a trailing slash on internal links; fixed anchors on headings. The
names in the tables above are working labels: each page's final title is written to fit the rule.

| Kind | Fixed sections | Must have | Must not have |
|---|---|---|---|
| Concept | The idea in a paragraph; how it works; Small project; Enterprise project (when they differ); Where to go next | One diagram at least; links to the how-to and reference pages | Command options, field lists |
| Use case | The situation; what you set up; what a working day looks like; what you can skip; what it costs; Where to go next | One diagram; a link to a reference case when one exists | Features outside the documented release |
| Case | The case; the choice; what it proves; sources (as on the current V1 page) | A link to the hub's scenario and to the reference repository | A copy of the scenario's text |
| Tutorial | What you will have at the end; requirements; numbered steps with the expected result of each; Where to go next | Steps a reader can follow on the reference project | Alternatives and options |
| How-to | When to use it; steps; outcomes; what a person must do; Where to go next | The documented version | Theory: link to the concept |
| Reference | One section per item, all with the same sub-items; values in tables | The documented version; every item of the source | Narrative, advice |

## Diagrams

Diagrams are inline SVG components of the site, one per diagram, by the maintainer's decision of 2026-12-10: the
layout of each is drawn, not computed, so labels stay where they read best. They replace the Mermaid blocks the site
used before.

- **Colours and type** come only from the theme's diagram tokens (`--diagram-node`, `--diagram-main`,
  `--diagram-main-label`, `--diagram-edge`, `--diagram-highlight`, `--diagram-label`, `--diagram-stroke-1` to `3`),
  its inks and its typefaces, so a diagram is legible in the four combinations of theme and mode.
- **Languages.** A component holds the English and Italian labels in one source and picks them from the page's
  language; the build fails when a language lacks a label.
- **Accessibility.** The SVG has `role="img"`, a `<title>` and a `<desc>`; the platform's numbered figure carries the
  title as its caption.
- **Size.** The viewBox scales with the column, and no label may fall outside its box or the viewBox.
- **Shape.** Square corners (radius 0, 2 or 4), no shadow, no gradient, no surface filled with an ink except the main
  node.

The home page's quality cycle is the same component as the concept page's, with the ratchet under the ring.

The outline names fifteen diagrams. Their kinds:

| Kind | Used for |
|---|---|
| Flowchart | The quality cycle; the interview over the taxonomy; the choice of a starting point; the steps of each quickstart |
| State diagram | The path of a task on the line |
| Sequence diagram | One change from request to merge; a friction from commit to signal |
| Block or class diagram | The suite and its one-way dependencies; the model of the `filierai/` folder; who holds which responsibility |

`docs/design/line-single-task.md` in the plugin's repository already has a state diagram of the line in Mermaid: the
site's diagram starts from it, is simplified for the concept page and is drawn as a component.

## Version of the documented release

The site documents the latest release only, as today. In this repository the version is no longer read from the
plugin's manifest on disk: it comes from one data file that pins the documented release, as the
[migration plan](migration-plan.md#version-source) describes. The `Version` component keeps its name and its use.

## Platform limits

What the site platform does not offer today, and what this design does about it:

| Missing | Effect | In this design |
|---|---|---|
| Feature cards, call-to-action sections and other landing components | The home page can use the hero (title, tagline, actions, image) and plain content below it | The home gets new components, built in the platform after one of the two [mock-ups](mocks/) is chosen. The mock-ups list the components each needs |
| A page type for use cases or case studies | Use cases are ordinary pages | The fixed sections above give them a common shape |
| Versioned documentation | One version at a time | The site documents the latest release, as today |
| A path other than the repository's name | The public URL follows the repository's name | See the migration plan |

## Decided in review

- The section names: "Quickstart", "Concepts", "Use cases", "Manual" and "Reference"; in Italian "Quickstart",
  "Concetti", "Casi d'uso", "Manuale" and "Riferimento".
- A Quickstart section with two paths: a new, very small project and an existing enterprise one.
- The home page gets landing components, to be built in the site platform after two mock-ups are evaluated.
- The current pages move first; the new pages are written after.
- The documented version is pinned in a file and moved by a pull request at each release of the plugin.
- The repository is `MrBogomips/filierai-docs` and the site's address follows it.
- Release 0.1.0 of the plugin ships its five skills, the stations and the hooks: the site presents them as
  available. The sentence "in development and not released yet" of the current pages does not move.

## Open choices

1. **The home page's layout.** One of the two [mock-ups](mocks/), or a mix of them.
2. **One page per skill or one page for all five.** This design has one page with five uniform sections
   (recommended while each skill's reference is short); the how-to guides carry the detail of use.
3. **Use cases without a published scenario.** A system of several services is a natural use case, but no
   published scenario backs it yet: this design leaves it out until one does. An existing codebase is covered by
   the brownfield quickstart, once its reference project exists.
