<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://html2rss.github.io/brand/wordmark-on-dark.svg">
  <img alt="html2rss" src="https://html2rss.github.io/brand/wordmark-on-light.svg" height="48">
</picture>

# html2rss.github.io

Source of the [html2rss documentation site](https://html2rss.github.io): guides, reference pages and the Feed Directory
browser. Built with Astro and Starlight.

## Quick start

You need Node.js.

```bash
make setup
make dev
```

`make dev` serves the site locally. The Feed Directory reads its data from a running `html2rss-web` instance
(`GET /api/v1/configs`). To test it, run an instance and point the directory at it.

## Commands

- `make setup`: install npm dependencies
- `make dev`: start the dev server
- `make build`: build for production
- `make preview`: preview the production build
- `make check`: lint and unit tests
- `make lintfix`: fix formatting

## Documentation

- [What html2rss handles](https://html2rss.github.io/#what-it-handles)
- [Getting Started](https://html2rss.github.io/getting-started/)
- [Contributing](https://html2rss.github.io/get-involved/contributing/)
- Repo rules for agents and contributors: [AGENTS.md](AGENTS.md)

## Contributing

Before a pull request, run `make check` and `make build`. Questions go to
[GitHub Discussions](https://github.com/orgs/html2rss/discussions).
