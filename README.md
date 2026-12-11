# Difka Fauzan — Portfolio

A responsive Software Engineering and UI/UX portfolio built with Next.js, JavaScript, React, Motion and Lucide.

**Live website:** https://zreecraft.github.io/my-portofolio/

## Tech stack

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Motion](https://img.shields.io/badge/Motion-FFF312?style=flat-square&logo=framer&logoColor=black)
![Lucide](https://img.shields.io/badge/Lucide-F56565?style=flat-square&logo=lucide&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=flat-square&logo=npm&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=github&logoColor=white)

- **Languages:** JavaScript (including JSX) and CSS
- **Framework and UI:** Next.js App Router and React
- **Animation and icons:** Motion and Lucide React
- **Build and hosting:** npm, Next.js static export, Git and GitHub Pages
- **Output:** HTML, CSS and JavaScript generated from the Next.js source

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
