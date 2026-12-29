import React, { useState } from 'react';
import type { ShowcaseProject } from '../data/types';
import { useAmbientAudio } from '../lib/audio';

interface SystemVisualStageProps {
  project: ShowcaseProject;
}

export const SystemVisualStage: React.FC<SystemVisualStageProps> = ({ project }) => {
  const [pulseKey, setPulseKey] = useState(0);
  const { playUiTick } = useAmbientAudio();

  const triggerScan = () => {
    setPulseKey((k) => k + 1);
    playUiTick(580);
  };

  const renderSvg = () => {
    if (project.slug === 'momo') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        role="img"
        aria-label="Momo multi-surface network topology"
      >
        <defs>
          <radialGradient id="momoGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#090610" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="momoLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a77dff" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#cdb4ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#6ef2b8" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <rect width="480" height="260" fill="url(#momoGlow)" />

        {/* Connection paths */}
        <path id="p-desk" d="M 102 74 C 155 74, 175 128, 224 128" fill="none" stroke="url(#momoLine)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path id="p-mob" d="M 102 188 C 155 188, 175 132, 224 132" fill="none" stroke="url(#momoLine)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path id="p-tun" d="M 256 130 L 368 130" fill="none" stroke="url(#momoLine)" strokeWidth="1.75" />

        {/* Animated data packets */}
        <circle r="3.5" fill="#cdb4ff">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 102 74 C 155 74, 175 128, 224 128" />
        </circle>
        <circle r="3.5" fill="#6ef2b8">
          <animateMotion dur="3.1s" repeatCount="indefinite" path="M 102 188 C 155 188, 175 132, 224 132" />
        </circle>
        <circle r="3.5" fill="#f5c26b">
          <animateMotion dur="2.2s" repeatCount="indefinite" path="M 256 130 L 368 130" />
        </circle>

        {/* Central Debian 8GB Server Node */}
        <g transform="translate(240,130)">
          <circle r="38" fill="none" stroke="#a77dff" strokeOpacity="0.24" strokeDasharray="6 6">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite" />
          </circle>
          <circle r="27" fill="#130d24" stroke="#cdb4ff" strokeWidth="1.5" />
          <circle r="5" fill="#6ef2b8">
            <animate attributeName="opacity" values="1;0.45;1" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <text y="48" textAnchor="middle" fill="#f5f0e7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            DEBIAN 8GB SERVER
          </text>
          <text y="61" textAnchor="middle" fill="#948ca8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            24/7 ORCHESTRATOR
          </text>
        </g>

        {/* Desktop Node */}
        <g transform="translate(30,50)">
          <rect width="98" height="46" rx="9" fill="#110c1e" stroke="rgba(205,180,255,0.3)" />
          <text x="12" y="21" fill="#cdb4ff" fontSize="9" fontFamily="JetBrains Mono, monospace">DESKTOP</text>
          <text x="12" y="36" fill="#f5f0e7" fontSize="10" fontFamily="JetBrains Mono, monospace">CachyOS</text>
        </g>

        {/* Android Node */}
        <g transform="translate(30,164)">
          <rect width="98" height="46" rx="9" fill="#110c1e" stroke="rgba(110,242,184,0.3)" />
          <text x="12" y="21" fill="#6ef2b8" fontSize="9" fontFamily="JetBrains Mono, monospace">MOBILE</text>
          <text x="12" y="36" fill="#f5f0e7" fontSize="10" fontFamily="JetBrains Mono, monospace">Android App</text>
        </g>

        {/* Cloudflare Tunnel Node */}
        <g transform="translate(352,104)">
          <rect width="104" height="52" rx="9" fill="#110c1e" stroke="rgba(245,194,107,0.35)" />
          <text x="12" y="22" fill="#f5c26b" fontSize="9" fontFamily="JetBrains Mono, monospace">EDGE TUNNEL</text>
          <text x="12" y="38" fill="#f5f0e7" fontSize="10" fontFamily="JetBrains Mono, monospace">Cloudflare</text>
        </g>
      </svg>
    );
  }

  if (project.slug === 'snapbudget') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        role="img"
        aria-label="SnapBudget Android Jetpack Compose architecture visual"
      >
        <defs>
          <radialGradient id="sbGlow" cx="62%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#6ef2b8" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#090610" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="260" fill="url(#sbGlow)" />

        {/* Stylized Phone Outline */}
        <g transform="translate(52,26)">
          <rect width="132" height="208" rx="18" fill="#0d0a17" stroke="rgba(205,180,255,0.4)" strokeWidth="1.5" />
          <rect x="48" y="9" width="36" height="4" rx="2" fill="rgba(245,240,231,0.22)" />
          {/* Header pill */}
          <rect x="14" y="26" width="104" height="36" rx="10" fill="rgba(167,125,255,0.16)" stroke="rgba(205,180,255,0.28)" />
          <text x="24" y="42" fill="#cdb4ff" fontSize="8" fontFamily="JetBrains Mono, monospace">CASHFLOW SYNC</text>
          <text x="24" y="55" fill="#f5f0e7" fontSize="10" fontFamily="JetBrains Mono, monospace">LIVE LEDGER</text>

          {/* Animated approval bars */}
          <rect x="14" y="74" width="104" height="26" rx="7" fill="#151024" stroke="rgba(110,242,184,0.35)" />
          <circle cx="26" cy="87" r="4" fill="#6ef2b8">
            <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite" />
          </circle>
          <rect x="37" y="83" width="66" height="7" rx="3.5" fill="rgba(245,240,231,0.55)" />

          <rect x="14" y="108" width="104" height="26" rx="7" fill="#151024" stroke="rgba(245,240,231,0.12)" />
          <circle cx="26" cy="121" r="4" fill="#a77dff" />
          <rect x="37" y="117" width="52" height="7" rx="3.5" fill="rgba(245,240,231,0.35)" />

          <rect x="14" y="142" width="104" height="26" rx="7" fill="#151024" stroke="rgba(245,240,231,0.12)" />
          <circle cx="26" cy="155" r="4" fill="#a77dff" />
          <rect x="37" y="151" width="60" height="7" rx="3.5" fill="rgba(245,240,231,0.35)" />

          <rect x="26" y="182" width="80" height="12" rx="6" fill="rgba(110,242,184,0.22)" />
        </g>

        {/* Sync Pulse Arrow */}
        <path d="M 192 128 L 252 128" stroke="#6ef2b8" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle r="3.5" fill="#6ef2b8">
          <animateMotion dur="1.9s" repeatCount="indefinite" path="M 192 128 L 252 128" />
        </circle>

        {/* Release Spec Panel */}
        <g transform="translate(260,54)">
          <rect width="182" height="150" rx="12" fill="#110c1e" stroke="rgba(245,240,231,0.15)" />
          <text x="16" y="28" fill="#6ef2b8" fontSize="9" fontFamily="JetBrains Mono, monospace">● GOOGLE PLAY LIVE</text>
          <text x="16" y="54" fill="#f5f0e7" fontSize="14" fontWeight="700" fontFamily="Syne, sans-serif">SnapBudget</text>
          <text x="16" y="75" fill="#948ca8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">org.ukrida.snapbudget</text>
          <line x1="16" y1="90" x2="166" y2="90" stroke="rgba(245,240,231,0.1)" />
          <text x="16" y="110" fill="#cdb4ff" fontSize="9" fontFamily="JetBrains Mono, monospace">Kotlin · Jetpack Compose</text>
          <text x="16" y="128" fill="#948ca8" fontSize="9" fontFamily="JetBrains Mono, monospace">Material 3 · REST API</text>
        </g>
      </svg>
    );
  }

  if (project.slug === 'aws-sokrates-agentic-ai') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full"
        role="img"
        aria-label="AWS Sokrates multi-agent telemetry triage pipeline"
      >
        <defs>
          <radialGradient id="awsGlow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#a77dff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#090610" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="260" fill="url(#awsGlow)" />

        {/* Telemetry Waveform */}
        <path
          d="M 28 84 L 84 84 L 102 68 L 116 98 L 130 78 L 176 78 L 194 42 L 210 106 L 226 76 L 288 76 L 306 84 L 452 84"
          fill="none"
          stroke="#a77dff"
          strokeWidth="1.75"
          strokeOpacity="0.7"
        />
        {/* Anomaly Marker */}
        <circle cx="194" cy="42" r="5" fill="#f5c26b">
          <animate attributeName="r" values="4;8;4" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.35;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <text x="208" y="45" fill="#f5c26b" fontSize="9" fontFamily="JetBrains Mono, monospace">
          ANOMALY DETECTED
        </text>

        {/* 3-Stage Multi-Agent Pipeline */}
        <path d="M 142 174 L 176 174 M 302 174 L 336 174" stroke="#cdb4ff" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle r="3.5" fill="#cdb4ff">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M 90 174 L 390 174" />
        </circle>

        <g transform="translate(30,144)">
          <rect width="112" height="60" rx="10" fill="#110c1e" stroke="rgba(205,180,255,0.32)" />
          <text x="12" y="24" fill="#948ca8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">01 / INGEST</text>
          <text x="12" y="43" fill="#f5f0e7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">Telemetry</text>
        </g>

        <g transform="translate(178,144)">
          <rect width="124" height="60" rx="10" fill="#160f29" stroke="rgba(205,180,255,0.65)" />
          <text x="12" y="24" fill="#cdb4ff" fontSize="8.5" fontFamily="JetBrains Mono, monospace">02 / AWS AGENTS</text>
          <text x="12" y="43" fill="#f5f0e7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">Root-Cause</text>
        </g>

        <g transform="translate(338,144)">
          <rect width="112" height="60" rx="10" fill="#110c1e" stroke="rgba(110,242,184,0.4)" />
          <text x="12" y="24" fill="#6ef2b8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">03 / ACTION</text>
          <text x="12" y="43" fill="#f5f0e7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">Remediate</text>
        </g>
      </svg>
    );
  }

  // ABMAS dual-pillar architecture
  return (
    <svg
      viewBox="0 0 480 260"
      className="h-full w-full"
      role="img"
      aria-label="ABMAS community platform and QRIS donation architecture"
    >
      <defs>
        <radialGradient id="abmasGlow" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#a77dff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#090610" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="260" fill="url(#abmasGlow)" />

      {/* Two top pillars */}
      <g transform="translate(34,34)">
        <rect width="190" height="82" rx="12" fill="#110c1e" stroke="rgba(205,180,255,0.34)" />
        <text x="14" y="26" fill="#cdb4ff" fontSize="9" fontFamily="JetBrains Mono, monospace">COMMUNITY PORTAL</text>
        <text x="14" y="48" fill="#f5f0e7" fontSize="11" fontFamily="JetBrains Mono, monospace">Events &amp; Ministries</text>
        <text x="14" y="66" fill="#948ca8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Transparent QRIS Fund</text>
      </g>

      <g transform="translate(256,34)">
        <rect width="190" height="82" rx="12" fill="#110c1e" stroke="rgba(110,242,184,0.34)" />
        <text x="14" y="26" fill="#6ef2b8" fontSize="9" fontFamily="JetBrains Mono, monospace">MARKETPLACE</text>
        <text x="14" y="48" fill="#f5f0e7" fontSize="11" fontFamily="JetBrains Mono, monospace">Congregation Store</text>
        <text x="14" y="66" fill="#948ca8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Midtrans QRIS Checkout</text>
      </g>

      {/* Flowing links into unified Postgres core */}
      <path d="M 129 116 L 129 156 L 240 156 M 351 116 L 351 156 L 240 156 L 240 176" fill="none" stroke="rgba(205,180,255,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle r="3.5" fill="#cdb4ff">
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M 129 116 L 129 156 L 240 156 L 240 176" />
      </circle>
      <circle r="3.5" fill="#6ef2b8">
        <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M 351 116 L 351 156 L 240 156 L 240 176" />
      </circle>

      <g transform="translate(110,176)">
        <rect width="260" height="52" rx="12" fill="#150e26" stroke="rgba(205,180,255,0.55)" />
        <text x="130" y="23" textAnchor="middle" fill="#f5f0e7" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Next.js App Router · Prisma ORM
        </text>
        <text x="130" y="40" textAnchor="middle" fill="#948ca8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Supabase PostgreSQL · Midtrans QRIS
        </text>
      </g>
    </svg>
    );
  };

  return (
    <button
      type="button"
      onClick={triggerScan}
      aria-label={`Trigger live topology scan for ${project.title}`}
      className="group relative block h-full w-full overflow-hidden text-left"
    >
      {renderSvg()}
      {pulseKey > 0 && <span key={pulseKey} className="scan-beam" aria-hidden="true" />}
      <span className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] uppercase tracking-[0.1em] text-violet-bright/55 transition-opacity group-hover:text-violet-bright">
        {pulseKey > 0 ? '● Pulse Sent' : 'Click to Ping'}
      </span>
    </button>
  );
};
