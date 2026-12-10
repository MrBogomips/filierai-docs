# Home page mock-ups

Status: draft, for evaluation.

Two proposals for the home page of the FilierAI site, as static pages: open them in a browser, no build is needed.
Each page has a button in its header that switches between the dark and the light theme.

| Mock-up | File | What it leads with |
|---|---|---|
| A: the idea first | [`home-a.html`](home-a.html) | The quality cycle as a diagram, then the problem, the four steps and the two project sizes |
| B: the product first | [`home-b.html`](home-b.html) | A session in Claude Code, then the two quickstarts, the five skills and who decides |

`mock.css` is shared by both. It reproduces the look of the site platform's published sites: its colours in the
two view themes, its type scale, its spacing, square shapes, hairlines and the one offset shadow on buttons. The
fonts come from a public font service here; the real site serves its own files.

## What the mock-ups are not

- **Not final copy.** Every sentence is a placeholder written from the plugin's README and principles. The final
  text follows the content outline and the release the site documents.
- **Not the platform's code.** The pages are hand-written for evaluation. The real home is built from components
  of the site platform.
- **Not complete.** The search, the reading mode, the Italian page and the platform's full footer are left out.

## The two proposals

### A: the idea first

For a reader who must be convinced that the problem is theirs. The page argues: what an agent cannot know, how
FilierAI answers in four steps, how it fits a small project and an enterprise one, where the methods come from,
and only then how to start. The diagram of the cycle in the hero is the same that opens the concept pages.

- Strong on: the philosophy of the product; continuity with the Concepts section.
- Weak on: the reader who wants to try it first reaches the commands only at the end.

### B: the product first

For a reader who wants to see the product and try it. The hero shows the commands of a first session; the two
quickstarts come immediately after; the five skills are the page's centre; the division between people, agents and
reviewers closes it, with the concepts as the last invitation.

- Strong on: the path to the Quickstart section; it shows what the plugin ships.
- Weak on: the reason to adopt it is implied, not argued; it needs the two quickstarts to exist.

The blocks can be mixed: the order of the sections is the main difference, and each block is a component of its
own.

## Components each proposal needs from the site platform

Today the platform gives a home page a hero (title, tagline, two actions, a picture) in the width of a text
column. Both proposals need more.

| Component | What it is | A | B |
|---|---|---|---|
| Wide landing layout | The home page's sections as wide as the page, not as a text column; sections separated by a hairline, with the heading's glyph | yes | yes |
| Hero with a slot | The hero's second column holding something other than a picture: a diagram or a code panel | yes, a diagram | yes, a code panel |
| Hero note | A line under the actions for the documented version and the licence | yes | yes |
| Feature blocks | A grid of two or three blocks, each with a label, a heading, text or a short list and a link, under a rule in one of the site's inks | yes: the two sizes, the suite | no |
| Numbered statements | Three statements with a large numeral | yes | no |
| Step rail | An ordered list of steps in columns, each with a number, a heading, text and a code label | yes | no |
| Link cards | Cards that are links: a label, a heading, text, an optional short list, a call to action; in a grid of two or of five | no | yes: the quickstarts, the skills |
| Role columns | Three columns of short ruled lists under a common rule | no | yes |
| Call-to-action band | A closing block with a heading, a note and two actions | yes, with a code panel beside | yes, as a bordered band |
| Code panel with a title | The platform's code block with a title bar, usable outside a content page | yes, in the closing block | yes, in the hero |

A needs eight of the ten; B needs seven. The wide layout, the hero with a slot, the hero note, the call-to-action
band and the code panel are common to both and are the larger part of the work; the remaining components are
variations of one grid of blocks.

Both proposals stay within the platform's rules as they read from its published sites: square shapes, no soft
shadow, no surface filled with an ink, no motion beyond the buttons' and the highlighter's, text contrast in both
themes.
