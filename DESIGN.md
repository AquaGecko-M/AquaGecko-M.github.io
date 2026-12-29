# DESIGN.md — Single Source of Truth (`michaeltandeas.me`)

> **Direction:** Quiet, tactile, high-craft portfolio & indie game hub — inspired by the technical restraint of `ethiack.com` and the editorial clarity of `griflan.com`.
> **Theme Support:** Both **Dark (Obsidian + Violet)** and **Light (Warm Paper + Deep Plum)** modes via `<meta name="color-scheme" content="dark light">`, CSS tokens in `src/index.css`, pre-paint init in `index.html`, and a tactile theme toggle in the navbar.

---

## 1. Color Tokens

| Token | Dark (Default) | Light | Role |
|---|---|---|---|
| `--bg` | `#09090e` | `#f6f4ef` | Page canvas |
| `--surface` | `#111119` | `#ffffff` | Cards & panels |
| `--surface-2` | `#171722` | `#ece8df` | Recessed wells & media pedestals |
| `--fg` | `#f3f2f7` | `#121118` | Primary ink |
| `--muted` | `#9a98ab` | `#575468` | Secondary copy & labels |
| `--line` | `rgba(243,242,247,0.09)` | `rgba(18,17,24,0.10)` | Structural hairlines |
| `--accent` | `#9b7bff` | `#5b21b6` | Primary violet accent |
| `--live` | `#34d399` | `#059669` | Live / Playable signal dot |

---

## 2. Typography

- **Display / Headings (`--font-display`):** `Plus Jakarta Sans` (`600, 700, 800`) — tight, unclipped geometric headings across desktop and mobile.
- **Body (`--font-sans`):** `Inter` (`400, 500, 600`) — crisp, readable prose.
- **Technical Metadata (`--font-mono`):** `JetBrains Mono` (`400, 500`) — versions, file sizes, platforms, and dates.

---

## 3. Core Components & Guardrails

- **Contained Floating Pill Navbar (`Navbar.tsx`):** Frosted translucent pill with `1px` border so scrolled content never collides with navigation links, paired with a compact Sun/Moon theme toggle.
- **Interactive Game Showcase Stage (`GameShowcaseStage.tsx`):** Matte media pedestal with 100% unobstructed 16:9 gameplay video + stills, a dedicated caption & `Pause`/`Play` + `Expand` bar below the viewport, a flush edge-to-edge thumbnail grid, off-screen auto-pause via `IntersectionObserver`, and a native `<dialog closedby="any">` fullscreen lightbox (with Safari click-outside fallback and keyboard arrow navigation).
- **Direct Playable Builds:** Hosted on `aqua-server` behind `https://games.michaeltandeas.me/files/...` while the static portfolio stays on GitHub Pages (`michaeltandeas.me`).
- **Private Source Guardrail:** `visibility: 'private'` disallows `githubUrl` at compile time (`src/data/types.ts`) — zero 404 private repo links.
- **Print CV (`/cv`):** Dedicated `@media print` A4 stylesheet printing pure `#111` ink on `#fff` paper.
- **Motion Discipline:** No fake preloaders, no scroll-jacking, no marquee tickers, no scramble text, no cursor spotlights; spatial motion opts in via `@media (prefers-reduced-motion: no-preference)`.
