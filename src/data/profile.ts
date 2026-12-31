import type { CraftGroup, InvolvementItem, NowItem } from './types';

export const PROFILE = {
  name: 'Michael Tandeas',
  firstName: 'Michael',
  lastName: 'Tandeas',
  preferredName: 'Michael',
  handle: 'AquaGecko',
  headline: 'Informatics student, computer & AI tinkerer, and hobbyist indie game maker.',
  location: 'Jakarta, Indonesia',
  email: 'tandeasmichael@gmail.com',
  github: 'https://github.com/AquaGecko-M',
  linkedin: 'https://www.linkedin.com/in/michael-tandeas-1a4198326/',
  gsaPostUrl: 'https://www.instagram.com/p/DeBLYa0k8Z6/',
  website: 'https://michaeltandeas.me',
  aboutParagraph:
    "I'm an Informatics student in Jakarta who loves diving deep into whatever new idea catches my interest. I'm the type of person who enjoys piecing together what's already out there—combining available tools, engines, and AI—to shape something that's truly mine. Most of my free time goes into tinkering with computers and Linux setups, experimenting with AI workflows, and making indie games as a hobbyist.",
  aboutSecondary:
    'Most of my free time goes into tinkering with computers and Linux setups, experimenting with AI workflows, learning Mandarin, and making indie games as a hobbyist.',
} as const;

export const NOW_ITEMS: NowItem[] = [
  {
    kicker: 'NOW · 01',
    title: 'Sect Ascendant (v0.3.2)',
    detail:
      'Continuing active development on my Godot 4 cultivation RPG weaving daily offline Mandarin speech practice directly into gameplay.',
  },
  {
    kicker: 'NEXT · 02',
    title: 'Roblox Game Experiment',
    detail: 'Planning to explore making a Roblox game once Sect Ascendant wraps up.',
  },
  {
    kicker: 'ALWAYS · 03',
    title: 'Linux & Momo Server',
    detail:
      'Always tinkering with CachyOS, an 8GB Debian home server, Cloudflare Tunnels, and personal AI tooling (Momo).',
  },
];

export const STUDIO_CHANNELS = {
  name: 'AquaGecko Studio',
  handle: '@AquaGeckoStudio',
  email: 'aquageckostudio@gmail.com',
  note: 'Follow devlogs, trailers, and gameplay clips under AquaGecko Studio.',
  itch: null as string | null,
  youtube: 'https://www.youtube.com/@AquaGeckoStudio',
  x: 'https://x.com/aquageckostudio',
  instagram: 'https://www.instagram.com/aquageckostudio/',
  tiktok: 'https://www.tiktok.com/@aquagecko.studio',
} as const;

export const INVOLVEMENT: InvolvementItem[] = [
  {
    title: 'Google Student Ambassador — Indonesia Batch 2',
    period: '2026',
    summary:
      'Selected campus ambassador supporting Google Cloud, Gemini AI, and campus tech initiatives.',
    linkUrl: 'https://www.instagram.com/p/DeBLYa0k8Z6/',
    linkLabel: 'Announcement Post',
  },
  {
    title: "AWS Sokrates Hackathon '26 (Binus) — Finalist Presenter",
    period: '2026',
    summary: 'Presented an agentic AI industrial anomaly workflow as a hackathon finalist.',
  },
  {
    title: '28Build Habitat — Organizing Committee (Panitia)',
    period: '2025',
    summary:
      'Contributed on the organizing committee for the 2025 Habitat community home-building event.',
  },
  {
    title: 'Undergraduate Research Assistant — UKRIDA',
    period: '2024 — Present',
    summary:
      'Supporting applied computer science research at Universitas Kristen Krida Wacana.',
  },
];

export const CRAFT_GROUPS: CraftGroup[] = [
  {
    index: '01',
    title: 'Game Craft & Design',
    summary:
      'Storyboarding, puzzle design, 2D tile/sprite & background art, and game systems & pacing design.',
    items: [
      'Storyboarding',
      'Puzzle Design',
      '2D Tile / Sprite & Background Art',
      'Systems & Pacing Design',
    ],
  },
  {
    index: '02',
    title: 'Tinkering & Infrastructure',
    summary:
      'AI-assisted prototyping & tool orchestration, Linux desktop & Debian home server admin, Cloudflare Tunnels & domain routing, and Android APK / Google Play release workflows.',
    items: [
      'AI-Assisted Prototyping & Tool Orchestration',
      'Linux Desktop & Debian Home Server Admin',
      'Cloudflare Tunnels & Domain Routing',
      'Mobile Release Workflows (Android APK / Google Play)',
    ],
  },
  {
    index: '03',
    title: 'Tools & Ecosystems I Build With (AI-Assisted)',
    summary:
      'Godot 4, GameMaker Studio, Next.js + Supabase + Midtrans, Android (Kotlin / Compose), Python / FastAPI, Git & GitHub.',
    items: [
      'Godot 4',
      'GameMaker Studio',
      'Next.js + Supabase + Midtrans',
      'Android (Kotlin / Compose)',
      'Python / FastAPI',
      'Git & GitHub',
    ],
  },
];

export const EDUCATION = {
  institution: 'Universitas Kristen Krida Wacana (UKRIDA)',
  degree: 'B.Sc. Informatics',
  period: '2024 — Present',
  location: 'Jakarta, Indonesia',
} as const;
