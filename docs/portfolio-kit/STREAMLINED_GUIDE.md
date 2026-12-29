# Streamlined Portfolio Rebuild Guide (3 Stages)

> **Status:** Stages 1–3 complete and live on `main` at `https://michaeltandeas.me`. Remaining `TODO` items (game screenshots, `itch.io`/promo links, ABMAS live URL) are tracked in [`CONTENT.md`](../../CONTENT.md) and [`README.md`](../../README.md).

This is an upgraded, leaner version of Claude's 7-stage kit (preserved in `claude-reference/` for reference).
Open `/home/aqua/Projects/AquaGecko-M.github.io` directly in Antigravity so the portfolio's `AGENTS.md` loads cleanly.

## Before You Start (2 minutes)
1. Fill in the 5 short blanks in [`BRIEF.md`](../../BRIEF.md).
2. Glance through [`CONTENT.md`](../../CONTENT.md) and drop any game screenshots into `public/images/projects/` (or leave as `TODO` placeholders for now and swap in later).
3. Create a redesign branch:
   ```bash
   git checkout -b redesign
   ```

---

## Stage 1 — Audit + 3 Visual Directions
Prompt to run in a fresh conversation opened on `AquaGecko-M.github.io`:
> Read `AGENTS.md`, `BRIEF.md`, and `CONTENT.md`. Audit the current site (`src/`) at 375px and 1440px, list the top concrete problems (including private 404 GitHub links), and propose 3 genuinely distinct visual directions (different layouts, typography, palettes, and one signature interaction each — not the same layout recolored) as previewable routes or mockups. Wait for me to pick one, then write `DESIGN.md`.

**Move on when:** You picked the direction that feels unmistakably *you*, and `DESIGN.md` is saved.

---

## Stage 2 — Foundation, Project/Game Showcases & Print CV
Prompt:
> Follow `DESIGN.md` and `CONTENT.md`. Build:
> 1. Clean design tokens, typography, shared header/footer, and the homepage (no heavy animation yet — must look sharp standing still).
> 2. Unified data model in `src/data/` supporting `visibility: 'public' | 'private'` so private projects never emit broken GitHub links.
> 3. Dedicated Project & Game Showcase detail pages (`/projects/:slug`) featuring **Sect Ascendant** (in progress `v0.3.2`) and **What Was Forgotten** (playable), with clean slots for **itch.io** downloads, screenshots/GIFs, and your dedicated game promo socials (Twitter/X, YouTube, Instagram).
> 4. Dedicated CV page with clean `@media print` stylesheet and PDF print/download.
> 5. 404 page.

**Move on when:** All real content renders cleanly on both desktop and mobile with zero broken links.

---

## Stage 3 — Purposeful Motion, Mobile Polish & Deploy
Prompt:
> Add subtle CSS + View Transitions API navigation and the single signature interaction from `DESIGN.md` (respecting `prefers-reduced-motion`; remove Framer Motion if unused to shrink bundle size). Optimize images (WebP + explicit width/height), verify keyboard focus, contrast, meta/OG tags, favicon, and Lighthouse mobile 90+. Merge `redesign` into `main` to deploy automatically via `.github/workflows/deploy.yml` to `https://michaeltandeas.me`.
