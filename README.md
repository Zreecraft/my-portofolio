# Difka Fauzan — Portfolio v2

A software engineering and UI/UX portfolio built with Next.js, TypeScript, Motion and Lucide. The original static site and assets are retained on this branch; the new website is generated in `out/`.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Verify using `npm run build` and `npm run typecheck`.

## GitHub Pages

Run `GITHUB_PAGES=true npm run build` to generate a static export with the `/my-portofolio` base path. To publish after review, configure GitHub Pages to deploy the contents of `out/` using a Pages workflow (or publish the generated folder to a deployment branch with a `.nojekyll` file). This branch does not change the existing live site.

Project data lives in `components/projects.ts`. Internship preview illustrations are not real screenshots. The interactive lanyard is an original SVG/CSS/Motion spring implementation, not the React Bits 3D component. Project descriptions describe repository scope; confirm individual contributions and permissions to share internship work before publishing. No CV download is included until a current CV is supplied.
