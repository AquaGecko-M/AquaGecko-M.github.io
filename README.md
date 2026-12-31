# michaeltandeas.me — Portfolio & Indie Game Showcase Hub

Personal developer portfolio, indie game showcase hub, and printable CV for **Michael Tandeas (`@AquaGecko`)**, hosted on GitHub Pages behind Cloudflare DNS at **[https://michaeltandeas.me](https://michaeltandeas.me)**.

## Stack & Architecture
- **Frontend:** React 19, TypeScript, Tailwind CSS, Vite 6, `lucide-react` (zero heavy animation libraries; CSS transitions, lightweight Canvas/RAF, and View Transitions API).
- **Routing:** Zero-dependency History API router (`src/lib/router.tsx`) with GitHub Pages SPA deep-link fallback (`public/404.html` + `index.html`).
  - `/` — Multi-surface homepage (Velvet Obsidian, Warm Gallery Stone, Smoked Plum)
  - `/projects/:slug` — Dedicated game showcases & private-source case studies
  - `/cv` — Interview-safe CV with 1-click **Print / Save PDF** (`@media print` A4 stylesheet)
  - `*` — Custom 404 page
- **Hosting & Deploy:** Automatic GitHub Actions deployment via `.github/workflows/deploy.yml` on push to `main` (`CNAME` = `michaeltandeas.me`).

## Local Development
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc && vite build -> dist/
npm run preview   # preview production build locally
```

## Adding Real Game & Project Media (Zero Code Edits)
`vite.config.ts` (`virtual:project-media`) automatically scans `public/images/projects/<slug>/` during both `npm run dev` (live-watched) and `npm run build`:

1. Drop `.webp`, `.png`, `.jpg`, `.gif`, `.avif` stills and an optional `gameplay.mp4` / `.webm` clip into the matching folder:
   - `public/images/projects/sect-ascendant/` *(populated with live Godot 4.8 gameplay clip & stills)*
   - `public/images/projects/what-was-forgotten/` *(populated with live GameMaker gameplay clip & non-spoiler stills)*
   - `public/images/projects/momo/` *(sanitized UI shots only — never include secrets or private data)*
   - `public/images/projects/snapbudget/`
   - `public/images/projects/aws-sokrates-agentic-ai/`
   - `public/images/projects/abmas/`
2. Name the main hero capture `cover.webp` (or `cover.png`) and the main clip `gameplay.mp4`; additional stills automatically populate the interactive filmstrip and native `<dialog>` lightbox.
3. Commit and push to `main` to deploy automatically.

## Game Builds Hosting (`games.michaeltandeas.me`)
Playable builds (`SectAscendant-v0.3.2-Android.apk`, `WhatWasForgotten-v1.0-Windows.zip`, `WhatWasForgotten-v1.0-Android.apk`) are served directly from `aqua-server` (`games-cdn` nginx container behind Cloudflare Named Tunnel at `https://games.michaeltandeas.me/files/...`) while keeping the static portfolio hub on GitHub Pages for 99.99% uptime.

## Adding Pending External Links (`itch.io`, ABMAS Live URL)
Update both `CONTENT.md` (source of truth) and the corresponding data files:
- `src/data/profile.ts` — `STUDIO_CHANNELS` (`AquaGecko Studio` YouTube, X, Instagram, and TikTok are live; add `itch` once published).
- `src/data/projects.ts` — `promoChannels` inherit from `STUDIO_CHANNELS`; add `liveUrl` / `liveLabel` for ABMAS once launched.

## Project Documentation
- [DESIGN.md](DESIGN.md) — Locked **Nocturne Editorial Folio** visual, typography, spacing, and motion system.
- [CONTENT.md](CONTENT.md) — Verified content source of truth.
- [AGENTS.md](AGENTS.md) — Repo guardrails, hosting rules, and private-source zero-404 rules.
- [BRIEF.md](BRIEF.md) — Original design direction brief.