import React, { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Lock } from 'lucide-react';
import { CRAFT_GROUPS, EDUCATION, INVOLVEMENT, NOW_ITEMS, PROFILE } from '../data/profile';
import { GAMES, SYSTEMS, getProjectCover } from '../data/projects';
import type { ShowcaseProject } from '../data/types';
import { Link } from '../lib/router';
import { GameShowcaseStage } from '../components/GameShowcaseStage';
import { GithubIcon, LinkedinIcon } from '../components/Icons';

type GameTabKey = 'overview' | 'role' | 'detail';

export const HomePage: React.FC = () => {
  const [gameTabs, setGameTabs] = useState<Record<string, GameTabKey>>({
    'sect-ascendant': 'overview',
    'what-was-forgotten': 'overview',
  });

  const getGameTabCopy = (game: ShowcaseProject, tab: GameTabKey) => {
    if (tab === 'role') return game.myPart ?? game.oneLiner;
    if (tab === 'detail') return game.hardestProblem ?? game.whyMade ?? game.oneLiner;
    return game.oneLiner;
  };

  return (
    <>
      {/* ============================================================
          HERO — CLEAN ARCHITECTURAL PRECISION (ZERO GIMMICKS)
         ============================================================ */}
      <section className="relative overflow-x-clip border-b border-line px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
        <div
          className="hero-grid-bg pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1120px]">
          <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 whitespace-nowrap text-fg">
              <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
              <span>@{PROFILE.handle} · {PROFILE.location}</span>
            </span>
            <span className="rounded-full border border-line bg-surface px-3 py-1 whitespace-nowrap">
              UKRIDA Informatics
            </span>
            <span className="rounded-full border border-line bg-surface px-3 py-1 whitespace-nowrap">
              GSA Indonesia &apos;26
            </span>
          </div>

          <h1
            className="m-0 max-w-[20ch] font-display font-extrabold tracking-[-0.035em] text-fg"
            style={{ fontSize: 'clamp(2.2rem, 5.4vw, 4.35rem)', lineHeight: 1.04 }}
          >
            {PROFILE.name}.{' '}
            <span className="text-muted">
              Indie game maker, Linux tinkerer &amp; AI builder.
            </span>
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-[1.65] text-muted sm:text-lg">
            {PROFILE.headline} I piece together engines, home servers, and AI tools to ship playable
            games and self-hosted software.
          </p>

          {/* Ethiack-inspired split tactile CTA + quiet links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/#games"
              className="group inline-flex min-h-[44px] items-center overflow-hidden rounded-[10px] border border-line-strong bg-surface text-sm font-semibold text-fg transition-colors hover:border-accent"
            >
              <span className="px-4 py-2.5">Play My Games</span>
              <span
                className="flex h-[44px] w-[42px] items-center justify-center bg-accent text-[#09090e] transition-colors group-hover:brightness-110"
                style={{ color: 'var(--accent-ink)' }}
                aria-hidden="true"
              >
                <ArrowDown className="h-4 w-4" />
              </span>
            </Link>

            <Link to="/cv" className="btn-secondary">
              <span>Read &amp; Print CV</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-1.5 pl-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Instant Visual Strip: Two Shipped Playable Games */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2">
            {GAMES.map((game, idx) => {
              const cover = getProjectCover(game.slug);
              const primaryBuild = game.builds?.[0];
              return (
                <Link
                  key={game.slug}
                  to={`/#game-${game.slug}`}
                  className="surface-card group flex items-center gap-4 rounded-2xl p-3 sm:p-3.5"
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-[#07070b] sm:h-24 sm:w-36">
                    {cover && (
                      <img
                        src={cover}
                        alt={`${game.title} gameplay preview`}
                        width={320}
                        height={200}
                        fetchPriority={idx === 0 ? 'high' : undefined}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-live" aria-hidden="true" />
                      <span>{game.status}</span>
                    </div>
                    <div className="mt-0.5 font-display text-base font-bold leading-snug text-fg transition-colors group-hover:text-accent sm:mt-1 sm:text-lg">
                      {game.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-muted sm:mt-1 sm:text-xs">
                      {primaryBuild
                        ? `${primaryBuild.platform} · ${primaryBuild.size}${
                            game.builds && game.builds.length > 1
                              ? ` + ${game.builds.length - 1} more`
                              : ''
                          }`
                        : game.platforms}
                    </div>
                  </div>

                  <ArrowRight
                    className="mr-1 h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 01 — INDIE GAMES (REAL GAMEPLAY + DIRECT BUILDS)
         ============================================================ */}
      <section id="games" className="scroll-mt-24 border-b border-line px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <p className="m-0 font-mono text-xs uppercase tracking-[0.08em] text-accent">
                01 / Indie Games
              </p>
              <h2 className="m-0 mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg sm:text-4xl">
                Built &amp; Playable
              </h2>
            </div>
            <p className="m-0 max-w-[44ch] text-sm leading-relaxed text-muted sm:text-right">
              Real in-engine gameplay captures and direct playable builds hosted on my Debian home
              server. Source repositories remain private.
            </p>
          </div>

          <div className="space-y-8 sm:space-y-10">
            {GAMES.map((game) => {
              const currentTab = gameTabs[game.slug] ?? 'overview';
              const detailLabel = game.hardestProblem ? 'Hardest Problem' : 'Why I Made It';

              return (
                <article
                  key={game.slug}
                  id={`game-${game.slug}`}
                  className="surface-card scroll-mt-24 rounded-2xl p-4 sm:p-6 lg:p-7"
                >
                  <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-9">
                    {/* Left: Interactive Real Media & Gameplay Stage */}
                    <div className="lg:col-span-7">
                      <GameShowcaseStage project={game} />
                    </div>

                    {/* Right: Details, Tabs & Direct Game Downloads */}
                    <div className="flex flex-col lg:col-span-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-accent">
                          {game.index} · {game.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-fg">
                          <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
                          <span>{game.status}</span>
                        </span>
                      </div>

                      <h3 className="m-0 mt-3 font-display text-2xl font-extrabold tracking-[-0.025em] text-fg sm:text-3xl">
                        {game.title}
                      </h3>

                      {/* Segmented Detail Tabs */}
                      <div
                        className="mt-5 inline-flex w-fit rounded-xl border border-line bg-surface-2 p-1"
                        role="tablist"
                        aria-label={`${game.title} details`}
                      >
                        {(
                          [
                            ['overview', 'Overview'],
                            ['role', 'My Part'],
                            ['detail', detailLabel],
                          ] as const
                        ).map(([key, label]) => {
                          const selected = currentTab === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() =>
                                setGameTabs((prev) => ({ ...prev, [game.slug]: key }))
                              }
                              className={`min-h-[34px] whitespace-nowrap rounded-lg px-2.5 font-mono text-[11px] transition-colors sm:px-3 sm:text-xs ${
                                selected
                                  ? 'bg-surface text-fg shadow-sm'
                                  : 'text-muted hover:text-fg'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>

                      <p className="m-0 mt-4 min-h-[88px] text-[15px] leading-[1.68] text-muted">
                        {getGameTabCopy(game, currentTab)}
                      </p>

                      {/* Tools */}
                      <ul className="m-0 mt-5 flex list-none flex-wrap gap-1.5 p-0">
                        {game.tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>

                      {/* Real Download Builds */}
                      {game.builds && game.builds.length > 0 && (
                        <div className="mt-6 border-t border-line pt-5">
                          <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                            <span>Direct Download</span>
                            <span className="inline-flex items-center gap-1">
                              <Lock className="h-3 w-3" aria-hidden="true" />
                              Private Source
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2.5">
                            {game.builds.map((b) => (
                              <a
                                key={b.url}
                                href={b.url}
                                download
                                className={b.primary ? 'btn-accent flex-1 sm:flex-none' : 'btn-secondary flex-1 sm:flex-none'}
                              >
                                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>{b.label}</span>
                                <span className="font-mono text-[11px] opacity-80">
                                  ({b.size})
                                </span>
                              </a>
                            ))}
                          </div>

                          {game.buildNote && (
                            <p className="m-0 mt-3 text-xs leading-relaxed text-muted-2">
                              {game.buildNote}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="mt-5 flex flex-col gap-1.5 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <Link
                          to={`/projects/${game.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent transition-colors hover:text-accent-strong"
                        >
                          <span>Full Showcase &amp; Gallery</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <span className="font-mono text-[11px] text-muted-2">{game.platforms}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 02 — SELECTED SYSTEMS & ENGINEERING (CLEAN BENTO)
         ============================================================ */}
      <section id="projects" className="scroll-mt-24 border-b border-line px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <p className="m-0 font-mono text-xs uppercase tracking-[0.08em] text-accent">
                02 / Systems &amp; Software
              </p>
              <h2 className="m-0 mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg sm:text-4xl">
                Selected Engineering
              </h2>
            </div>
            <p className="m-0 max-w-[44ch] text-sm leading-relaxed text-muted sm:text-right">
              Home-server AI tooling, published Android apps, hackathon finalists, and full-stack
              web platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {SYSTEMS.map((proj) => (
              <article
                key={proj.slug}
                className="surface-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-muted">
                      {proj.index} · {proj.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-[11px] text-fg">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          proj.statusTone === 'live'
                            ? 'bg-live'
                            : proj.statusTone === 'progress'
                              ? 'bg-accent'
                              : 'bg-muted-2'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{proj.status}</span>
                    </span>
                  </div>

                  <h3 className="m-0 mt-3 font-display text-xl font-bold tracking-[-0.02em] text-fg sm:text-2xl">
                    {proj.title}
                  </h3>

                  <p className="m-0 mt-2.5 text-sm leading-[1.68] text-muted">{proj.oneLiner}</p>

                  {(proj.hardestProblem || proj.highlights?.[0]) && (
                    <p className="m-0 mt-4 border-l-2 border-accent/60 pl-3 text-xs leading-relaxed text-muted-2">
                      {proj.hardestProblem
                        ? `Key challenge: ${proj.hardestProblem}`
                        : proj.highlights?.[0]}
                    </p>
                  )}

                  <ul className="m-0 mt-5 flex list-none flex-wrap gap-1.5 p-0">
                    {proj.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-semibold transition-opacity hover:opacity-90"
                        style={{ color: 'var(--accent-ink)' }}
                      >
                        <span>{proj.liveLabel ?? 'Open Live'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <Link
                      to={`/projects/${proj.slug}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-fg transition-colors hover:text-accent"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-2">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>Private Source</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 03 — ABOUT, NOW, RECOGNITION & HONEST CRAFT
         ============================================================ */}
      <section id="about" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <p className="m-0 font-mono text-xs uppercase tracking-[0.08em] text-accent">
            03 / About &amp; Background
          </p>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Tightly-framed Portrait Card */}
            <div className="lg:col-span-4">
              <figure className="surface-card m-0 overflow-hidden rounded-2xl p-2.5">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-xl bg-surface-2">
                  <picture>
                    <source srcSet="/profile.webp" type="image/webp" />
                    <img
                      src="/profile.jpg"
                      alt="Michael Tandeas in Jakarta"
                      width={768}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full scale-[1.08] object-cover object-[50%_22%] brightness-[0.94] contrast-[1.04] saturate-[0.96]"
                    />
                  </picture>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 90% 85% at 50% 42%, transparent 55%, rgba(9, 9, 14, 0.32) 100%)',
                    }}
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-2 pt-3 pb-1 font-mono text-xs text-muted">
                  <span className="font-medium text-fg">{PROFILE.name}</span>
                  <span>@{PROFILE.handle} · Jakarta</span>
                </figcaption>
              </figure>
            </div>

            {/* Authentic Voice + Now Grid */}
            <div className="lg:col-span-8">
              <h2 className="m-0 font-display text-2xl font-bold leading-[1.25] tracking-[-0.025em] text-fg sm:text-3xl">
                {PROFILE.aboutParagraph}
              </h2>

              <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-muted">
                {PROFILE.aboutSecondary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {NOW_ITEMS.map((item) => (
                  <div
                    key={item.kicker}
                    className="rounded-xl border border-line bg-surface p-4"
                  >
                    <div className="font-mono text-[11px] text-accent">{item.kicker}</div>
                    <h3 className="m-0 mt-1.5 font-display text-sm font-bold text-fg">
                      {item.title}
                    </h3>
                    <p className="m-0 mt-1.5 text-xs leading-relaxed text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recognition & Honest Craft Ledger */}
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
                Recognition &amp; Roles
              </div>
              <h3 className="m-0 mt-1.5 font-display text-xl font-bold tracking-tight text-fg">
                Things I&apos;ve Done
              </h3>

              <div className="mt-5 divide-y divide-line">
                {INVOLVEMENT.map((item) => (
                  <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="m-0 text-sm font-semibold text-fg sm:text-[15px]">
                        {item.title}
                      </h4>
                      <span className="font-mono text-xs text-accent">{item.period}</span>
                    </div>
                    <p className="m-0 mt-1 text-sm leading-relaxed text-muted">{item.summary}</p>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                      >
                        <span>{item.linkLabel ?? 'View Link'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
                Honest Craft
              </div>
              <h3 className="m-0 mt-1.5 font-display text-xl font-bold tracking-tight text-fg">
                What I Do &amp; Own
              </h3>

              <div className="mt-5 divide-y divide-line">
                {CRAFT_GROUPS.map((group) => (
                  <div key={group.index} className="py-4 first:pt-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="m-0 text-sm font-semibold text-fg sm:text-[15px]">
                        {group.title}
                      </h4>
                      <span className="font-mono text-xs text-muted-2">{group.index}</span>
                    </div>
                    <p className="m-0 mt-1 text-sm leading-relaxed text-muted">{group.summary}</p>
                  </div>
                ))}

                <div className="pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="m-0 text-sm font-semibold text-fg sm:text-[15px]">Education</h4>
                    <span className="font-mono text-xs text-accent">{EDUCATION.period}</span>
                  </div>
                  <p className="m-0 mt-1 text-sm leading-relaxed text-muted">
                    {EDUCATION.institution} — {EDUCATION.degree}, {EDUCATION.location}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
