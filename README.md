# Shani Yadav — Portfolio

Personal portfolio. React + TypeScript + Vite, no UI libraries.

- Light / dark theme (remembers choice, follows system by default)
- Scroll-reveal animations, respects `prefers-reduced-motion`
- Fully responsive

## Edit content

Everything (bio, experience, projects, skills, links) lives in [`src/data.ts`](src/data.ts).
Photo and résumé go in `public/`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`
(enable it once: repo **Settings → Pages → Source: GitHub Actions**).
