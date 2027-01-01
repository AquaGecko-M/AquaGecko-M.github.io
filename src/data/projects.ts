import { PROJECT_MEDIA } from 'virtual:project-media';
import { STUDIO_CHANNELS } from './profile';
import type { ShowcaseProject } from './types';

export function getProjectMedia(slug: string): string[] {
  return PROJECT_MEDIA[slug]?.images ?? [];
}

export function getProjectVideo(slug: string): string | undefined {
  return PROJECT_MEDIA[slug]?.video;
}

export function getProjectCover(slug: string): string | undefined {
  return PROJECT_MEDIA[slug]?.images?.[0];
}

export function getMediaCaption(project: ShowcaseProject, src: string, fallback: string): string {
  const cleanSrc = src.split('?')[0] ?? src;
  const filename = decodeURIComponent(cleanSrc.split('/').pop() ?? '');
  return project.mediaCaptions?.[filename] ?? fallback;
}

export const ALL_PROJECTS: ShowcaseProject[] = [
  {
    slug: 'sect-ascendant',
    index: '01',
    kind: 'game',
    title: 'Sect Ascendant',
    category: 'Indie Game · Xianxia RPG',
    status: 'Playable · v0.3.2',
    statusTone: 'live',
    platforms: 'Android APK & Desktop (Godot 4.8)',
    visibility: 'private',
    oneLiner:
      'A xianxia (immortal cultivation) sect-master game blending multi-squad idle progression, Soul Knight-style active combat, and spoken Mandarin learning (HSK 1–6) across 10 cultivation realms and 100 trials.',
    whyMade:
      'Wanted an idle-plus-active cultivation RPG that weaves daily spoken Mandarin practice directly into gameplay (like "Chant to Temper" furnace crafting and a global SM-2 Scripture Pool).',
    myPart:
      'Solo hobbyist creator — game & systems design, progression pacing, art curation & pixelation direction, Godot 4.8 project direction, and offline Mandarin speech integration (AI-assisted implementation).',
    hardestProblem:
      'Getting accurate offline Mandarin speech recognition and TTS working inside a mobile Godot 4 APK without cloud latency — integrated Sherpa-ONNX offline STT/TTS via a JNISingleton bridge with phonetic near-match grading and mic calibration.',
    tools: [
      'Godot 4.8',
      'Sherpa-ONNX (offline Mandarin STT/TTS)',
      'Python tooling',
      'Android export',
    ],
    windowLabel: '01 / godot 4.8 · android apk',
    canvasTheme: 'sect',
    builds: [
      {
        label: 'Download Android APK',
        platform: 'Android',
        version: 'v0.3.2',
        size: '387 MB',
        url: 'https://games.michaeltandeas.me/files/sect-ascendant/SectAscendant-v0.3.2-Android.apk',
        primary: true,
      },
    ],
    buildNote:
      'Direct APK hosted on aqua-server · Bundles offline Whisper-Base + MeloTTS Mandarin speech models.',
    mediaCaptions: {
      'gameplay.mp4': 'Live Gameplay — Dao Chant & Multi-Realm Bosses',
      'cover.webp': 'Active Boss Combat — Bagua Seal & Squad Skills',
      '01-courtyard.webp': 'Living Sect Courtyard — Pavilions & Disciples',
      '02-boss-phase2.webp': 'Boss Phase 2 — Azure-Mist Fury',
      '03-realm-map.webp': 'Realm Gate — Ink-Wash Cultivation Map',
      '04-codex-bestiary.webp': 'Scripture Codex — Secret Realm Bestiary',
    },
    promoChannels: {
      itch: STUDIO_CHANNELS.itch,
      youtube: STUDIO_CHANNELS.youtube,
      x: STUDIO_CHANNELS.x,
      instagram: STUDIO_CHANNELS.instagram,
      tiktok: STUDIO_CHANNELS.tiktok,
    },
  },
  {
    slug: 'what-was-forgotten',
    index: '02',
    kind: 'game',
    title: 'What Was Forgotten',
    category: 'Indie Game · 2D Adventure',
    status: 'Playable · v1.0',
    statusTone: 'live',
    platforms: 'Windows (.zip) & Android APK',
    visibility: 'private',
    oneLiner:
      'An atmospheric 2D narrative adventure game with handcrafted environments, sense-deprivation puzzles, and five endings built in GameMaker Studio.',
    whyMade:
      'An indie game passion project exploring 2D atmosphere, narrative pacing, puzzles, and visual storytelling in pure pitch-black hand-drawn pixel art.',
    myPart:
      'Storyboarding, puzzle design, drawing most of the tile sprites and backgrounds, plus collaborative gameplay integration in GameMaker Studio.',
    tools: [
      'GameMaker Studio',
      '2D Pixel / Tile Art',
      'Storyboarding',
      'Puzzle Design',
      'Windows & Android Export',
    ],
    windowLabel: '02 / gamemaker studio · win & android',
    canvasTheme: 'wwf',
    builds: [
      {
        label: 'Download Windows (.zip)',
        platform: 'Windows',
        version: 'v1.0',
        size: '7.3 MB',
        url: 'https://games.michaeltandeas.me/files/what-was-forgotten/WhatWasForgotten-v1.0-Windows.zip',
        primary: true,
      },
      {
        label: 'Download Android APK',
        platform: 'Android',
        version: 'v1.0',
        size: '20.6 MB',
        url: 'https://games.michaeltandeas.me/files/what-was-forgotten/WhatWasForgotten-v1.0-Android.apk',
      },
    ],
    buildNote: '~25–30 min playtime · 5 endings · Headphones recommended, go in blind.',
    mediaCaptions: {
      'gameplay.mp4': 'Atmospheric Preview — Rooms, Senses & Encounters',
      'cover.webp': 'Title Screen — Into the Woods',
      '01-night-park.webp': 'Night Park — Streetlight & Fountain',
      '02-living-room.webp': 'Opening Scene — Living Room at Night',
      '03-night-street.webp': 'Outside the House — Quiet Road',
    },
    promoChannels: {
      itch: STUDIO_CHANNELS.itch,
      youtube: STUDIO_CHANNELS.youtube,
      x: STUDIO_CHANNELS.x,
      instagram: STUDIO_CHANNELS.instagram,
      tiktok: STUDIO_CHANNELS.tiktok,
    },
  },
  {
    slug: 'shui-mahjong',
    index: '03',
    kind: 'game',
    title: 'Shui Mahjong',
    category: 'Indie Game · Browser Multiplayer',
    status: 'Playable in Browser',
    statusTone: 'live',
    platforms: 'Desktop & Mobile Browser (2D & 3D WebGL2)',
    visibility: 'private',
    oneLiner:
      'A lightweight 4-player casual 13-tile parlor Mahjong game (144 tiles) playable directly in desktop and mobile browsers — featuring real-time room codes, smart AI bots, table chat, and an instant Simple 2D / cel-shaded 3D Parlor toggle.',
    whyMade:
      'Wanted a fast, zero-install Mahjong table you can open with a 4-letter room code on any phone or laptop — complete with authentic wall-break & dice-roll rituals, physical tile clicks, and smart bots that fill open seats automatically.',
    myPart:
      'Solo hobbyist creator — parlor rules & UX direction, dual 2D/3D visual art direction (Three.js WebGL2 themes & custom vector tiles), procedural Web Audio tile acoustics, and self-hosted Docker + Cloudflare Tunnel deployment (AI-assisted implementation).',
    hardestProblem:
      'Keeping server-authoritative 4-player multiplayer, zero-leak per-seat hand sanitization, and a full 144-tile 3D parlor lightweight enough to run inside a 150 MB Docker container on an 8GB home server — solved by offloading Three.js WebGL2 rendering and zero-asset Web Audio DSP 100% to each player’s browser GPU while a single-port Fastify + WebSocket server runs cleanly behind a Cloudflare Named Tunnel.',
    tools: [
      'React 19 + TypeScript',
      'Three.js (WebGL2 3D)',
      'Fastify + WebSocket',
      'Web Audio DSP',
      'Docker + Cloudflare Tunnel',
    ],
    windowLabel: '03 / browser webgl2 · 4-player multiplayer',
    canvasTheme: 'mahjong',
    liveUrl: 'https://mahjong.michaeltandeas.me',
    liveLabel: 'Play in Browser',
    buildNote:
      'Free in browser · No download or account · 1–4 players + smart AI bots · EN / ID',
    mediaCaptions: {
      'gameplay.mp4': 'Live Gameplay — 144-Tile Swirl, 3D Parlor & Themes',
      'cover.webp': 'Imperial Emerald 3D Parlor — Active Hand & Rivers',
      '01-opening-swirl.webp': 'Opening Ceremony — 144-Tile Physical Swirl',
      '02-sapphire-parlor.webp': 'World Tour Sapphire — 3D Parlor Theme',
      '03-crimson-parlor.webp': 'Grand Macau Crimson — 3D Parlor Theme',
      '04-simple-2d.webp': 'Simple 2D Mode — Clean Vector Parlor Table',
    },
    promoChannels: {
      itch: STUDIO_CHANNELS.itch,
      youtube: STUDIO_CHANNELS.youtube,
      x: STUDIO_CHANNELS.x,
      instagram: STUDIO_CHANNELS.instagram,
      tiktok: STUDIO_CHANNELS.tiktok,
    },
  },
  {
    slug: 'momo',
    index: '01',
    kind: 'system',
    title: 'Momo',
    category: 'Systems & AI',
    status: 'Active Daily Driver',
    statusTone: 'live',
    platforms: 'Linux Desktop, Debian Home Server & Android',
    visibility: 'private',
    oneLiner:
      'A self-hosted, multi-surface AI companion and workstation connecting a Linux desktop overlay, coding studio, native Android app, smart-home controls, and a 24/7 Debian home server.',
    whyMade:
      'Built out of pure curiosity for computer tinkering — piecing together local Linux tools, LLMs, home IoT, and an old laptop converted into a 24/7 home server into one cohesive personal ecosystem.',
    hardestProblem:
      'Making an 8GB spare laptop act as a reliable 24/7 cloud-tunneled home server synced cleanly with a Wayland Linux desktop and Android phone without paid cloud hosting.',
    tools: [
      'Linux (CachyOS / Debian)',
      'FastAPI',
      'React',
      'Electron',
      'Android',
      'Cloudflare Tunnels',
    ],
    windowLabel: 'momo // linux + debian 8gb + android',
    systemSpecs: [
      { label: 'Core Node', value: 'Debian 13 · 8 GB RAM 24/7 Home Server' },
      { label: 'Surfaces', value: 'Wayland Overlay · Coding Studio · Android' },
      { label: 'Routing', value: 'Cloudflare Named Tunnel (Zero Cloud Bill)' },
    ],
  },
  {
    slug: 'snapbudget',
    index: '02',
    kind: 'system',
    title: 'SnapBudget',
    category: 'Mobile · Android',
    status: 'Published on Google Play',
    statusTone: 'live',
    platforms: 'Android (Google Play)',
    visibility: 'private',
    oneLiner:
      'Android application for reporting and tracking family cashflow and allowance approvals in real time.',
    highlights: [
      'Published live on Google Play (org.ukrida.snapbudget) for real-time family cashflow tracking.',
    ],
    tools: [
      'Android SDK',
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'REST API',
      'Google Play Console',
    ],
    windowLabel: 'org.ukrida.snapbudget // google play',
    liveUrl: 'https://play.google.com/store/apps/details?id=org.ukrida.snapbudget',
    liveLabel: 'Open on Google Play',
    systemSpecs: [
      { label: 'Package', value: 'org.ukrida.snapbudget' },
      { label: 'Stack', value: 'Kotlin · Jetpack Compose · Material 3' },
      { label: 'Distribution', value: 'Live on Google Play Store' },
    ],
  },
  {
    slug: 'aws-sokrates-agentic-ai',
    index: '03',
    kind: 'system',
    title: 'AWS Sokrates Agentic AI',
    category: 'Systems & AI',
    status: 'Finalist Presenter (2026)',
    statusTone: 'progress',
    platforms: "AWS Cloud · Hackathon '26 (Binus)",
    visibility: 'private',
    oneLiner:
      "Multi-agent workflow built for AWS Sokrates Hackathon '26 (Binus) to triage and remediate industrial manufacturing telemetry anomalies in Indonesia.",
    highlights: [
      "Selected as Finalist Presenter at AWS Sokrates Hackathon '26 (Binus).",
      'Multi-step root-cause analysis and incident triage architecture on AWS.',
    ],
    tools: ['Python', 'AWS Cloud', 'Multi-Agent Workflows', 'FastAPI'],
    windowLabel: 'hackathon-2026 // aws multi-agent triage',
    systemSpecs: [
      { label: 'Recognition', value: "Finalist Presenter · Binus '26" },
      { label: 'Pipeline', value: 'Telemetry → Root-Cause Triage → Remediation' },
      { label: 'Runtime', value: 'Python · FastAPI · AWS Cloud' },
    ],
  },
  {
    slug: 'abmas',
    index: '04',
    kind: 'system',
    title: 'ABMAS',
    category: 'Full-Stack Web',
    status: 'Launching Soon',
    statusTone: 'soon',
    platforms: 'Web · Pending Official Launch',
    visibility: 'private',
    oneLiner:
      'Full-stack web platform unifying a church community site (events, ministries, transparent QRIS building donations) with a congregation marketplace.',
    highlights: [
      'Unifies ministries, events, transparent QRIS building donations, and congregation marketplace.',
    ],
    tools: [
      'Next.js (App Router)',
      'Supabase PostgreSQL',
      'Prisma ORM',
      'Midtrans Payment Gateway (QRIS)',
    ],
    windowLabel: 'abmas // next.js + supabase + qris',
    systemSpecs: [
      { label: 'Frontend', value: 'Next.js App Router' },
      { label: 'Data Layer', value: 'Supabase PostgreSQL · Prisma ORM' },
      { label: 'Payments', value: 'Midtrans QRIS Transparent Donations' },
    ],
  },
];

export const GAMES = ALL_PROJECTS.filter((p) => p.kind === 'game');
export const SYSTEMS = ALL_PROJECTS.filter((p) => p.kind === 'system');

export function getProjectBySlug(slug: string): ShowcaseProject | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ShowcaseProject;
  next: ShowcaseProject;
} {
  const idx = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = ALL_PROJECTS[(safeIdx - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const next = ALL_PROJECTS[(safeIdx + 1) % ALL_PROJECTS.length];
  return { prev, next };
}
