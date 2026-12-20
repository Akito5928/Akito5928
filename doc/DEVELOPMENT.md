# Development

## Requirements

- Node.js 24
- npm

## Commands

```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

The project is an Astro static site. The repository root is the Astro project root.

## Workflow

- Commit directly to `main`.
- GitHub Actions validates and builds every push to `main`.
- A successful build is deployed to GitHub Pages.
- Do not commit `node_modules/`, `.astro/`, or `dist/`.
