# Opol Tourism

Astro website for the Municipality of Opol, Misamis Oriental.

## Development

Requirements: Node.js 22 or newer.

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The `predev` and `prebuild` lifecycle scripts copy supported original assets
from `sources/` into `public/sources/` before Astro runs. This keeps the
original uploads in one place while making them available to Astro both locally
and in GitHub Actions. Generated copies in `public/sources/` are ignored by Git.

The GitHub Pages deployment is configured for
`https://purads.github.io/opol-tourism/`.
