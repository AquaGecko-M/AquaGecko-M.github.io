import React from 'react';
import { Link } from '../lib/router';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
        404 · Page Not Found
      </div>
      <h1 className="m-0 mt-3 font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
        Nothing here.
      </h1>
      <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted sm:text-base">
        The link might be outdated, or the project lives in a private repository.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          Back to Home →
        </Link>
        <Link to="/cv" className="btn-secondary">
          Read CV
        </Link>
      </div>
    </section>
  );
};
