# Content outline

Status: draft, under review.

The outline of every page of the [site structure](site-structure.md): its purpose, its reader, its content, and
the diagrams and use cases it carries. Paths are the English ones; each page has an Italian twin under `it/`.

The outline says what a page covers, not what it claims: every statement on a page is checked against the plugin's
repository at the documented release when the page is written. Where the answer differs by size, the page has the
two sections "Small project" and "Enterprise project".

Diagrams are numbered D1 to D15 so that the plan can assign them; the numbers do not appear on the site.

## Home

### `/` · FilierAI home

- **Purpose:** in one screen, say what FilierAI is and for whom, and send the reader to one of three places:
  install it, understand it, see it on a project.
- **Reader:** a technical lead or developer who uses coding agents and has not heard of FilierAI.
- **Content:**
  1. Hero: the name, a one-sentence value proposition, two actions ("Get started" to the Quickstart section, "How it
     works" to the quality cycle), the documented version.
  2. The problem, in three short statements written from the plugin's README and the principles: what a coding
     agent cannot know about a project unless the project records it.
  3. How FilierAI answers, in four steps that match the product: record the decisions with an interview; point
     each rule to a canonical reference in the code; check every change against what it touches; report every
     deviation to a person.
  4. What you get: the five skills, one line each, linked to their how-to pages.
  5. Two entries by size: "On a small project" and "On an enterprise project", each with three lines and a link to
     its use case.
  6. The suite: FilierAI holds no method of its own; the methods come from the domain plugins. One paragraph and a
     link.
  7. Status: the release, what "early development" means for an adopter, the reference case.
- **Diagram:** D1, the quality cycle in its simplest form (five boxes in a loop), shared with the quality-cycle
  page.
- **Limits:** no customer names, no numbers that were not measured and published, no feature outside the release.
- **Layout:** two proposals are in [`mocks/`](mocks/), each with the list of the components it needs from the
  site platform. Both carry the seven blocks above; they differ in what they lead with.

## Quickstart

The section shows the product at work before explaining it. Both pages are tutorials: numbered steps, each with
the command or the request to type and the result to expect, on a project the reader can reproduce. They explain
nothing at length: each step links to its concept and to its how-to page.

### `quickstart/` · Choose your quickstart

- **Purpose:** send the reader to one of the two paths, and say what both need.
- **Reader:** someone who wants to try FilierAI now.
- **Content:** the two paths side by side (the project, the time it takes, what you will have at the end); the
  requirements common to both (Claude Code, Node, git); what to read after.

### `quickstart/hello-world/` · Hello World: a new, very small project

- **Purpose:** the essential steps and the everyday activities, on the smallest project that still shows the
  whole cycle.
- **Reader:** a developer alone, or anyone evaluating the product in an hour.
- **Content:**
  1. What you will have at the end: a project with its `filierai/` folder and one change closed.
  2. Create the project: an empty repository with a few lines of code.
  3. Install FilierAI and check the installation with the doctor.
  4. Set up: the interview, with most branches skipped; approve the phase; read what was written.
  5. Start the line and give it one small task.
  6. Follow the task: what the supervisor does alone, where it stops, what you confirm.
  7. Read the verdict and close the change.
  8. Record a friction, to see the loop return to you.
  9. Where to go next: the concepts behind each step, and the small-project use case.
- **Diagram:** D14, the steps on one line, with who acts at each (flowchart).
- **Source:** an end-to-end run of the documented release on a new project. The page is written from that run:
  every command, output and file on the page comes from it. Until the run exists the page is not written.

### `quickstart/brownfield/` · Brownfield: an existing enterprise project

- **Purpose:** bring FilierAI into a project that already has code, conventions, a pipeline and several owners.
- **Reader:** a technical lead or a platform team.
- **Content:**
  1. What you will have at the end, and what stays as it was: the code is not rewritten to fit the tool.
  2. The project: the brownfield reference project, written without FilierAI, with what it already has.
  3. Install for the whole team: FilierAI and its dependencies pinned in the project's own marketplace; the
     doctor on a member's machine.
  4. Set up on existing code: the interview answered from what the project already does; decisions recorded with
     their real authors; patterns that point to the existing code as their canonical reference; the role map
     with areas and owners.
  5. Bring in what exists: the checks map built from the commands the pipeline already runs, and reviewers from
     the domain plugins.
  6. Adopt in phases: which phase to approve first, and what to leave for later.
  7. The first change: a task that touches two areas, on the line, to its close.
  8. What the documented release does not do on an existing codebase, stated plainly.
  9. Where to go next: the enterprise use case, sharing with a team, the reference.
- **Diagram:** D15, the adoption in phases: what exists, what the setup records, what the first change checks
  (flowchart).
- **Source:** the brownfield reference project, a project of its own written without FilierAI. Until it exists
  the page is not written; steps 4 to 8 are confirmed against the documented release on that project, and a step
  the release cannot carry out leaves the page.

## Concepts

### `concepts/why/` · Why a project needs an engineering harness

- **Purpose:** state the problem FilierAI exists for, and the idea of a harness: what an agent reads before it
  changes the code, and what checks the change after.
- **Reader:** someone deciding whether the product concerns them.
- **Content:** what goes wrong when an agent works on a project whose decisions it cannot read, with concrete
  examples; why tests and instruction files alone do not prevent it; the harness as what comes before a change
  (decisions, rules, canonical references) and what comes after it (checks with a clear-cut outcome, independent
  reviewers); what FilierAI adds: it ties them into one loop and keeps
  them current; what FilierAI is not (a method, a linter, a replacement for review by people).
- **Diagram:** D2, what surrounds an agent's change, before and after it (block diagram).
- **Sizes:** small: one person holds the decisions in their head, and the agent cannot read it. Enterprise: the
  decisions belong to different owners, and nobody holds them all.

### `concepts/quality-cycle/` · The quality cycle

- **Purpose:** the central mechanism: decision, canonical reference, check, close, friction, revision.
- **Reader:** anyone; this is the page the home links to.
- **Content:** each step with what records it in the project and which skill runs it; why every rule starts from a
  reference in the code; how checks are chosen from what a change touches; why a check that did not run is never
  reported as passed; how a friction returns to the decisions as a signal for a person, not as an automatic
  change.
- **Diagram:** D1 in full: the loop with the artifact and the skill at each step (flowchart).
- **Use case:** one rule followed through the whole cycle, from the answer in the interview to a friction that
  revises it, on the reference case V1.

### `concepts/who-decides/` · Who decides: people, agents and reviewers

- **Purpose:** the division of responsibility, which is the product's main promise.
- **Reader:** technical leads, and anyone wary of agents deciding.
- **Content:** what only a person can do (approve a phase of the setup, confirm a threshold, answer a request,
  restart or abandon a task, accept an exception); what an agent may do (propose, implement, add checks) and never
  do (remove a check, resolve a deviation silently); what an independent reviewer is (read-only, in its own
  context, runs the proofs itself); how the tool enforces it (commands reserved to a person, hooks that hold a
  station).
- **Diagram:** D3, responsibilities by actor: person, supervisor, stations, reviewers, tool (block diagram).
- **Sizes:** small: one person holds every role. Enterprise: roles and areas map decisions to their owners.

### `concepts/suite/` · The suite: FilierAI, domain plugins and the hub

- **Purpose:** explain why FilierAI holds no engineering method, and where the methods come from.
- **Reader:** someone who knows one of the domain plugins, or who asks "what does it make me adopt?".
- **Content:** the domain plugins (eng-skills required; user interfaces, security and operations when installed)
  and that each works on its own; the one-way dependency; the hub: principles, taxonomy, interface contract; what
  FilierAI reads from a plugin's declarations; what happens where no plugin covers a topic.
- **Diagram:** D4, the suite and its dependencies (block diagram).

### `concepts/interview/` · The setup interview and the taxonomy

- **Purpose:** how a project's choices are collected without imposing an architecture.
- **Reader:** someone about to run the setup, or evaluating its cost.
- **Content:** the taxonomy as a tree of choices with a guiding question per node; an answer, its author and its
  method; a skipped branch and its recorded reason; phases and the approval at each; coverage; running the
  interview without a person present, and what that does not prove.
- **Diagram:** D5, the interview over the tree with a skipped branch (flowchart).
- **Sizes:** small: most branches are skipped, and the page shows it on V1. Enterprise: the interview is run by
  area, with each area's owner as the author of its answers.

### `concepts/harness-model/` · What the harness is made of

- **Purpose:** the model behind the `filierai/` folder, before its formats.
- **Reader:** someone who will read or review the folder.
- **Content:** decisions (with status, author, sources, and the structural ones); patterns (rules, a verifiable
  reference to the code, how each is verified, where it applies); the checks map (what runs when a change touches
  what; a command or a reviewer); roles (who owns which area); interviews as the record of how each choice was
  made; how the folder is wired into the project's instructions for agents.
- **Diagram:** D6, the model: decision, pattern, check, role and their links (class diagram).
- **Sizes:** small: a handful of decisions and one role. Enterprise: areas, owners and structural decisions.

### `concepts/line/` · The line: stations, thresholds and gates

- **Purpose:** how a task moves from a request to a merge, and where it stops for a person.
- **Reader:** someone who will supervise tasks, or who asks how far the automation goes.
- **Content:** the supervisor and the five stations (intake, analysis, specification, implementation, review);
  treatments and thresholds: how much process a task gets; the specification with a proof for every acceptance
  criterion; test-first implementation in the task's own worktree; the gate at the exit of implementation; the
  independent verdict with evidence; requests to a person and their answers; the state kept on its own branch; one
  task at a time in this release.
- **Diagrams:** D7, the path of a task (state diagram, simplified from the plugin's design document); D8, what
  each station reads and writes (flowchart).
- **Sizes:** small: low treatments, the same person at every stop. Enterprise: thresholds and floor rules set per
  project, human review before merge.

### `concepts/frictions/` · Frictions: how the harness learns

- **Purpose:** why a departure from a rule is recorded, not hidden or auto-corrected.
- **Reader:** technical leads and reviewers.
- **Content:** what a friction is; its causes (a reference not followed, an ambiguous rule, a missing rule, the
  supervisor's expectation, other); where it is recorded (commit trailers, the pull request); what a signal is and
  who reads it; what follows: a revised rule, a new decision, or nothing.
- **Diagram:** D9, a friction from the commit to the signal and the person's decision (sequence diagram).

### `concepts/principles/` · The principles

- **Purpose:** the suite's principles as the reader's contract with the product.
- **Reader:** someone evaluating the product's stance; maintainers of domain plugins.
- **Content:** the four groups of the hub's principles, each summarized in two or three sentences with what it
  means for a FilierAI user; the principles' version; a link to the hub for the full text.
- **Diagram:** none of its own; links to D1 and D3.

### `concepts/glossary/` · Glossary

- **Purpose:** one definition for each term, in both languages.
- **Content:** harness, decision, structural decision, pattern, canonical reference, check,
  checks map, role, area, interview, taxonomy, node, phase, coverage, close, closure report, friction, signal,
  line, supervisor, station, treatment, threshold, gate, proof, verdict, state branch, domain plugin, hub. Each
  entry: one or two sentences and a link to its concept or reference page. The Italian page fixes the Italian
  term for each.

## Use cases

### `use-cases/` · Choose your starting point

- **Purpose:** send a reader to the use case that matches their project.
- **Content:** four questions (one repository or several areas; one owner or several; a new project or one in
  progress; how much review by people), and what each answer changes in the setup.
- **Diagram:** D10, the choice as a decision tree (flowchart).

### `use-cases/small-project/` · FilierAI on a small project

- **Purpose:** show the smallest useful adoption.
- **Reader:** a single developer or a small team with one repository.
- **Content:** the situation (one repository, one or two people, a simple backend); what you set up: the interview
  with most branches skipped, a few decisions, the patterns that matter, a short checks map; a working day: a task
  on the line with low treatment, close, a friction; what you can skip; what it costs in time and in files to keep.
- **Diagram:** D11, the small setup: one person, one folder, the cycle (flowchart).
- **Reference case:** V1.

### `use-cases/enterprise-project/` · FilierAI on an enterprise project

- **Purpose:** show how the same product fits a project with several areas and owners.
- **Reader:** a technical lead, an architect or a platform team.
- **Content:** the situation (several areas, each with an owner; decisions that cross areas; review that must stay
  sustainable); what you set up: the role map with areas, the interview by area, structural decisions and their
  categories, reviewers from the domain plugins in the checks map, FilierAI and its dependencies pinned for the
  whole team in the project's own marketplace, the line's thresholds and floor rules; a working day: a change that
  touches two areas; what stays with people; the limits of this release that matter at this size (one task at a
  time, GitHub).
- **Diagram:** D12, areas, owners and the checks a change selects across them (block diagram).
- **Reference case:** none yet. The page says so and is written from the product's formats, not from a case.

### `use-cases/one-change/` · One change, from request to merge

- **Purpose:** a narrated run of one task, so that the line's concepts become concrete.
- **Reader:** someone who has read the line's concept page and wants to see it happen.
- **Content:** the request; intake and the proposed threshold; the person's confirmation; the specification and
  its proofs; the implementation and the gate; the reviewer's verdict; the close; the merge. At each step: who
  acted, what was written, what the person saw.
- **Diagram:** D13, the exchange between person, supervisor, tool, stations and reviewer (sequence diagram).
- **Reference case:** V1, from the plugin's acceptance report.

### `cases/v1/` · V1: the laboratory equipment register

- **Purpose, reader and content:** as the current page: the case, the choice, what it proves, the sources. Moved
  unchanged in wave 0; in wave 2 it gains links to the small-project use case and to the one-change page.

## Manual: get started and how-to guides

Every page here shows the documented version and ends with "Where to go next".

### `manual/install/` · Install FilierAI in Claude Code

- **Content:** as the current page: requirements, steps, the project's own marketplace, a local copy, next steps.
  The part on sharing with a team moves to `manual/team/` in wave 2 and leaves a link.

### `manual/doctor/` · Check the installation with the doctor

- **Content:** as the current page: how to run it, what it checks, the outcomes, next steps. The full list of
  checks moves to `reference/cli/doctor/` and leaves a summary.

### `manual/setup/` · Set up a project

- **Content:** as the current page: starting the skill, the interview, phases and approval, running without a
  person. Theory moves to `concepts/interview/`.
- **To update in the move:** the setup writes `filierai/line.md` at the end of its first phase; the current page
  does not say so.
- **Sizes:** a short section for each: which phases a small project stops at; how an enterprise project splits
  the interview by area.

### `manual/line/` · Move a task along the line

- **Purpose:** operate the line day to day. New page: the current site has none.
- **Content:** start the line in a project; give it a task; what the supervisor does alone; where it stops and
  what it asks; confirm a threshold; answer a request; read the board and a task's state; restart or abandon a
  task; merge.

### `manual/close/` · Close a change

- **Content:** as the current page: the steps and the verdict; plus how to read the closure report and what to do
  with a candidate decision.

### `manual/frictions/` · Record frictions in commits

- **Content:** as the current page: how to record, the pull request's section, the signals. The trailers' format
  moves to `reference/commit-trailers/`.

### `manual/team/` · Share FilierAI with a team

- **Purpose:** make every member and every agent of a project use the same versions.
- **Reader:** the person who maintains the project's tooling; mostly enterprise.
- **Content:** the project's own marketplace and its pins; what the doctor reports when a member's installation
  differs; the role map; what to commit and what stays local.

### `manual/troubleshooting/` · Troubleshooting

- **Content:** one entry per symptom, as the reader meets it: the dependency is missing; the plugin does not load;
  a hook holds a station; the folder does not validate; a check did not run. Each: the message, the cause, the
  fix, the doctor's check that detects it.

### `manual/update/` · Update and remove FilierAI (later)

- **Blocked on:** the plugin documenting how an update treats an existing `filierai/` folder and the line's state.

## Manual: reference

Every reference page shows the documented version. Every item on a page has the same sub-items, in the same order.

### `reference/` · Reference overview

- **Content:** a table of everything the plugin puts in a project or in Claude Code (skills, stations, hooks,
  command groups, files, branches, trailers) with one line and a link each.

### `reference/skills/` · Skills

- **Items:** `setup`, `close`, `friction`, `doctor`, `line`.
- **Sub-items:** how it starts (by a person, by the model, or both); what it reads; what it writes; where it stops
  for a person; the commands it runs; its how-to page.

### `reference/stations/` · Stations of the line

- **Items:** intake, analysis, specification, implementation, reviewer.
- **Sub-items:** its place in the line; what it reads; the file it writes; what it may and may not change; the
  hook that applies to it; that a station is started by the supervisor, never by a person.

### `reference/hooks/` · Hooks

- **Items:** the hook at the exit of the implementation station; the guard on the state's worktree.
- **Sub-items:** the event and its matcher; what it runs; what it blocks and the message; its time limit; its
  behaviour in a project with no line.

### `reference/cli/` · The `filierai` command

- **Content:** the four groups (`version` is a section of this page); the options each group accepts; exit codes; which
  commands only a person may run; requirements.
- **To update in the move:** `filierai --version`, which the current page does not list.

### `reference/cli/project/`, `reference/cli/line/`, `reference/cli/doctor/`

- **Items:** every command of the group. `project`: check, checks, coverage, frictions, plugins. `line`: all of
  its commands, grouped by who runs them (the supervisor, a station, a person, a hook) and then by purpose.
  `doctor`: the command and each of its checks.
- **Sub-items:** synopsis; arguments and options; what it prints, in text and with `--json`; exit codes; an
  example.
- **Source rule:** the synopsis and options come from the command's own `--help` at the documented release.

### `reference/project-folder/` · The `filierai/` folder

- **Content:** as the current page: rules common to all files, then the index, references, decisions, patterns,
  interviews, checks and roles, each with its fields in a table. Adds the folder's tree at the top and a link to
  the line's two pages.
- **To update in the move:** `line.md` is part of the folder, written by the setup and validated by
  `filierai project check`; the current page does not mention it. The file's keys stay on
  `reference/line-configuration/`.

### `reference/line-configuration/` · The line's configuration

- **Content:** `line.md`: every key with its type, default, allowed values and effect: parallelism, the state
  branch, integration, the conflict strategy, thresholds, floor rules, gates, treatments.

### `reference/line-state/` · The line's state

- **Content:** the state branch; a task's folder and each of its files (plan, specification, status, events,
  evidence, reviews, closure); the archive; task branches and worktrees; what a person may edit by hand (nothing)
  and how to rebuild.

### `reference/plugins/` · The suite's domain plugins

- **Content:** the four domain plugins with the releases the documented release was checked with; how to install an
  optional one; the contract and taxonomy versions FilierAI reads; for each plugin, its skills with one line, a link
  to the skill's page on the eng-skills site, and the topics it covers.
- **Source rule:** the topics come from each plugin's declaration at its release.

### `reference/commit-trailers/` · Commit trailers

- **Content:** the two trailers, their syntax and allowed values; the causes; several frictions in one commit and
  through a squash; the pull request's section; the command that reads them.

### `reference/compatibility/` · Requirements and compatibility

- **Content:** Claude Code, Node, git and the GitHub command-line tool; the range of eng-skills; the optional
  domain plugins; the platforms supported; the versions of the taxonomy and of the principles the release carries.

### `reference/releases/` · Release notes (later)

- **Blocked on:** a changelog in the plugin's repository to take the notes from.

## Diagrams

| No. | Diagram | Kind | Page |
|---|---|---|---|
| D1 | The quality cycle | Flowchart | Home (simple), `concepts/quality-cycle/` (full) |
| D2 | What surrounds a change, before and after | Block | `concepts/why/` |
| D3 | Responsibilities by actor | Block | `concepts/who-decides/` |
| D4 | The suite and its dependencies | Block | `concepts/suite/` |
| D5 | The interview over the taxonomy | Flowchart | `concepts/interview/` |
| D6 | The model of the harness | Class | `concepts/harness-model/` |
| D7 | The path of a task | State | `concepts/line/` |
| D8 | What each station reads and writes | Flowchart | `concepts/line/` |
| D9 | A friction from commit to decision | Sequence | `concepts/frictions/` |
| D10 | Choosing a starting point | Flowchart | `use-cases/` |
| D11 | The small setup | Flowchart | `use-cases/small-project/` |
| D12 | Areas, owners and selected checks | Block | `use-cases/enterprise-project/` |
| D13 | One change from request to merge | Sequence | `use-cases/one-change/` |
| D14 | The Hello World quickstart's steps | Flowchart | `quickstart/hello-world/` |
| D15 | The adoption of an existing project in phases | Flowchart | `quickstart/brownfield/` |

## Work packages

The pages can be written in parallel in these packages; each lists what it needs first.

| Package | Pages | Needs first |
|---|---|---|
| A. Move | The ten wave-0 pages, both languages | The migration plan's phase 1 |
| B. Core concepts | why, quality cycle, who decides, suite, glossary; D1 to D4 | Nothing; the glossary fixes the terms for the others |
| C. Home | The home page | B, for the value proposition and D1; the platform's new components |
| D. The line | `concepts/line/`, `manual/line/`, stations, hooks, `cli/line`, line configuration, line state; D7, D8 | B's glossary |
| E. Reference completion | Overview, skills, commit trailers, compatibility | A |
| F. Setup and model | interview, harness model, frictions, principles; D5, D6, D9 | B |
| G. Use cases | The four use-case pages; D10 to D13 | B, D |
| H. Team and troubleshooting | `manual/team/`, `manual/troubleshooting/` | A, E |
| I. Quickstart | The section's index and Hello World; D14 | The end-to-end run on a new project |
| J. Brownfield | The brownfield quickstart; D15 | The brownfield reference project |
