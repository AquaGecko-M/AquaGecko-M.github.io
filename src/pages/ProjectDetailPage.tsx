import React from 'react';
import { ArrowLeft, ArrowUpRight, Lock, Layers, Wrench } from 'lucide-react';
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectCover,
  getProjectMedia,
} from '../data/projects';
import { Link } from '../lib/router';
import { GameMediaFrame } from '../components/GameMediaFrame';
import { InstagramIcon, ItchIcon, XIcon, YoutubeIcon } from '../components/Icons';
import { NotFoundPage } from './NotFoundPage';

interface ProjectDetailPageProps {
  slug: string;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug }) => {
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const isGame = project.kind === 'game';
  const coverSrc = getProjectCover(project.slug);
  const mediaList = getProjectMedia(project.slug);
  const galleryItems = mediaList.length > 1 ? mediaList.slice(1) : mediaList;

  return (
    <article className="relative z-[12]">
      {/* Dark / Plum Hero Showcase Band */}
      <section
        className={isGame ? 'games-chapter' : 'work-chapter'}
        style={{
          paddingTop: 'clamp(112px, 14vw, 168px)',
          paddingBottom: 'clamp(64px, 8vw, 108px)',
        }}
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to={isGame ? '/#games' : '/#work'}
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-dark transition-colors hover:text-violet-bright"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {isGame ? 'Indie Games' : 'Selected Systems'}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="rounded-full border border-bone/15 bg-obsidian/60 px-3 py-1 text-violet-bright">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-bone/15 bg-obsidian/60 px-3 py-1 text-muted-dark">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>
                  {project.visibility === 'private' ? 'Private Source' : 'Public Source'}
                </span>
              </span>
            </div>
          </div>

          <header className="mb-10 sm:mb-14">
            <h1
              className="m-0 font-display font-extrabold leading-[0.93] tracking-[-0.04em] text-bone"
              style={{ fontSize: 'clamp(2.4rem, 7vw, 5.6rem)' }}
            >
              {project.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-base leading-[1.65] text-bone/85 sm:text-xl">
              {project.oneLiner}
            </p>

            {/* Primary Actions & Metadata Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>{project.liveLabel ?? 'Open Live Site'}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {isGame &&
                (project.promoChannels?.itch ? (
                  <a
                    href={project.promoChannels.itch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <ItchIcon className="h-4 w-4" />
                    <span>Download via itch.io</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-violet-bright/35 bg-violet/10 px-5 font-mono text-xs text-violet-bright">
                    <ItchIcon className="h-4 w-4" />
                    <span>itch.io Build (Android APK &amp; Desktop) · Coming Soon</span>
                  </span>
                ))}

              {project.visibility === 'public' && project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  View Source on GitHub ↗
                </a>
              )}
            </div>

            <div
              className="mt-8 grid grid-cols-1 gap-4 border-t pt-6 font-mono text-xs sm:grid-cols-3"
              style={{ borderColor: 'var(--line-dark)' }}
            >
              <div>
                <div className="text-muted-dark">STATUS</div>
                <div className="mt-1 text-bone">{project.status}</div>
              </div>
              <div>
                <div className="text-muted-dark">PLATFORMS</div>
                <div className="mt-1 text-bone">{project.platforms}</div>
              </div>
              <div>
                <div className="text-muted-dark">SOURCE CODE</div>
                <div className="mt-1 text-bone">
                  {project.visibility === 'private'
                    ? 'Private Repository (Showcase Only)'
                    : 'Public Repository'}
                </div>
              </div>
            </div>
          </header>

          {/* Hero Visual Frame */}
          {isGame ? (
            <GameMediaFrame project={project} />
          ) : (
            <div
              className="relative flex aspect-[16/10] flex-col overflow-hidden rounded-[18px] border border-violet-bright/20 shadow-2xl"
              style={{
                background: 'linear-gradient(145deg, #171028 0%, #0b0912 100%)',
              }}
            >
              <div
                className="relative z-[3] flex h-9 items-center justify-between border-b px-4 font-mono text-xs text-muted-dark"
                style={{
                  borderColor: 'var(--line-dark)',
                  background: 'rgba(7, 6, 11, 0.72)',
                }}
              >
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-bone/25" />
                  <span className="h-2 w-2 rounded-full bg-bone/25" />
                  <span className="h-2 w-2 rounded-full bg-bone/25" />
                </span>
                <span>{project.windowLabel}</span>
              </div>

              <div className="relative flex flex-1 flex-col items-center justify-center p-6 text-center">
                {coverSrc ? (
                  <img
                    src={coverSrc}
                    alt={`${project.title} showcase screenshot`}
                    width={1280}
                    height={800}
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 z-[2] h-full w-full object-cover"
                  />
                ) : (
                  <div className="rounded-2xl border border-dashed border-violet-bright/35 bg-obsidian/55 px-6 py-5">
                    <div className="font-display text-xl font-bold text-bone">
                      {project.title} — Media Slot
                    </div>
                    <p className="mt-1.5 font-mono text-xs text-violet-bright">
                      Sanitized UI screenshots coming soon · {project.galleryNote}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Warm Gallery Stone Case Study Narrative */}
      <div className="stone-surface">
        <section className="stone-chapter">
          <div className="mx-auto max-w-[1160px] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Main Narrative Column */}
            <div className="space-y-10 lg:col-span-8">
              {project.whyMade && (
                <section
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  <h2 className="m-0 mb-3 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    Why I Made It
                  </h2>
                  <p className="m-0 text-base leading-[1.7] text-ink sm:text-lg">
                    {project.whyMade}
                  </p>
                </section>
              )}

              {project.myPart && (
                <section
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  <h2 className="m-0 mb-3 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    My Part &amp; Craft Ownership
                  </h2>
                  <p className="m-0 text-base leading-[1.7] text-ink sm:text-lg">
                    {project.myPart}
                  </p>
                </section>
              )}

              {project.hardestProblem && (
                <section
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  <h2 className="m-0 mb-3 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    Hardest Problem &amp; How I Solved It
                  </h2>
                  <p className="m-0 text-base leading-[1.7] text-ink sm:text-lg">
                    {project.hardestProblem}
                  </p>
                </section>
              )}

              {project.highlights && project.highlights.length > 0 && (
                <section
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  <h2 className="m-0 mb-3 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    Highlights
                  </h2>
                  <ul className="m-0 list-disc space-y-2.5 pl-5 text-base leading-[1.65] text-ink">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Media Gallery Slot Ready for Real Captures */}
              <section
                className="border-t pt-6"
                style={{ borderColor: 'var(--line-stone)' }}
              >
                <h2 className="m-0 mb-3 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Screenshots &amp; Clips</span>
                </h2>
                {galleryItems.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {galleryItems.map((src, idx) => (
                      <figure
                        key={src}
                        className="m-0 overflow-hidden rounded-2xl border border-ink/15 bg-stone-2"
                      >
                        <img
                          src={src}
                          alt={`${project.title} screenshot ${idx + 1}`}
                          width={1280}
                          height={800}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </figure>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[1, 2].map((slot) => (
                      <div
                        key={slot}
                        className="flex aspect-[16/10] flex-col items-center justify-center rounded-2xl border border-dashed border-ink/20 bg-stone-2/60 p-5 text-center"
                      >
                        <span className="font-mono text-xs text-ink">
                          Gallery Slot 0{slot}
                        </span>
                        <span className="mt-1 font-mono text-xs text-muted-stone">
                          {project.galleryNote}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Right Sidebar: Tools + Game Promo Channels */}
            <aside className="space-y-8 lg:col-span-4">
              <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                <h2 className="m-0 mb-4 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tools &amp; Stack</span>
                </h2>
                <ul className="m-0 flex flex-wrap gap-2 p-0 list-none">
                  {project.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-ink/15 bg-stone px-3 py-1 font-mono text-xs text-ink"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              {isGame && project.promoChannels && (
                <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                  <h2 className="m-0 mb-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    Distribution &amp; Devlog Channels
                  </h2>
                  <p className="m-0 mb-4 text-sm leading-relaxed text-muted-stone">
                    Dedicated indie game channels are currently being set up — links go live as builds publish.
                  </p>
                  <div className="space-y-2.5 font-mono text-xs">
                    {(
                      [
                        ['itch.io', project.promoChannels.itch, <ItchIcon key="i" className="h-4 w-4" />],
                        ['YouTube', project.promoChannels.youtube, <YoutubeIcon key="y" className="h-4 w-4" />],
                        ['Twitter / X', project.promoChannels.x, <XIcon key="x" className="h-4 w-4" />],
                        ['Instagram', project.promoChannels.instagram, <InstagramIcon key="ig" className="h-4 w-4" />],
                      ] as const
                    ).map(([label, href, icon]) =>
                      href ? (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-[44px] items-center justify-between rounded-xl border border-ink/15 bg-stone px-3.5 py-2 text-ink transition-colors hover:border-violet-deep hover:text-violet-deep"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            {icon}
                            <span>{label}</span>
                          </span>
                          <span>Open ↗</span>
                        </a>
                      ) : (
                        <div
                          key={label}
                          className="flex min-h-[44px] items-center justify-between rounded-xl border border-ink/10 bg-stone/60 px-3.5 py-2 text-muted-stone"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            {icon}
                            <span>{label}</span>
                          </span>
                          <span>Coming Soon</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                <h2 className="m-0 mb-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                  Interested in the craft?
                </h2>
                <p className="m-0 mb-4 text-sm leading-relaxed text-muted-stone">
                  Happy to walk through design decisions, architecture, or gameplay demos in an interview or chat.
                </p>
                <Link to="/cv" className="btn-dark-on-stone w-full">
                  View CV / Contact →
                </Link>
              </div>
            </aside>
          </div>

          {/* Previous / Next Showcase Navigation */}
          <nav
            aria-label="Adjacent showcases"
            className="mx-auto mt-16 grid max-w-[1160px] grid-cols-1 gap-4 border-t pt-8 sm:grid-cols-2"
            style={{ borderColor: 'var(--line-stone)' }}
          >
            <Link
              to={`/projects/${prev.slug}`}
              className="group rounded-2xl border border-ink/12 bg-[#f5f0e6] p-5 transition-colors hover:border-violet-deep"
            >
              <div className="font-mono text-xs uppercase text-muted-stone">
                ← Previous Showcase
              </div>
              <div className="mt-1 font-display text-xl font-bold text-ink transition-colors group-hover:text-violet-deep">
                {prev.title}
              </div>
            </Link>

            <Link
              to={`/projects/${next.slug}`}
              className="group rounded-2xl border border-ink/12 bg-[#f5f0e6] p-5 text-left transition-colors hover:border-violet-deep sm:text-right"
            >
              <div className="font-mono text-xs uppercase text-muted-stone">
                Next Showcase →
              </div>
              <div className="mt-1 font-display text-xl font-bold text-ink transition-colors group-hover:text-violet-deep">
                {next.title}
              </div>
            </Link>
          </nav>
        </section>
      </div>
    </article>
  );
};
