import { PROJECT_MEDIA } from 'virtual:project-media';
import type { ShowcaseProject } from './types';

export function getProjectMedia(slug: string): string[] {
  return PROJECT_MEDIA[slug] ?? [];
}

export function getProjectCover(slug: string): string | undefined {
  return PROJECT_MEDIA[slug]?.[0];
}

export const ALL_PROJECTS: ShowcaseProject[] = [
  {
    slug: 'sect-ascendant',
    index: '01',
    kind: 'game',
    title: 'Sect Ascendant',
    category: 'Indie Game · Xianxia RPG',
    status: 'In Progress (v0.3.2)',
    statusTone: 'progress',
    platforms: 'Android (Mobile APK) & Desktop',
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
    galleryNote: 'public/images/projects/sect-ascendant/',
    windowLabel: '01 / godot 4.8 · android & pc',
    canvasTheme: 'sect',
    promoChannels: {
      itch: null,
      youtube: null,
      x: null,
      instagram: null,
    },
  },
  {
    slug: 'what-was-forgotten',
    index: '02',
    kind: 'game',
    title: 'What Was Forgotten',
    category: 'Indie Game · 2D Adventure',
    status: 'Playable / Near-Complete',
    statusTone: 'live',
    platforms: 'Android (Mobile Port) & Desktop',
    visibility: 'private',
    oneLiner:
      'An atmospheric 2D narrative adventure game with handcrafted environments, puzzles, and platformer mechanics built in GameMaker Studio.',
    whyMade:
      'An indie game passion project exploring 2D atmosphere, narrative pacing, puzzles, and visual storytelling.',
    myPart:
      'Storyboarding, puzzle design, drawing most of the tile sprites and backgrounds, plus collaborative gameplay integration in GameMaker Studio.',
    tools: [
      'GameMaker Studio',
      '2D Pixel / Tile Art',
      'Storyboarding',
      'Puzzle Design',
      'Android Export',
    ],
    galleryNote: 'public/images/projects/what-was-forgotten/',
    windowLabel: '02 / gamemaker studio · android & pc',
    canvasTheme: 'wwf',
    promoChannels: {
      itch: null,
      youtube: null,
      x: null,
      instagram: null,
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
      'AI-Assisted Systems Integration',
    ],
    galleryNote: 'public/images/projects/momo/ (sanitized UI shots only)',
    windowLabel: 'momo // linux + debian 8gb + android',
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
    tools: [
      'Android SDK',
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'REST API',
      'Google Play Console',
    ],
    galleryNote: 'public/images/projects/snapbudget/',
    windowLabel: 'org.ukrida.snapbudget // google play',
    liveUrl: 'https://play.google.com/store/apps/details?id=org.ukrida.snapbudget',
    liveLabel: 'Open on Google Play',
  },
  {
    slug: 'aws-sokrates-agentic-ai',
    index: '03',
    kind: 'system',
    title: 'AWS Sokrates Agentic AI',
    category: 'Systems & AI',
    status: 'Finalist Presenter (2026)',
    statusTone: 'progress',
    platforms: 'AWS Cloud · Hackathon ’26 (Binus)',
    visibility: 'private',
    oneLiner:
      "Multi-agent workflow built for AWS Sokrates Hackathon '26 (Binus) to triage and remediate industrial manufacturing telemetry anomalies in Indonesia.",
    highlights: [
      "Selected as Finalist Presenter at AWS Sokrates Hackathon '26 (Binus).",
      'Multi-step root-cause analysis and incident triage architecture on AWS.',
    ],
    tools: ['Python', 'AWS Cloud', 'Multi-Agent Workflows', 'FastAPI'],
    galleryNote: 'public/images/projects/aws-sokrates-agentic-ai/',
    windowLabel: 'hackathon-2026 // aws multi-agent triage',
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
    tools: [
      'Next.js (App Router)',
      'Supabase PostgreSQL',
      'Prisma ORM',
      'Midtrans Payment Gateway (QRIS)',
    ],
    galleryNote: 'public/images/projects/abmas/',
    windowLabel: 'abmas // next.js + supabase + qris',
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
