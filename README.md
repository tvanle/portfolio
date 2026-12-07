# Portfolio — Lê Văn Trọng

Personal portfolio for a playable ads & game developer. Vite + Three.js + GSAP + Lenis.

- 20k-particle WebGL field that morphs between shapes as you scroll (sphere → torus knot → galaxy → cube → play button) and reacts to the mouse
- GSAP ScrollTrigger: pinned horizontal project gallery, word-by-word text reveal, counters, XP bars
- Custom cursor, magnetic buttons, 3D tilt cards, text scramble, loader intro

## Edit content
Everything (name, projects, stats, skills, links) lives in `src/data.js`.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
