# DESIGN.md — Single Source of Truth (`michaeltandeas.me`)

> **Locked Direction:** **Nocturne Editorial Folio** *(Awwwards-Grade Multi-Surface Art Direction)*
> **Feeling:** Quiet, tactile, fun, kinetic, and unmistakably bespoke — never plain `#000`/`#FFF`, never SaaS box-slop.
> **Influences (Distilled, Never Copied):** `ethiack.com` (precision + reactive canvas + progress thread), `griflan.com` (kinetic energy + velocity marquee), `finalfinal-beta.vercel.app` (sticky receding hero + rising rounded sheet + opposing scroll rail), `arcmarumo.com` (clean typographic poise + masked reveals + dotted leader lines), `huxleysaga.com` (transparent `mix-blend-mode: difference` navbar + cascading scroll cue + 4-corner hover brackets), `100yearsmonet.com` (fast rolling-odometer + soft-bloom entrance), and `adamperlis.com` (confident simplicity).
> **Status:** **Implemented & Live on `main`** (`https://michaeltandeas.me`, Stages 1–3 complete; temporary Stage 1 prototype `public/explore.html` removed).
> **Rule:** Every color, font, size, spacing token, layout rhythm, and interaction in `src/` MUST come from this file.

---

## 1. Bespoke Multi-Surface Palette (No Generic Light/Dark Flip)

Instead of diluting the visual identity across a generic stark white vs. stark black toggle, the site commits to **one cohesive, bespoke multi-surface palette** where full-bleed chapters alternate cleanly between **Velvet Obsidian**, **Warm Gallery Stone**, and **Smoked Plum**, unified by surgical editorial violet. (`/cv` still prints pure black-on-white via `@media print`.)

| Token | Hex / Value | Role | Contrast Notes |
|---|---|---|---|
| `--obsidian` | `#07060B` | Primary dark canvas (Hero, Selected Systems, Footer) | Base dark |
| `--obsidian-2` | `#100D17` | Showcase window frame & subtle elevated dark panel | Restrained tonal step |
| `--plum` | `#110A1F` | Smoked Plum Indie Game Theater chapter | Atmospheric game stage |
| `--stone` | `#EBE5D9` | Full-bleed Warm Gallery Stone chapters (`About`, `Info`) | Bespoke light editorial contrast |
| `--stone-2` | `#E0D8C8` | Portrait mat well & recessed stone tint | Warm paper depth |
| `--bone` | `#F5F0E7` | Primary ink on dark/plum surfaces (never harsh `#FFF`) | `17.2:1` AAA on `--obsidian` |
| `--ink` | `#0E0C15` | Primary ink on `--stone` surfaces (never harsh `#000`) | `15.4:1` AAA on `--stone` |
| `--muted-dark` | `#948CA8` | Secondary labels & metadata on dark/plum | `6.1:1` AA+ on `--obsidian` |
| `--muted-stone` | `#575066` | Secondary descriptions & labels on `--stone` | `6.5:1` AA+ on `--stone` |
| `--line-dark` | `rgba(245, 240, 231, 0.12)` | Hairlines on dark/plum surfaces | Architectural clarity |
| `--line-stone` | `rgba(14, 12, 21, 0.14)` | Hairlines & dotted leader lines on `--stone` | Editorial rule |
| `--violet` | `#A77DFF` | Core matte editorial violet (reactive fields, accents) | `6.9:1` on `--obsidian` |
| `--violet-bright` | `#CDB4FF` | High-contrast violet text, active markers, focus ring | `10.8:1` on `--obsidian` |
| `--violet-deep` | `#5A24D6` | Violet emphasis & links on `--stone` + marquee band | `6.8:1` on `--stone` |
| `--mint` | `#6EF2B8` | Live / Playable status dot (Google Play, Playable build) | Restrained signal only |

---

## 2. Typography System

### 2.1 Lean Google Fonts Load (8 Weight Slices, `display=swap`)
```html
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Syne:wght@700;800&display=swap" rel="stylesheet">
```

- **Monumental Display (`--font-display`):** `'Syne', sans-serif` (`700`, `800`) — sculptural hero wordmark, full-bleed chapter titles, project index titles, and closing footer CTA.
- **Editorial Italic Accent (`--font-serif`):** `'Instrument Serif', Georgia, serif` (`italic 400`) — used surgically for the entrance odometer numerals, marquee glyph separator, and 1 italic phrase inside the About manifesto.
- **Body & UI (`--font-sans`):** `'Inter Tight', -apple-system, BlinkMacSystemFont, sans-serif` (`400`, `500`, `600`) — crisp Swiss legibility for prose, buttons, and descriptions.
- **Technical Metadata (`--font-mono`):** `'JetBrains Mono', ui-monospace, monospace` (`400`, `500`) — navbar links, indices (`01`), versions (`v0.3.2`), platform/visibility stamps, and years (`tabular-nums`).

### 2.2 Fluid Type Scale
| Token | Size (`clamp`) | Line Height | Tracking | Font / Weight | Usage |
|---|---|---|---|---|---|
| `--text-hero` | `clamp(3.3rem, 13vw, 13.4rem)` | `0.85` | `-0.052em` | Syne `800` | Hero `MICHAEL / TANDEAS` |
| `--text-chapter` | `clamp(2.6rem, 7vw, 6.4rem)` | `0.89` | `-0.042em` | Syne `800` | `INDIE GAMES`, `SELECTED SYSTEMS` |
| `--text-h2` | `clamp(2rem, 3.8vw, 3.5rem)` | `0.95` | `-0.035em` | Syne `700`/`800` | Game titles, Ledger headings, Index rows |
| `--text-manifesto` | `clamp(1.5rem, 2.9vw, 2.75rem)` | `1.24` | `-0.025em` | Inter Tight `400` | Scroll-illuminated About manifesto |
| `--text-lead` | `clamp(1rem, 1.45vw, 1.25rem)` | `1.45` | `0` | Inter Tight `400` | Hero plain-English identity |
| `--text-body` | `1rem` (`16px`) | `1.65` | `0` | Inter Tight `400` | Descriptions, case-study prose |
| `--text-sm` | `0.875rem` (`14px`) | `1.54` | `0` | Inter Tight `400`/`500` | Timeline descriptions, buttons |
| `--text-meta` | `0.75rem` (`12px`) | `1.4` | `0.06em` | JetBrains Mono `400`/`500` | Nav, eyebrows, tech specs, years |

> **Legibility Floor:** Minimum readable copy/meta size is **`12px` (`0.75rem`)**. Never add fake decorative coordinate text or arbitrary year filler next to the hero wordmark.

---

## 3. Spacing, Framing & Responsive Rules

- **Full-Bleed Gutters:** `--gutter: clamp(20px, 3.4vw, 52px)` edge-to-edge (no narrow SaaS card wrapper constraining full-bleed chapters; prose reading columns stay capped at `52ch`–`62ch`, and `/cv` uses `max-w-[820px]`).
- **Chapter Vertical Rhythm:** `padding-block: clamp(78px, 11vw, 152px)`.
- **Portrait Frame (About):** Soft-rounded warm-matted frame (`border-radius: 26px` outer / `18px` inner, `12px` warm ivory mat, subtle warm tonal grading + soft bottom scrim with glass caption bar) — never a raw sharp white-wall cutout on stone.
- **Game Showcase Frames (`16:10`):** Rounded `18px` 3D-tilting real-media viewport (`perspective: 1100px`, smooth `rotateX`/`rotateY` + specular radial sheen + **Huxley-style 4-corner hover brackets** `┌ ┐ └ ┘`). Automatically renders real gameplay captures detected from `public/images/projects/<slug>/` via `virtual:project-media` (`cover.*` prioritized first), falling back cleanly to an atmospheric canvas backdrop until uploaded (zero 404 console requests).
- **Systems Showcase Panel:** Sticky rounded `20px` dark showcase card housing a clean `16:10` real-UI window frame (auto-detected from `public/images/projects/<slug>/` with clean media-slot fallback — no fake generated node diagrams).
- **Mobile (`375px`) Guarantees:**
  - Clean single-row navbar (`Michael Tandeas` + `Games` · `Systems` · `CV ↗`, `min-h-[44px]` touch targets).
  - Pure `MICHAEL / TANDEAS` + plain-English identity + `Scroll` cue firmly above the fold.
  - All split grids collapse cleanly to 1 column with generous breathing room; game frames stack cleanly above text.

---

## 4. Navigation, Entrance & Interactive Craft

### 4.1 Ultra-Clean Floating Navbar
- Fixed transparent bar with `mix-blend-mode: difference` and pure `#FFFFFF` ink so it auto-adapts across Obsidian, Warm Stone, and Smoked Plum without a heavy pill container or glass bar.
- Left: `Michael Tandeas` (`@AquaGecko` brand mark dot). Right: concise links (`About`, `Games`, `Systems`, `Info`, `CV ↗`) with **alphabet character-scramble decode on hover** (`22ms` ticks) and a subtle active section dot.
- Single `2px` violet scroll-progress hairline pinned cleanly to `top: 0`.

### 4.2 Fast Lightweight Entrance Curtain (`~1.15s`, Click / Escape to Skip)
- Runs once per session on `/` (or via subtle `Replay Intro` link in footer; completely bypassed on deep links and under `prefers-reduced-motion: reduce`).
- Vertically rolling digit odometer reels (`00 → 100`) in `Instrument Serif` with a soft blurred violet bloom echo (`100yearsmonet.com` technique), de-blurring wordmark, and **5 staggered vertical obsidian blinds** wiping open cleanly (`scaleY(1 → 0)`, `pointer-events: none` during exit) straight into the hero line-mask reveal.

### 4.3 Pointer Craft — Reactive Surfaces (ZERO Floating Cursor Bubble)
- **No circle, ring, or floating pill around the mouse pointer.** Native OS cursor stays completely crisp and unobstructed.
- Instead, the **backgrounds and surfaces themselves respond** smoothly to pointer movement:
  - **Hero:** Live 60fps **warping architectural mesh `<canvas>`** that subtly bends around the cursor, illuminates vertex intersections in violet, and fires an **expanding shockwave ripple on click** + subtle individual kinetic letter lift on `MICHAEL TANDEAS`.
  - **Warm Stone (`About` & `Info`):** Subtle ambient violet-paper light wash gliding over a fine dot-paper surface under the cursor.
  - **Smoked Plum (`Games`) & Obsidian (`Systems`):** Subtle reactive ambient radial light behind each chapter + 3D perspective tilt + 4-corner hover brackets on game frames.

### 4.4 Scroll Choreography (Lightweight GPU Transforms, Zero Scroll-Jacking)
- **Hero → About Curtain Handoff:** Sticky hero gently scales down (`1 → 0.935`) and dims (`1 → 0.4`) while the Warm Stone sheet glides smoothly over it with dynamic top corners flattening (`38px → 0px`).
- **Velocity-Reactive Marquee Ribbon:** Continuous horizontal ticker at the top of the rising sheet that subtly accelerates with scroll velocity and pauses on hover.
- **About Manifesto Scroll Highlight:** Phrase-by-phrase illumination from muted 22% stone ink to 100% obsidian ink as the user scrolls past, paired with opposing horizontal kinetic rail typography (`BUILD · TINKER` / `PLAY · SHIP`) and subtle portrait parallax.
- **Expanding Leader Lines (`Things I've Done`):** Dotted leader lines animate `scaleX(0 → 1)` when entering view.

---

## 5. Page Architecture, Data Model & Routing (Implemented)

### 5.1 Zero-Dependency SPA Router + GitHub Pages Fallback
- Lightweight History API router (`src/lib/router.tsx`) with React `flushSync` + progressive `document.startViewTransition` support (disabled under `prefers-reduced-motion`).
- `public/404.html` encodes unknown/deep paths for GitHub Pages (`/?__spa=...`) and `index.html` restores them cleanly before React mounts so refreshing `/projects/sect-ascendant` or `/cv` on `https://michaeltandeas.me` always works, while genuine missing slugs render the custom in-app 404 page.

### 5.2 Unified Data Model (`src/data/`) — Zero Private 404s
- Strict TypeScript discriminated union: `visibility: 'public' | 'private'`.
- When `visibility === 'private'`, **`githubUrl` is disallowed at the type level** — private repos (`sect-ascendant`, `what-was-forgotten`, `momo`, `snapbudget`, `aws-sokrates-agentic-ai`, `abmas`) can never emit broken 404 GitHub links and display a clean `Private Source` indicator instead.
- All copy strictly sourced from [CONTENT.md](CONTENT.md) (including **8GB Debian home server** for Momo, SnapBudget's live Google Play link, GSA Instagram announcement link, and zero confidential UKRIDA research details).

### 5.3 Routes
1. **`/` (Homepage):** Hero (Warping Mesh) → Rising Warm Stone Sheet (Velocity Marquee + About + Now) → Smoked Plum Indie Game Theater (*Sect Ascendant `v0.3.2`*, *What Was Forgotten `Playable`*, Studio Channels Coming Soon) → Obsidian Selected Systems Index (*Momo*, *SnapBudget*, *AWS Sokrates AI*, *ABMAS*) → Warm Stone Ledger (*Things I've Done* + *What I Do & Own*) → Monumental Closing Footer.
2. **`/projects/:slug` (Game & Systems Showcase Pages):** Full narrative showcase with auto-detected media gallery (`public/images/projects/<slug>/`), status/platform/visibility stamps, *Why I made it*, *My part*, *Hardest problem & how I solved it* (hidden cleanly when empty), tools list, live external links (`Google Play` for SnapBudget), and clean `itch.io` + game promo social slots (`Twitter/X`, `YouTube`, `Instagram` — `Coming Soon` while `TODO`).
3. **`/cv` (Dedicated Printable CV):** Clean editorial paper layout (`max-w-[820px]`) with 1-click **"Print / Save PDF"** button and dedicated `@media print` stylesheet (pure `#111` ink on `#fff` paper, hides navbar/footer/grain/controls, `@page { size: A4; margin: 14mm; }`, per-entry page-break guards, zero private address/ID/DOB).
4. **`*` (Custom 404 Page):** Clean editorial 404 screen with direct return links to `/` and `/cv`.

---

## 6. Performance, Hosting & Anti-Slop Guardrails (Verified)

- **Hosting:** Always stays on **GitHub Pages + Cloudflare (`michaeltandeas.me`)** via `.github/workflows/deploy.yml`. Never migrate this static site onto `aqua-server`.
- **Bundle Discipline:** `framer-motion` removed; pure CSS + lightweight Canvas/RAF keeps production output lean (**`303.79 KB` / `92.46 KB` gzip JS** vs. old `422 KB` / `129.5 KB` gzip, plus **`39.91 KB` / `9.32 KB` gzip CSS**).
- **Assets:** `public/profile.webp` (`768×1024`, **`37 KB`** vs `255 KB` JPEG) served via `<picture>` with explicit `width`/`height`; unused `public/nature.jpg` (`521 KB`) and temporary `public/explore.html` deleted; `vite.config.ts` `virtual:project-media` prevents 404 image requests when media folders are empty.
- **Accessibility:** Skip-to-content link, `:focus-visible` `2px` ring using `--violet-bright`, `focus-within` corner brackets, semantic `h1 → h2 → h3` landmarks, `aria-live="polite"` copy confirmation, full `prefers-reduced-motion: reduce` bypass for loader, canvas loops, marquee, and transitions.
- **Anti-Slop Checklist:** Zero cursor bubbles, zero neon purple outer glows, zero identical rounded-card grids, zero emoji-as-icons, zero skill percentage bars, zero private GitHub 404 links, zero fake metrics or fabricated quotes.
