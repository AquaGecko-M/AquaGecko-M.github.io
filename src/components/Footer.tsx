import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import { Link } from '../lib/router';
import { ScrambleText } from './ScrambleText';
import { useAmbientAudio } from '../lib/audio';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const [copied, setCopied] = useState(false);
  const { playUiTick } = useAmbientAudio();

  const handleCopyEmail = async () => {
    playUiTick(540);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="no-print relative z-[12] bg-obsidian text-bone"
      style={{
        padding: 'clamp(72px, 10vw, 132px) var(--gutter) 84px',
      }}
    >
      <button
        type="button"
        onClick={handleCopyEmail}
        className="footer__cta group"
        aria-label={`Copy email address ${PROFILE.email}`}
      >
        <span
          aria-live="polite"
          className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-violet-bright"
        >
          {copied
            ? `Copied ${PROFILE.email} ✓`
            : `Click to copy email · ${PROFILE.location}`}
        </span>
        <span
          className="flex items-baseline justify-between gap-5 font-display font-extrabold leading-[0.9] tracking-[-0.045em] transition-colors duration-300 group-hover:text-violet-bright"
          style={{ fontSize: 'clamp(2.3rem, 8.2vw, 8rem)' }}
        >
          <span>Let&apos;s Talk</span>
          <span className="footer__arrow" aria-hidden="true">
            ↗
          </span>
        </span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-7 font-mono text-xs text-muted-dark">
        <span>
          © {new Date().getFullYear()} {PROFILE.name} · michaeltandeas.me
        </span>

        <div className="flex flex-wrap items-center gap-5 sm:gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="min-h-[44px] inline-flex items-center transition-colors hover:text-violet-bright"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center transition-colors hover:text-violet-bright"
          >
            <ScrambleText text="GitHub ↗" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center transition-colors hover:text-violet-bright"
          >
            <ScrambleText text="LinkedIn ↗" />
          </a>
          <Link
            to="/cv"
            className="min-h-[44px] inline-flex items-center transition-colors hover:text-violet-bright"
          >
            <ScrambleText text="CV / PDF" />
          </Link>
          <button
            type="button"
            onClick={onReplayIntro}
            className="min-h-[44px] inline-flex items-center transition-colors hover:text-violet-bright"
          >
            <ScrambleText text="Replay Intro" />
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[44px] inline-flex items-center transition-colors hover:text-violet-bright"
          >
            <ScrambleText text="Top ↑" />
          </button>
        </div>
      </div>
    </footer>
  );
};
