# CONTENT.md — Verified Content Source of Truth
# Only facts written here go onto michaeltandeas.me.
# Items marked TODO stay hidden or clean placeholders until filled in.

## Me
- **Name:** Michael Tandeas (Preferred: Michael / Handle: AquaGecko)
- **Headline / Plain-English Identity:** Informatics student, computer & AI tinkerer, and hobbyist indie game maker.
- **About (Michael's real voice):**
  I'm an Informatics student in Jakarta who loves diving deep into whatever new idea catches my interest. I'm the type of person who enjoys piecing together what's already out there—combining available tools, engines, and AI—to shape something that's truly mine. Most of my free time goes into tinkering with computers and Linux setups, experimenting with AI workflows, and making indie games as a hobbyist.
- **Location:** Jakarta, Indonesia
- **Public Contact:**
  - Email: `tandeasmichael@gmail.com`
  - GitHub: `https://github.com/AquaGecko-M`
  - LinkedIn: `https://www.linkedin.com/in/michael-tandeas-1a4198326/`
  - Google Student Ambassador Post: `https://www.instagram.com/p/DeBLYa0k8Z6/`
  - Website: `https://michaeltandeas.me`

---

## Now (What I'm Working On Right Now)
- Continuing active development on **Sect Ascendant** (`v0.3.2` — Godot 4 cultivation RPG with offline Mandarin speech practice).
- Planning to explore making a **Roblox game** once *Sect Ascendant* wraps up.
- Always tinkering with Linux systems, home servers, and personal AI tooling (**Momo**).

---

## Dedicated Indie Game Channels — AquaGecko Studio
- **Studio Name:** `AquaGecko Studio`
- **Studio Email:** `aquageckostudio@gmail.com`
- **YouTube:** `https://www.youtube.com/@AquaGeckoStudio`
- **Twitter / X:** `https://x.com/aquageckostudio`
- **Instagram:** `https://www.instagram.com/aquageckostudio/`
- **TikTok:** `https://www.tiktok.com/@aquagecko.studio`
- **itch.io:** `TODO`

---

## Featured Indie Games (Source Code Private — Showcase Pages + Mobile/PC Downloads via itch.io)

### 1. Sect Ascendant
- **Slug:** `sect-ascendant`
- **Category:** Indie Game
- **Status:** In Progress (`v0.3.2`)
- **Platforms:** Android (Mobile APK) & Desktop
- **Source Visibility:** Private (DO NOT link GitHub repo)
- **What it is (one sentence):** A xianxia (immortal cultivation) sect-master game blending multi-squad idle progression, Soul Knight-style active combat, and spoken Mandarin learning (HSK 1–6) across 10 cultivation realms and 100 trials.
- **Why I made it:** Wanted an idle-plus-active cultivation RPG that weaves daily spoken Mandarin practice directly into gameplay (like "Chant to Temper" furnace crafting and a global SM-2 Scripture Pool).
- **My part:** Solo hobbyist creator — game & systems design, progression pacing, art curation & pixelation direction, Godot 4.8 project direction, and offline Mandarin speech integration (AI-assisted implementation).
- **Hardest problem & how I solved it:** Getting accurate offline Mandarin speech recognition and TTS working inside a mobile Godot 4 APK without cloud latency — integrated Sherpa-ONNX offline STT/TTS via a JNISingleton bridge with phonetic near-match grading and mic calibration.
- **Tools:** Godot 4.8, Sherpa-ONNX (offline Mandarin STT/TTS), Python tooling, Android export
- **Links:**
  - Direct Download (Android APK `v0.3.2`, 387 MB): `https://games.michaeltandeas.me/files/sect-ascendant/SectAscendant-v0.3.2-Android.apk`
  - Devlog / Promo (AquaGecko Studio): YouTube (`https://www.youtube.com/@AquaGeckoStudio`), X (`https://x.com/aquageckostudio`), Instagram (`https://www.instagram.com/aquageckostudio/`), TikTok (`https://www.tiktok.com/@aquagecko.studio`), itch.io (`TODO`)
- **Screenshots & Gameplay Clip:** Populated in `public/images/projects/sect-ascendant/` (`gameplay.mp4`, `cover.webp`, `01-courtyard.webp`, `02-boss-phase2.webp`, `03-realm-map.webp`, `04-codex-bestiary.webp`)

### 2. What Was Forgotten
- **Slug:** `what-was-forgotten`
- **Category:** Indie Game
- **Status:** Playable / Near-Complete
- **Platforms:** Android (Mobile Port) & Desktop
- **Source Visibility:** Private (DO NOT link GitHub repo)
- **What it is (one sentence):** An atmospheric 2D narrative adventure game with handcrafted environments, puzzles, and platformer mechanics built in GameMaker Studio.
- **Why I made it:** An indie game passion project exploring 2D atmosphere, narrative pacing, puzzles, and visual storytelling.
- **My part:** Storyboarding, puzzle design, drawing most of the tile sprites and backgrounds, plus collaborative gameplay integration in GameMaker Studio.
- **Hardest problem & how I solved it:** `TODO` (optional — hide field when empty)
- **Tools:** GameMaker Studio, 2D Pixel / Tile Art, Storyboarding, Puzzle Design, Android Export
- **Links:**
  - Direct Download (Windows `.zip` `v1.0`, 7.3 MB): `https://games.michaeltandeas.me/files/what-was-forgotten/WhatWasForgotten-v1.0-Windows.zip`
  - Direct Download (Android APK `v1.0`, 20.6 MB): `https://games.michaeltandeas.me/files/what-was-forgotten/WhatWasForgotten-v1.0-Android.apk`
  - Trailer / Promo (AquaGecko Studio): YouTube (`https://www.youtube.com/@AquaGeckoStudio`), X (`https://x.com/aquageckostudio`), Instagram (`https://www.instagram.com/aquageckostudio/`), TikTok (`https://www.tiktok.com/@aquagecko.studio`), itch.io (`TODO`)
- **Screenshots & Gameplay Clip:** Populated in `public/images/projects/what-was-forgotten/` (`gameplay.mp4`, `cover.webp`, `01-night-park.webp`, `02-living-room.webp`, `03-night-street.webp`)

### 3. Shui Mahjong
- **Slug:** `shui-mahjong`
- **Category:** Indie Game · Browser Multiplayer
- **Status:** Playable in Browser (Live)
- **Platforms:** Desktop & Mobile Browser (Simple 2D & 3D WebGL2)
- **Source Visibility:** Private (DO NOT link GitHub repo — link live browser game instead)
- **What it is (one sentence):** A lightweight 4-player casual 13-tile parlor Mahjong game (144 tiles) playable directly in desktop and mobile browsers — featuring real-time room codes, smart AI bots, table chat, and an instant Simple 2D / cel-shaded 3D Parlor toggle.
- **Why I made it:** Wanted a fast, zero-install Mahjong table you can open with a 4-letter room code on any phone or laptop — complete with authentic wall-break & dice-roll rituals, physical tile clicks, and smart bots that fill open seats automatically.
- **My part:** Solo hobbyist creator — parlor rules & UX direction, dual 2D/3D visual art direction (Three.js WebGL2 themes & custom vector tiles), procedural Web Audio tile acoustics, and self-hosted Docker + Cloudflare Tunnel deployment (AI-assisted implementation).
- **Hardest problem & how I solved it:** Keeping server-authoritative 4-player multiplayer, zero-leak per-seat hand sanitization, and a full 144-tile 3D parlor lightweight enough to run inside a 150 MB Docker container on an 8GB home server — solved by offloading Three.js WebGL2 rendering and zero-asset Web Audio DSP 100% to each player's browser GPU while a single-port Fastify + WebSocket server runs cleanly behind a Cloudflare Named Tunnel.
- **Tools:** React 19 + TypeScript, Three.js (WebGL2 3D), Fastify + WebSocket, Web Audio DSP, Docker + Cloudflare Tunnel
- **Links:**
  - Play Live in Browser: `https://mahjong.michaeltandeas.me`
  - Devlog / Promo (AquaGecko Studio): YouTube (`https://www.youtube.com/@AquaGeckoStudio`), X (`https://x.com/aquageckostudio`), Instagram (`https://www.instagram.com/aquageckostudio/`), TikTok (`https://www.tiktok.com/@aquagecko.studio`), itch.io (`TODO`)
- **Screenshots & Gameplay Clip:** Populated in `public/images/projects/shui-mahjong/` (`gameplay.mp4`, `cover.webp`, `01-opening-swirl.webp`, `02-sapphire-parlor.webp`, `03-crimson-parlor.webp`, `04-simple-2d.webp`)

---

## Featured Systems, AI & Software Projects

### 3. Momo — Personal AI Workstation & Multi-Surface System
- **Slug:** `momo`
- **Category:** Systems & AI
- **Status:** Active Daily Driver
- **Source Visibility:** Private (DO NOT link GitHub repo — Case Study only)
- **What it is (one sentence):** A self-hosted, multi-surface AI companion and workstation connecting a Linux desktop overlay, coding studio, native Android app, smart-home controls, and a 24/7 Debian home server.
- **Why I made it:** Built out of pure curiosity for computer tinkering — piecing together local Linux tools, LLMs, home IoT, and an old laptop converted into a 24/7 home server into one cohesive personal ecosystem.
- **Hardest problem & how I solved it:** Making an 8GB spare laptop act as a reliable 24/7 cloud-tunneled home server synced cleanly with a Wayland Linux desktop and Android phone without paid cloud hosting.
- **Tools:** Linux (CachyOS / Debian), FastAPI, React, Electron, Android, Cloudflare Tunnels, AI-Assisted Systems Integration
- **Screenshots:** `TODO` (sanitized UI shots only — zero personal schedule/secrets)

### 4. SnapBudget
- **Slug:** `snapbudget`
- **Category:** Mobile
- **Status:** Published on Google Play
- **Source Visibility:** Private (DO NOT link GitHub repo — link live Play Store instead!)
- **What it is (one sentence):** Android application for reporting and tracking family cashflow and allowance approvals in real time.
- **Tools:** Android SDK, Kotlin, Jetpack Compose, Material 3, REST API, Google Play Console
- **Links:**
  - Google Play Store: `https://play.google.com/store/apps/details?id=org.ukrida.snapbudget`

### 5. AWS Sokrates Agentic AI (Hackathon '26 — Binus)
- **Slug:** `aws-sokrates-agentic-ai`
- **Category:** Systems & AI
- **Status:** Finalist Presenter (2026)
- **Source Visibility:** Private (DO NOT link GitHub repo — Case Study only)
- **What it is (one sentence):** Multi-agent workflow built for AWS Sokrates Hackathon '26 (Binus) to triage and remediate industrial manufacturing telemetry anomalies in Indonesia.
- **Highlights:**
  - Selected as **Finalist Presenter** at AWS Sokrates Hackathon '26 (Binus).
  - Multi-step root-cause analysis and incident triage architecture on AWS.
- **Tools:** Python, AWS Cloud, Multi-Agent Workflows, FastAPI

### 6. ABMAS — Church Platform & Congregation Marketplace
- **Slug:** `abmas`
- **Category:** Full-Stack Web
- **Status:** Launching Soon (Live URL pending official release — do not link test URL)
- **Source Visibility:** Private / Pending Official Launch
- **What it is (one sentence):** Full-stack web platform unifying a church community site (events, ministries, transparent QRIS building donations) with a congregation marketplace.
- **Tools:** Next.js (App Router), Supabase PostgreSQL, Prisma ORM, Midtrans Payment Gateway (QRIS)
- **Links:**
  - Live site: `TODO` (add once officially deployed)

---

## Things I've Done (Activities, Recognition & Roles)
- **Google Student Ambassador — Indonesia Batch 2 (2026):** Selected campus ambassador supporting Google Cloud, Gemini AI, and campus tech initiatives. ([Announcement Post](https://www.instagram.com/p/DeBLYa0k8Z6/))
- **AWS Sokrates Hackathon '26 (Binus) — Finalist Presenter (2026):** Presented an agentic AI industrial anomaly workflow as a hackathon finalist.
- **28Build Habitat (2025) — Organizing Committee (*Panitia*):** Contributed on the organizing committee for the 2025 Habitat community home-building event.
- **Undergraduate Research Assistant — UKRIDA (2024 — Present):** Supporting applied computer science research at Universitas Kristen Krida Wacana. *(Specific confidential project details intentionally omitted.)*

---

## CV / Resume (Honest, Interview-Safe — Clean In-Site `/cv` + 1-Click Print PDF)
- **Education:** Universitas Kristen Krida Wacana (UKRIDA) — B.Sc. Informatics (`2024 — Present`), Jakarta, Indonesia
- **Experience & Involvement:**
  - Google Student Ambassador — Indonesia Batch 2 (`2026`)
  - Undergraduate Research Assistant — UKRIDA (`2024 — Present`)
  - AWS Sokrates Hackathon '26 (Binus) — Finalist Presenter (`2026`)
  - 28Build Habitat — Organizing Committee / Panitia (`2025`)
- **What I Do & Own (Honest Grouping — No Inflated Coding Claims, No Percentage Bars):**
  - **Game Craft & Design:** Storyboarding, Puzzle Design, 2D Tile/Sprite & Background Art, Systems & Pacing Design
  - **Tinkering & Infrastructure:** AI-Assisted Prototyping & Tool Orchestration, Linux Desktop & Debian Home Server Admin, Cloudflare Tunnels & Domain Routing, Mobile Release Workflows (Android APK / Google Play)
  - **Tools & Ecosystems I Build With (AI-Assisted):** Godot 4, GameMaker Studio, Next.js + Supabase + Midtrans, Android (Kotlin / Compose), Python / FastAPI, Git & GitHub
- **PDF Approach:** Clean `@media print` stylesheet on `/cv` with a 1-click **"Print / Save PDF"** button (zero home address, ID numbers, or birth date).

---

## Backburner / Intentionally Omitted for Now
- **Winson Galon** (`winson-galon`) — Parked on backburner: fix and deploy live **after** this portfolio rebuild is complete, then add back.
- **Multimodal Edge Pain Recognition** — Omitted from public project showcase for now.
- **DeNeLauSe** (`TESTOOP_1`) — Will revisit / touch up another time.
- **Clipper Agent**, **muka-boros-detektor**, **bioinformatic** — Omitted to keep showcase curated and high-signal.
