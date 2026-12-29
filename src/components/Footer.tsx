import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Link } from '../lib/router';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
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
      className="no-print border-t border-line bg-surface px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-col justify-between gap-8 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="m-0 font-mono text-xs uppercase tracking-[0.08em] text-accent">
              Contact · {PROFILE.location}
            </p>
            <h2 className="m-0 mt-2 font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              Want to talk games, systems, or internships?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-primary"
              aria-label={`Copy email address ${PROFILE.email}`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <Link to="/cv" className="btn-secondary">
              <span>Read CV</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-muted">
          <span aria-live="polite">
            © {new Date().getFullYear()} {PROFILE.name} · michaeltandeas.me
          </span>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-fg"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-fg"
            >
              LinkedIn ↗
            </a>
            <Link
              to="/cv"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-fg"
            >
              CV / PDF
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-fg"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
