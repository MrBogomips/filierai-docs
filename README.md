# filierai-docs

The public site of [FilierAI](https://github.com/MrBogomips/filierai), a Claude Code plugin that designs and
maintains the engineering harness of a software project. The site is in English (at the root) and Italian (under
`it/`), and documents the plugin's latest release only.

It is an Astro site on Starlight, themed and checked by the MrBogomips site platform, which gives it its look, its
address, its languages and its gates.

## Status

The site's sources moved here from the plugin's repository. Its new address is
<https://mrbogomips.github.io/filierai-docs/>; until the move is complete the published site is still at
<https://mrbogomips.github.io/filierai/>. The [migration plan](docs/design/migration-plan.md) has the steps.

## Build and preview

Requirements: Node 24 and pnpm 11.

```sh
pnpm install
pnpm test
pnpm build
pnpm preview                # http://localhost:4321/filierai-docs/
```

The platform's packages are private on GitHub Packages: only maintainers with access to them can build the site
locally. Anyone can propose a change to a page through a pull request; `AGENTS.md` has the rules for writing one.

## Design

| Document | What it holds |
|---|---|
| [Site structure](docs/design/site-structure.md) | The sections, the navigation, the URL scheme and the list of pages |
| [Content outline](docs/design/content-outline.md) | Each page: purpose, reader, content, diagrams and use cases |
| [Page map](docs/design/page-map.md) | Where each page of the old site went, and the redirects |
| [Home page mock-ups](docs/design/mocks/) | The proposals for the home page, as static pages to open in a browser |
| [Migration plan](docs/design/migration-plan.md) | The public URL, the registration on the site platform, the removal of the old site and CI |

## License

[MIT](LICENSE)
