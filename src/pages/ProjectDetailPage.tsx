import React from 'react';
import { ArrowLeft, ArrowUpRight, Download, Layers, Lock, Wrench } from 'lucide-react';
import { STUDIO_CHANNELS } from '../data/profile';
import {
  getAdjacentProjects,
  getMediaCaption,
  getProjectBySlug,
  getProjectCover,
  getProjectMedia,
} from '../data/projects';
import { Link } from '../lib/router';
import { GameMediaFrame } from '../components/GameMediaFrame';
import {
  InstagramIcon,
  ItchIcon,
  TiktokIcon,
  XIcon,
  YoutubeIcon,
} from '../components/Icons';
import { SystemVisualStage } from '../components/SystemVisualStage';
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
  const studioLinks = [
    project.promoChannels?.youtube
      ? { label: 'YouTube', href: project.promoChannels.youtube, Icon: YoutubeIcon }
      : null,
    project.promoChannels?.x
      ? { label: 'X', href: project.promoChannels.x, Icon: XIcon }
      : null,
    project.promoChannels?.instagram
      ? { label: 'Instagram', href: project.promoChannels.instagram, Icon: InstagramIcon }
      : null,
    project.promoChannels?.tiktok
      ? { label: 'TikTok', href: project.promoChannels.tiktok, Icon: TiktokIcon }
      : null,
    project.promoChannels?.itch
      ? { label: 'itch.io', href: project.promoChannels.itch, Icon: ItchIcon }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <article className="relative z-[12]">
      {/* Dark / Plum Hero Showcase Band */}
      <section
        className={isGame ? 'games-chapter' : 'work-chapter'}
        style={{
          paddingTop: 'clamp(108px, 13vw, 158px)',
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
              className="m-0 font-display font-extrabold leading-[0.94] tracking-[-0.04em] text-bone"
              style={{ fontSize: 'clamp(2.2rem, 6.4vw, 5.2rem)' }}
            >
              {project.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-base leading-[1.65] text-bone/85 sm:text-xl">
              {project.oneLiner}
            </p>

            {/* Primary Actions: Live Links or Direct Game Downloads */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.builds?.map((b) => (
                <a
                  key={b.url}
                  href={b.url}
                  download
                  className={b.primary ? 'btn-primary' : 'btn-ghost'}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{b.label}</span>
                  <span className="font-mono text-xs opacity-75">
                    ({b.version} · {b.size})
                  </span>
                </a>
              ))}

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

            {project.buildNote && (
              <p className="m-0 mt-3.5 font-mono text-xs text-muted-dark">{project.buildNote}</p>
            )}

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
                    ? 'Private Repository (Showcase & Builds)'
                    : 'Public Repository'}
                </div>
              </div>
            </div>
          </header>

          {/* Hero Visual Frame */}
          {isGame ? (
            <GameMediaFrame project={project} priority />
          ) : (
            <div
              className="relative flex flex-col overflow-hidden rounded-[18px] border border-violet-bright/20 shadow-2xl"
              style={{
                background:
                  'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(124, 58, 237, 0.2), transparent 65%), linear-gradient(150deg, #140e24 0%, #09070f 100%)',
              }}
            >
              <div
                className="relative z-[3] flex h-10 items-center justify-between border-b px-4 font-mono text-xs text-muted-dark"
                style={{
                  borderColor: 'var(--line-dark)',
                  background: 'rgba(7, 6, 11, 0.72)',
                }}
              >
                <span>{project.windowLabel}</span>
                <span className="text-violet-bright">{project.status}</span>
              </div>

              {coverSrc ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07060b]">
                  <img
                    src={coverSrc}
                    alt={`${project.title} showcase screenshot`}
                    width={1280}
                    height={800}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="spec-grid-bg">
                  <div className="mx-auto max-w-[780px] p-4 sm:p-6">
                    <SystemVisualStage project={project} />
                  </div>
                  {project.systemSpecs && project.systemSpecs.length > 0 && (
                    <dl className="m-0 grid grid-cols-1 gap-4 border-t border-bone/12 bg-obsidian/70 p-6 sm:grid-cols-3">
                      {project.systemSpecs.map((spec) => (
                        <div
                          key={spec.label}
                          className="rounded-xl border border-bone/12 bg-obsidian/70 p-4 backdrop-blur-sm"
                        >
                          <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-violet-bright">
                            {spec.label}
                          </dt>
                          <dd className="m-0 mt-2 font-mono text-sm leading-relaxed text-bone">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Warm Gallery Stone Case Study Narrative */}
      <div className="stone-surface">
        <section className="stone-chapter">
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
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

              {/* Real Captured Media Gallery (only shown when real captures exist) */}
              {mediaList.length > 0 && (
                <section
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  <h2 className="m-0 mb-4 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Captured Stills</span>
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {mediaList.map((src, idx) => {
                      const caption = getMediaCaption(
                        project,
                        src,
                        `${project.title} screenshot ${idx + 1}`
                      );
                      return (
                        <figure
                          key={src}
                          className="m-0 overflow-hidden rounded-2xl border border-ink/15 bg-[#090610]"
                        >
                          <img
                            src={src}
                            alt={`${project.title} — ${caption}`}
                            width={960}
                            height={540}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-contain"
                          />
                          <figcaption className="border-t border-bone/10 bg-[#0d0917] px-3.5 py-2 font-mono text-[11px] text-bone/80">
                            {caption}
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sidebar: Tools + Direct Builds */}
            <aside className="space-y-8 lg:col-span-4">
              <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                <h2 className="m-0 mb-4 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tools &amp; Stack</span>
                </h2>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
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

              {isGame && project.liveUrl && (
                <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                  <h2 className="m-0 mb-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    Play Live
                  </h2>
                  <p className="m-0 mb-4 text-sm leading-relaxed text-muted-stone">
                    Runs directly in desktop and mobile browsers — zero download or sign-up.
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark-on-stone w-full justify-between"
                  >
                    <span>{project.liveLabel ?? 'Play in Browser'}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}

              {project.builds && project.builds.length > 0 && (
                <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                  <h2 className="m-0 mb-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                    Direct Builds
                  </h2>
                  <p className="m-0 mb-4 text-sm leading-relaxed text-muted-stone">
                    Hosted directly on <span className="font-mono">games.michaeltandeas.me</span>.
                  </p>
                  <div className="space-y-2.5 font-mono text-xs">
                    {project.builds.map((b) => (
                      <a
                        key={b.url}
                        href={b.url}
                        download
                        className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-ink/15 bg-stone px-3.5 py-2 text-ink transition-colors hover:border-violet-deep hover:text-violet-deep"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{b.label}</span>
                        </span>
                        <span className="text-[11px] opacity-80">
                          {b.version} · {b.size}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {isGame && studioLinks.length > 0 && (
                <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                  <div className="mb-3 flex items-center gap-2.5">
                    <img
                      src="/images/aquagecko-emblem.webp"
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="h-7 w-7 shrink-0 rounded-full border border-ink/15 bg-[#090710] object-cover"
                    />
                    <h2 className="m-0 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                      {STUDIO_CHANNELS.name}
                    </h2>
                  </div>
                  <p className="m-0 mb-4 text-sm leading-relaxed text-muted-stone">
                    Devlogs, gameplay clips, and release updates.
                  </p>
                  <nav
                    aria-label="AquaGecko Studio channels"
                    className="grid grid-cols-2 gap-2 font-mono text-xs"
                  >
                    {studioLinks.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-ink/15 bg-stone px-3.5 py-2 text-ink transition-colors hover:border-violet-deep hover:text-violet-deep"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span>{label}</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              <div className="rounded-2xl border border-ink/12 bg-[#f5f0e6] p-6">
                <h2 className="m-0 mb-2 font-mono text-xs font-normal uppercase tracking-[0.08em] text-violet-deep">
                  Interested in the craft?
                </h2>
                <p className="m-0 mb-4 text-sm leading-relaxed text-muted-stone">
                  Happy to walk through design decisions, architecture, or gameplay demos in an
                  interview or chat.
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
