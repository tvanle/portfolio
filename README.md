# Trong Le — Playable Ads Portfolio

Live: https://tvanle.github.io/portfolio/

Vite + Three.js + GSAP + Lenis. Playables shipped for Voodoo, Rollic, Funtap, Lihuhu and MobGame — playable right in the page.

- 20k-particle WebGL field that morphs per section and reacts to the mouse
- Publisher wall → per-publisher blocks → phone cards; tap one to run the **real ad build** in a 3D phone modal
- Gamified: achievements + XP HUD, Konami code (↑↑↓↓←→←→BA) rainbow mode, tap bursts, synthesized SFX (toggle)
- Custom cursor, magnetic buttons, hero letters that react to the cursor, text scramble, scroll-driven reveals

## Edit content
`src/data.js` — profile, contacts, partners and their games, skills, achievements.
Builds live in `public/play/<slug>/index.html`, screenshots in `public/thumbs/<slug>.jpg`.

## Run
```bash
npm install
npm run dev
npm run build
```
Pushing to `main` deploys to GitHub Pages.
