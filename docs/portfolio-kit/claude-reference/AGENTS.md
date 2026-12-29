# Project rules

This is my personal hub: who I am, what I've made, and my CV. It runs on an old laptop at home.

## Always
- Read BRIEF.md, CONTENT.md, and DESIGN.md (if present) before changing UI.
- Work only on the current stage. Plan first, then wait for my approval before editing files.
- Use real content from CONTENT.md. If something is missing, write TODO and ask. Never invent projects, skills, numbers, or quotes.
- Keep the existing stack unless you can show a concrete reason to change it, and ask first.
- Keep it light: static output preferred, few dependencies, weak server.
- Do not touch server config, other hosted services, or secrets unless the stage says so.
- After editing, run the build, open the page in the browser, check 375px and 1440px widths, and report what you actually saw.

## Design
- DESIGN.md is the source of truth for color, type, and spacing. No one-off values.
- Avoid: purple/blue gradients, glassmorphism by default, rows of identical rounded cards, emoji as icons, skill percentage bars, "Hi, I'm X, a passionate developer", fade-up on every section.
- One memorable element per page. Everything else stays quiet.

## Motion
- Motion must explain something: where I went, what changed, what is clickable.
- CSS first, View Transitions API for page changes, GSAP only for what CSS can't do.
- Animate transform and opacity. No scroll hijacking. No intro loader.
- Respect prefers-reduced-motion. Content must be readable if JavaScript fails.
