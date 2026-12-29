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
    <div className="cv-shell px-4 pb-20 pt-10 sm:px-6 sm:pt-12">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-muted transition-colors hover:text-fg"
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
      <article className="cv-sheet mx-auto max-w-[820px] rounded-2xl border border-line bg-[#faf8f4] p-6 text-[#121118] shadow-xl sm:p-12">
        <header className="cv-section border-b border-[#121118]/15 pb-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h1 className="m-0 font-display text-3xl font-extrabold tracking-tight text-[#121118] sm:text-4xl">
              {PROFILE.name}
            </h1>
            <span className="font-mono text-xs text-[#575468]">@{PROFILE.handle}</span>
          </div>

          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#121118]/85 sm:text-base">
            {PROFILE.headline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#575468]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#5b21b6]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.email}
            </a>
            <a href={PROFILE.website} className="inline-flex items-center gap-1.5 hover:text-[#5b21b6]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              michaeltandeas.me
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#5b21b6]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              github.com/AquaGecko-M
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#5b21b6]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              linkedin.com/in/michael-tandeas
            </a>
          </div>
        </header>

        <section className="cv-section border-b border-[#121118]/15 py-6">
          <h2 className="m-0 mb-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#5b21b6]">
            Education
          </h2>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="m-0 text-base font-semibold text-[#121118]">{EDUCATION.institution}</h3>
            <span className="font-mono text-xs text-[#575468]">{EDUCATION.period}</span>
          </div>
          <p className="m-0 mt-1 text-sm text-[#121118]/85">
            {EDUCATION.degree} · {EDUCATION.location}
          </p>
        </section>

        <section className="border-b border-[#121118]/15 py-6">
          <h2 className="cv-heading m-0 mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#5b21b6]">
            Experience &amp; Involvement
          </h2>
          <div className="space-y-4">
            {INVOLVEMENT.map((item) => (
              <div key={item.title} className="cv-entry">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="m-0 text-sm font-semibold text-[#121118] sm:text-base">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-[#575468]">{item.period}</span>
                </div>
                <p className="m-0 mt-1 text-sm leading-relaxed text-[#121118]/80">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-[#121118]/15 py-6">
          <h2 className="cv-heading m-0 mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#5b21b6]">
            Selected Projects &amp; Indie Games
          </h2>
          <div className="space-y-4">
            {[...GAMES, ...SYSTEMS].map((proj) => (
              <div key={proj.slug} className="cv-entry">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="m-0 text-sm font-semibold text-[#121118] sm:text-base">
                    <Link to={`/projects/${proj.slug}`} className="hover:text-[#5b21b6]">
                      {proj.title}
                    </Link>{' '}
                    <span className="font-mono text-xs font-normal text-[#575468]">
                      ({proj.status})
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-[#575468]">
                    {proj.tools.slice(0, 3).join(', ')}
                  </span>
                </div>
                <p className="m-0 mt-1 text-sm leading-relaxed text-[#121118]/80">
                  {proj.oneLiner}
                </p>
                {proj.hardestProblem && (
                  <p className="m-0 mt-1 text-xs leading-relaxed text-[#575468]">
                    <strong className="font-medium text-[#121118]">Key problem solved:</strong>{' '}
                    {proj.hardestProblem}
                  </p>
                )}
                {proj.liveUrl && (
                  <p className="m-0 mt-1 font-mono text-xs text-[#5b21b6]">
                    Live:{' '}
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#5b21b6]/40 underline-offset-2 hover:decoration-[#5b21b6]"
                    >
                      {proj.liveUrl}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section pt-6">
          <h2 className="m-0 mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#5b21b6]">
            What I Do &amp; Own
          </h2>
          <div className="space-y-3">
            {CRAFT_GROUPS.map((group) => (
              <div key={group.index} className="text-sm leading-relaxed">
                <span className="font-semibold text-[#121118]">{group.title}: </span>
                <span className="text-[#121118]/80">{group.items.join(', ')}.</span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
