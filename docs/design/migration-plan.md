# Migration plan

Status: approved. Carried out so far: phase 0, and steps 2 to 6 of phase 2 on the plugin's main branch as of
2026-12-10. Phase 1 is still to do, so the build here fails on the site's address until its release.

How the FilierAI site moves from the folder `site/` of `MrBogomips/filierai` to this repository: the public URL
and its redirects, the registration on the site platform, the build and CI here, and the removal of the old site.

## The public URL

### The constraint

The current site is at `https://mrbogomips.github.io/filierai/` because GitHub Pages serves a repository's site at
`/<repository>/`, and the repository is `filierai`. Two facts follow:

- a site published from another repository is served under that repository's name. No setting changes that short
  of a custom domain;
- the site platform addresses a site the same way, by its repository's name, and its build refuses a site
  registered otherwise.

So moving the site out of the plugin's repository moves its URL.

### The decision

The repository is named `MrBogomips/filierai-docs`, and the site is published from it at
`https://mrbogomips.github.io/filierai-docs/`. The old URLs redirect to the new ones.

The options that were set aside:

| Option | Why not |
|---|---|
| Swap the names: the plugin's repository becomes `filierai-plugin`, this one becomes `filierai` | The URL would stay, but the marketplace entry, the manifest, the hub and every clone point to `MrBogomips/filierai` as the plugin; GitHub stops redirecting the old name as soon as another repository takes it, so old links to the plugin's code would open the site's repository |
| Keep the sources here and let the plugin's repository keep publishing them | The URL would stay, but the plugin's repository would keep a publishing workflow and the platform would keep addressing it as the site's repository: the site would not really have left |
| A custom domain | Every site of the platform is on the same address today; it would be a decision for the platform first |

### Redirects from the old URL

Once `site/` leaves the plugin's repository and its Pages site is unpublished, nothing answers under `/filierai/`.
The root site answers the old URLs: a user site serves any path that no project site claims, and the root site
already has the platform's redirect map (`redirects.json`), whose values may be absolute URLs. Eighteen entries
`filierai/...` there produce the stubs, each with an immediate refresh and a canonical link to the new page.

One point is verified before the old site is unpublished: that the root site does answer under `/filierai/` once
the plugin's Pages site is gone. If it does not, the fallback is a Pages deployment of eighteen static stub pages
left in the plugin's repository, with no platform packages and no build.

The redirects stay for at least a year. The list is in the [page map](page-map.md#urls).

## Who does what

The steps below touch four repositories and some settings. Each step names who carries it out; only the steps
marked "here" belong to this repository.

| Mark | Who |
|---|---|
| here | A session in this repository |
| platform | A session in the site platform's repository |
| plugin | A session in `MrBogomips/filierai` |
| root | A session in the root site's repository |
| owner | The owner, by hand, in GitHub's settings |

## Phases

### Phase 0: decisions

1. (owner) Choose the URL and the repository's final name. Done: `MrBogomips/filierai-docs`.
2. (owner) Approve the site structure, or amend it.
3. (owner) Choose the home page's layout between the two [mock-ups](mocks/).

### Phase 1: registration on the site platform

The site's build reads its identity from the registry and fails if the entry does not match, so this phase comes
before any build here.

1. (platform) In the registry, change the FilierAI entry: its repository becomes this one and its path follows.
   The rest of the entry stays, so the site keeps its mark and colours. The platform's tests and notes that name
   the old address follow.
2. (platform) Release the package that carries the registry, and the theme if its range must follow.
3. (owner) For each of the four platform packages (tokens, theme, components, seo): Package settings, Manage
   Actions access, add this repository with the Read role.
4. (owner) In this repository's settings, set the Pages source to "GitHub Actions".

From step 2 on, the old site must not update its platform packages: with the new registry its own build would
fail, and the platform's update of its sites now addresses this repository. The old site keeps building on its locked
versions until it is removed.

Between step 2 and the first deployment here, the root site lists a sitemap for the new address that does not
exist yet. Phases 2 and 3 should follow within the day.

### Phase 2: the site in this repository

1. (plugin) Freeze `site/`: from here on, corrections to pages are made in this repository.
2. (here) Copy the site from the plugin's repository at its latest commit: `package.json`, the lockfile,
   `pnpm-workspace.yaml`, `.npmrc`, `tsconfig.json`, `astro.config.mjs`, `src/`, and the site's README, whose
   writing rules move into this repository's `AGENTS.md`. The site sits at the repository's root, not in a
   subfolder. Compare the copied pages with the [page map](page-map.md) and update the map if they differ.
3. (here) Adapt the configuration: the edit link to this repository; the platform's packages at the release of
   phase 1; what the platform asks of a site's repository beyond the site itself (its tooling declaration and
   its launch review).
4. (here) Replace the version source (below) and adapt its tests.
5. (here) Apply wave 0 of the structure: move the ten pages to their new paths in both languages, set the sidebar
   groups and the header's navigation, rewrite the internal links to the new base path and paths, and bring up to date the pages the page map lists.
6. (here) Add the workflows (below) and get them green on a pull request.

The platform's packages come from GitHub Packages. The package manager's local policy refuses versions published
the same day: when a release of phase 1 is that recent, pin the previous one locally and let CI take the new one,
or wait a day.

### Phase 3: first publication

1. (here) Merge: the Pages workflow publishes the site at its new address.
2. (here) Run the platform's checks against the deployed site, and the launch review, with its manual part
   (keyboard and screen reader) by the owner.
3. (platform) A dry run of the platform's update of its sites reaches this repository without errors.

For a short time the old and the new site are both online with the same content. Each declares its own canonical
URL; the overlap ends with phase 4.

### Phase 4: removal from the plugin's repository

All by a session in `MrBogomips/filierai`, in one pull request:

1. Remove `site/` and `.github/workflows/pages.yml`.
2. In `.github/workflows/ci.yml`, remove the step that runs the site's helper tests, and the header comment that
   mentions the site.
3. In `AGENTS.md`: remove the row of `site/` and of `pages.yml` from the layout, the line on the site's commands,
   the section "Documentation site", the row of the published pages in "Working documents", and the exception for
   Italian pages in "Public repository"; in "Plugin manifest", "the site reads it from here" becomes a reference
   to this repository. Requirements no longer name pnpm.
4. In `README.md`: the documentation link and the link to the V1 case take the new address.
5. In `.claude-plugin/plugin.json`: `homepage` takes the new address. The manifest changes, so the new value
   reaches users with the plugin's next release.

Then:

6. (owner) Unpublish the Pages site of the plugin's repository, unless the fallback for the redirects is used.
7. (root) Update the links in the article that points to the FilierAI site.

### Phase 5: redirects

1. (root) Add the eighteen entries to the root site's `redirects.json` and publish; or (plugin) publish the stub
   pages, if the fallback is needed.
2. (here) Check each old URL: it answers, and lands on the right page.

Steps 6 of phase 4 and 1 of phase 5 are done together, so that the old URLs are unanswered for minutes, not days.

### Phase 6: content

The waves 1 and 2 of the [site structure](site-structure.md), in the work packages of the
[content outline](content-outline.md). Three of them wait for work outside this repository: the home page for
the platform's new components, the Hello World quickstart for an end-to-end run on a new project, and the
brownfield quickstart for its reference project. They do not depend on phases 4 and 5 and can start as soon as phase 3 is
done; the core concept pages can be drafted before it, since they need no build to be written.

## Version source

Today the `Version` component reads the plugin's manifest from the parent folder, and the publishing workflow runs
again when the manifest changes. Neither holds in a separate repository.

- **The pin.** One data file in this repository names the documented release: the version and the plugin's tag.
  `Version` reads it. A page never states the version by hand.
- **The check.** A test verifies that the tag exists in the plugin's repository and that the manifest at that tag
  carries the same version.
- **The update.** A scheduled workflow, which can also be started by hand, compares the pin with the plugin's
  latest release tag and opens a pull request that moves the pin. The pull request is where the reference pages
  are brought up to the new release: a new release of the plugin does not republish the site by itself.
- **Later: a drift check.** With the pin, CI can check the plugin out at the documented tag and compare what it
  ships (skill folders, station files, hook entries, the commands the tool lists) with what the reference pages
  list, and fail when a reference page misses an item. Planned with work package E.

This replaces the plugin's rule "the site reads the version from the manifest" with "the site pins a release and
is checked against it". No token across repositories is needed: the plugin's repository is public.

## CI

Three workflows, the first two modelled on the current `pages.yml`.

| Workflow | Runs on | Does |
|---|---|---|
| `ci.yml` | Pull requests | Install with the frozen lockfile; the tests; the build with its checks; the browser checks (accessibility and keyboard in the four themes), the previews check and the links check. No deployment |
| `pages.yml` | Pushes to `main`; by hand, with the option to update the platform's packages first | The same build and checks, then the deployment to GitHub Pages |
| `release-watch.yml` | A schedule; by hand | Opens the pull request that moves the version pin |

Common to all: Node 24 and pnpm 11 as today; the full history at checkout, which the pages' dates need; the
platform's packages read with the workflow's own token; no stored secret. The path filter of the current workflow
goes: in this repository every change concerns the site.

## Risks

| Risk | Answer |
|---|---|
| The root site cannot serve the old paths | The fallback: stubs from the plugin's repository. Verified before phase 4's step 6 |
| Pages are corrected in `site/` after the copy | The freeze in phase 2, step 1; the comparison with the page map |
| The registry changes and the old site rebuilds with new packages | The old site does not update its packages after phase 1 |
| The manifest's `homepage` points to the old address until the next plugin release | The redirects cover it |
| A reference page falls behind a release | The version pin's pull request, and later the drift check |

## Open choices

1. How long the redirects stay: this plan says at least a year.
