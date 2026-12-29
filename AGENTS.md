# AGENTS.md — Personal Portfolio & Game Showcase Hub (`michaeltandeas.me`)

This repository builds and deploys Michael Tandeas's personal developer & indie game showcase hub at `https://michaeltandeas.me`.

## Hosting & Infrastructure Truth
- **Live Hosting:** GitHub Pages via `.github/workflows/deploy.yml` behind Cloudflare DNS (`CNAME` = `michaeltandeas.me`).
- **Keep It on GitHub Pages:** Do NOT migrate this static site onto the 2GB home server (`aqua-server`). GitHub Pages + Cloudflare guarantees 99.99% uptime for recruiters and game visitors even when home hardware/Wi-Fi reboots. (`aqua-server` stays reserved for dynamic services `momo.michaeltandeas.me` and `workspace.michaeltandeas.me`.)
- **Isolation:** This repo is **PUBLIC**. Never copy `.env`, API keys, personal home addresses, clinical datasets, or Momo's private config into this repository.

## Private Source & Game Showcase Rules (CRITICAL)
- **Zero 404 Links:** NEVER render a GitHub repository link for a private repo (`sect-ascendant`, `GameProject_WWF`, `assistant`, `SnapBudget`, `Hackhathon-2026-Aws-Sokrates-Binus`, `clipper-agent`).
- **Show the Craft, Not Private Code:** For private projects and games, build rich **Showcase / Case Study pages** featuring screenshots/GIFs, architecture/mechanics highlights, devlog status (`Playable` / `In Progress`), and a clean `Private Source` indicator.
- **Game Distribution & Socials:** Games (**What Was Forgotten**, **Sect Ascendant**) distribute builds via **itch.io** and link to the dedicated game promo social accounts (**Twitter/X**, **YouTube**, **Instagram**) once populated in `CONTENT.md`.

## Workflow Rules
- Read `BRIEF.md`, `CONTENT.md`, and `DESIGN.md` (once created) before editing UI.
- Plan before editing; wait for approval on visual direction and major page changes.
- Use ONLY real facts from `CONTENT.md`. If a screenshot, itch.io URL, or social handle is missing, leave a clear `TODO` placeholder and ask — never fabricate metrics, quotes, or links.
- Keep stack light: React 19 + TypeScript + Tailwind + Vite (already installed). Prefer CSS transitions and the View Transitions API over stacking heavy animation libraries (do NOT install GSAP alongside Framer Motion; consider dropping Framer Motion if CSS covers it cleanly).
- After editing, run `npm run build` and verify in a real browser at both `375px` (mobile) and `1440px` (desktop).

## Design & Motion Craft
- `DESIGN.md` is the single source of truth for color, typography, and spacing — no one-off arbitrary values.
- Color & vibe: **quiet, tactile, fun**, supporting both **Light and Dark** modes. Black + refined violet/plum accents are welcome when kept matte, high-contrast, and restrained — avoid generic loud neon cyan/purple glow gradients, glassmorphism everywhere, grids of identical rounded cards, emoji-as-icons, skill percentage bars, `"Hi, I'm X, a passionate developer"`, and fade-up scroll animations on every section.
- One memorable signature element per page; everything else stays calm, scannable, and crisp.
- Motion must clarify navigation or state changes, animate only `transform`/`opacity`, respect `prefers-reduced-motion`, and never block content with intro loaders or scroll hijacking.
