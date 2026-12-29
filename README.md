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

## Adding Real Game & Project Screenshots (Zero Code Edits)
`vite.config.ts` (`virtual:project-media`) automatically scans `public/images/projects/<slug>/` during both `npm run dev` (live-watched) and `npm run build`:

1. Drop `.webp`, `.png`, `.jpg`, `.gif`, or `.avif` captures into the matching folder:
   - `public/images/projects/sect-ascendant/`
   - `public/images/projects/what-was-forgotten/`
   - `public/images/projects/momo/` *(sanitized UI shots only — never include secrets or private data)*
   - `public/images/projects/snapbudget/`
   - `public/images/projects/aws-sokrates-agentic-ai/`
   - `public/images/projects/abmas/`
2. Name the main hero capture `cover.webp` (or `cover.png`) to prioritize it as the cover image; additional files automatically populate the `/projects/:slug` gallery.
3. Commit and push to `main` to deploy automatically.

## Adding Pending External Links (`itch.io`, Game Socials, ABMAS Live URL)
Update both `CONTENT.md` (source of truth) and the corresponding data files:
- `src/data/projects.ts` — `promoChannels` (`itch`, `youtube`, `x`, `instagram`) for games, and `liveUrl` / `liveLabel` for ABMAS once launched.
- `src/data/profile.ts` — `STUDIO_CHANNELS` once the indie studio name and promo accounts are finalized.

## Project Documentation
- [DESIGN.md](DESIGN.md) — Locked **Nocturne Editorial Folio** visual, typography, spacing, and motion system.
- [CONTENT.md](CONTENT.md) — Verified content source of truth.
- [AGENTS.md](AGENTS.md) — Repo guardrails, hosting rules, and private-source zero-404 rules.
- [BRIEF.md](BRIEF.md) — Original design direction brief.