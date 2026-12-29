import React from 'react';
import { ArrowLeft, Printer, Mail, MapPin, Globe } from 'lucide-react';
import { CRAFT_GROUPS, EDUCATION, INVOLVEMENT, PROFILE } from '../data/profile';
import { GAMES, SYSTEMS } from '../data/projects';
import { Link } from '../lib/router';
import { GithubIcon, LinkedinIcon } from '../components/Icons';

export const CvPage: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="cv-shell relative z-[12] min-h-screen bg-obsidian pb-20 pt-24 sm:pt-28"
      style={{ paddingInline: 'var(--gutter)' }}
    >
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-dark transition-colors hover:text-violet-bright"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back Home</span>
        </Link>

        <button
          type="button"
          onClick={handlePrint}
          className="btn-primary"
          title="Print or save as clean ATS-friendly PDF"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Printable Editorial CV Paper Sheet */}
      <article className="cv-sheet mx-auto max-w-[820px] rounded-[24px] border border-bone/15 bg-[#faf7f1] p-6 text-ink shadow-2xl sm:p-12">
        {/* Identity Header (Zero private home address, DOB, or ID numbers) */}
        <header className="cv-section border-b border-ink/15 pb-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h1 className="m-0 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {PROFILE.name}
            </h1>
            <span className="font-mono text-xs text-muted-stone">
              @{PROFILE.handle}
            </span>
          </div>

          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink/85 sm:text-base">
            {PROFILE.headline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-stone">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-violet-deep"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.website}
              className="inline-flex items-center gap-1.5 hover:text-violet-deep"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              michaeltandeas.me
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-violet-deep"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              github.com/AquaGecko-M
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-violet-deep"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              linkedin.com/in/michael-tandeas
            </a>
          </div>
        </header>

        {/* Education */}
        <section className="cv-section border-b border-ink/15 py-6">
          <h2 className="m-0 mb-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-violet-deep">
            Education
          </h2>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="m-0 text-base font-semibold text-ink">
              {EDUCATION.institution}
            </h3>
            <span className="font-mono text-xs text-muted-stone">
              {EDUCATION.period}
            </span>
          </div>
          <p className="m-0 mt-1 text-sm text-ink/85">
            {EDUCATION.degree} · {EDUCATION.location}
          </p>
        </section>

        {/* Experience & Involvement */}
        <section className="border-b border-ink/15 py-6">
          <h2 className="cv-heading m-0 mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-violet-deep">
            Experience &amp; Involvement
          </h2>
          <div className="space-y-4">
            {INVOLVEMENT.map((item) => (
              <div key={item.title} className="cv-entry">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="m-0 text-sm font-semibold text-ink sm:text-base">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-muted-stone">
                    {item.period}
                  </span>
                </div>
                <p className="m-0 mt-1 text-sm leading-relaxed text-ink/80">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Indie Games & Selected Projects */}
        <section className="border-b border-ink/15 py-6">
          <h2 className="cv-heading m-0 mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-violet-deep">
            Selected Projects &amp; Indie Games
          </h2>
          <div className="space-y-4">
            {[...GAMES, ...SYSTEMS].map((proj) => (
              <div key={proj.slug} className="cv-entry">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="m-0 text-sm font-semibold text-ink sm:text-base">
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="hover:text-violet-deep"
                    >
                      {proj.title}
                    </Link>{' '}
                    <span className="font-mono text-xs font-normal text-muted-stone">
                      ({proj.status})
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted-stone">
                    {proj.tools.slice(0, 3).join(', ')}
                  </span>
                </div>
                <p className="m-0 mt-1 text-sm leading-relaxed text-ink/80">
                  {proj.oneLiner}
                </p>
                {proj.hardestProblem && (
                  <p className="m-0 mt-1 text-xs leading-relaxed text-muted-stone">
                    <strong className="font-medium text-ink">Key problem solved:</strong>{' '}
                    {proj.hardestProblem}
                  </p>
                )}
                {proj.liveUrl && (
                  <p className="m-0 mt-1 font-mono text-xs text-violet-deep">
                    Live:{' '}
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-violet-deep/40 underline-offset-2 hover:decoration-violet-deep"
                    >
                      {proj.liveUrl}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* What I Do & Own (Honest Grouping — No Inflated Claims, No Percentage Bars) */}
        <section className="cv-section pt-6">
          <h2 className="m-0 mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-violet-deep">
            What I Do &amp; Own
          </h2>
          <div className="space-y-3">
            {CRAFT_GROUPS.map((group) => (
              <div key={group.index} className="text-sm leading-relaxed">
                <span className="font-semibold text-ink">{group.title}: </span>
                <span className="text-ink/80">{group.items.join(', ')}.</span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
