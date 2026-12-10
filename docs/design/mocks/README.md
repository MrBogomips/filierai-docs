# Home page mock-ups

Status: draft, for evaluation.

Two proposals for the home page of the FilierAI site, as static pages: open them in a browser, no build is needed.

| Mock-up | File | What it leads with |
|---|---|---|
| A, second version: the chosen direction | [`home-a.html`](home-a.html) | The value proposition and the quality cycle, then what changes, the five steps, the ratchet, the quadrant of starting points |
| B: the product first, kept for comparison | [`home-b.html`](home-b.html) | A session in Claude Code, then the two quickstarts, the five skills and who decides |

`platform.css` holds the look of the site platform: its colours in the four combinations of theme (dark, light)
and mode (view, reading), the site's inks, its type scale, its spacing and its typefaces. It is generated from the
platform's packages installed in this repository and is not edited by hand; the typefaces load from
`node_modules`, so without an install the pages fall back to the system's. `mock.css` is the structure shared by
both pages, and uses only the properties of `platform.css`. Each page has two buttons in its header, for the
theme and for the mode.

## What the mock-ups are not

- **Not final copy.** Every sentence is a placeholder written from the plugin's README and principles. The final
  text follows the content outline and the release the site documents.
- **Not the platform's code.** The pages are hand-written for evaluation. The real home is built from components
  of the site platform.
- **Not complete.** The search, the Italian page and the platform's full footer are left out.

## The first review

The first review chose A and asked for three changes, which the second version of A carries:

- **A stronger quality cycle.** The diagram is now half of the hero: five numbered steps on a ring of arrows in
  the site's three inks, the person at the centre, and the ratchet under it. The section "The quality cycle, step
  by step" repeats the same five numbers with the skill of each.
- **The starting points as a quadrant.** B's "Start where you are" joins A as a grid of the project's size (small,
  enterprise) by its state (new, existing). Two corners are the quickstarts, Hello World and Brownfield; the other
  two lead to the use cases.
- **A value proposition that sells.** The hero says what the reader gains: agentic coding they can see, steer and
  speed up, in the blog's headline pattern: light text, the three verbs in black weight and in the site's inks. Four blocks state it: visibility, automation, throughput, risk in mind. A section of its own presents
  continuous improvement as a ratchet: measure, assess, evaluate, choose, and no step back.

What each claim rests on in the product, so that the final copy stays true to the release:

| Claim | What the release has |
|---|---|
| Visibility | The line's board and each task's state, the closure report, checks reported as not run, frictions |
| Automation | The line: a supervisor and five stations, stopping where a person must act |
| Throughput | Checks selected from what a change touches; independent reviewers; process in proportion to the task |
| Risk in mind | Treatments and thresholds per task; structural decisions and their owners |
| Measure | Frictions gathered by cause; the interview's coverage. The release has no other measurement: the copy must not promise metrics or dashboards |
| Ratchet | Agents may add checks and never remove them; a decision changes only by a person's choice |

## The two proposals

### A, second version

The page argues in this order: the promise and the cycle; what changes for the reader; the cycle step by step; the
ratchet; where to start; how it fits the project and the suite; the install commands.

### B: the product first

Unchanged from the first round. Its hero with the commands of a first session, its five skill cards and its
"Who decides" columns remain available as blocks.

## Components each proposal needs from the site platform

Today the platform gives a home page a hero (title, tagline, two actions, a picture) in the width of a text
column. Both proposals need more.

| Component | What it is | A, second version | B |
|---|---|---|---|
| Wide landing layout | The home page's sections as wide as the page, not as a text column; sections separated by a hairline, with the heading's glyph | yes | yes |
| Hero with a slot | The hero's second column holding something other than a picture: a diagram or a code panel, in equal columns | yes, the cycle diagram | yes, a code panel |
| Display headline in the hero | The blog's headline pattern on a documentation home: light text with the key words in black weight and in the site's inks. Today the documentation hero has one weight and one colour | yes | no |
| Hero note | A line under the actions for the documented version and the licence | yes | yes |
| Cycle diagram | The quality cycle as a drawing in the site's inks, legible in both themes. Hand-drawn in the mock-up; on the site either a picture component that takes inline drawings or a diagram of the platform's own | yes | no |
| Feature blocks | A grid of two to four blocks, each with a label, a heading and text, under a rule in one of the site's inks | yes: what changes, the ratchet's four verbs, the suite | no |
| Step rail | An ordered list of steps in columns, each with a large number, a heading, text and a code label | yes | no |
| Statement with blocks | A large statement beside a row of blocks | yes: the ratchet | no |
| Quadrant | A two-by-two grid of link cards with a labelled axis on each side, which becomes a list on a phone | yes | no |
| Link cards | Cards that are links: a tag, a label, a heading, text, a call to action | yes, inside the quadrant | yes: the quickstarts, the skills |
| Role columns | Three columns of short ruled lists under a common rule | no | yes |
| Call-to-action band | A closing block with a heading, a note and two actions | yes, with a code panel beside | yes, as a bordered band |
| Code panel with a title | The platform's code block with a title bar, usable outside a content page | yes, in the closing block | yes, in the hero |

The second version of A needs twelve components. The wide layout, the hero with a slot and the cycle diagram are
the larger part of the work; feature blocks, the step rail, the statement with blocks and the quadrant are
variations of one grid.

Both proposals stay within the platform's rules as they read from its published sites: square shapes, no soft
shadow, no surface filled with an ink, no motion beyond the buttons' and the highlighter's, text contrast in both
themes.
