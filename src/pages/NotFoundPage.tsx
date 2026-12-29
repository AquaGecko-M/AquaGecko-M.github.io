import React from 'react';
import { Link } from '../lib/router';

export const NotFoundPage: React.FC = () => {
  return (
    <section
      className="relative z-[12] flex min-h-[82vh] flex-col items-center justify-center bg-obsidian text-center text-bone"
      style={{ padding: '120px var(--gutter) 80px' }}
    >
      <div
        className="font-serif italic leading-none text-violet-bright"
        style={{ fontSize: 'clamp(5rem, 16vw, 12rem)' }}
      >
        404
      </div>
      <h1 className="m-0 mt-4 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-muted-dark">
        That route doesn&apos;t exist on michaeltandeas.me — or the source repository is intentionally private.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-primary">
          Back to Home →
        </Link>
        <Link to="/cv" className="btn-ghost">
          View /cv
        </Link>
      </div>
    </section>
  );
};
