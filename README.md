# Difka Fauzan — Portfolio

A responsive Software Engineering and UI/UX portfolio built with Next.js, JavaScript, React, Motion and Lucide.

**Live website:** https://zreecraft.github.io/my-portofolio/

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Project structure

- `app/` — Next.js App Router pages, layout and styles
- `components/` — interactive components and project case studies
- `scripts/` — development and asset preparation
- `public/` — CV and static assets
- `next.config.mjs` — configuration for static export

## Build and deployment

```sh
GITHUB_PAGES=true npm run build
```

The static export is generated in `out/` with the `/my-portofolio` base path. GitHub Pages currently serves the generated files at the root of `main` (including `index.html`, `_next/`, and `images/`). These are build artifacts, not the editable application. They are marked as generated in `.gitattributes`. The `gh-pages` branch preserves a copy of the published export; switch the repository Pages source to that branch before removing the generated files from `main`. Keep `.nojekyll` in the deployment root.
