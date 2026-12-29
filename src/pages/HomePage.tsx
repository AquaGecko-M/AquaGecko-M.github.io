import React, { useEffect, useRef, useState } from 'react';
import {
  CRAFT_GROUPS,
  EDUCATION,
  INVOLVEMENT,
  NOW_ITEMS,
  PROFILE,
  STUDIO_CHANNELS,
} from '../data/profile';
import { GAMES, SYSTEMS, getProjectCover } from '../data/projects';
import type { ShowcaseProject } from '../data/types';
import { Link } from '../lib/router';
import { HeroWarpingMesh } from '../components/HeroWarpingMesh';
import { GameMediaFrame } from '../components/GameMediaFrame';
import { ScrambleText } from '../components/ScrambleText';

const MANIFESTO_SEGMENTS: Array<{ text: string; em?: boolean }> = [
  { text: "I'm an Informatics student in Jakarta " },
  { text: 'who loves diving deep into whatever ' },
  { text: 'new idea catches my interest—' },
  { text: 'combining ' },
  { text: 'tools, engines, and AI ', em: true },
  { text: "to shape something that's truly mine." },
];

const MARQUEE_ITEMS = [
  'Sect Ascendant v0.3.2',
  'Offline Mandarin RPG',
  'What Was Forgotten',
  'Momo AI Workstation',
  'SnapBudget on Google Play',
  "GSA Indonesia '26",
];

type GameTabKey = 'overview' | 'role' | 'detail';

const SystemPreviewWindow: React.FC<{ project: ShowcaseProject }> = ({ project }) => {
  const coverSrc = getProjectCover(project.slug);

  return (
    <div
      key={project.slug}
      className="stage-anim flex flex-col gap-5"
    >
      <div
        className="relative flex aspect-[16/10] flex-col overflow-hidden rounded-[13px] border border-violet-bright/20"
        style={{
          background: 'linear-gradient(145deg, #171028 0%, #0b0912 100%)',
        }}
      >
        <div
          className="relative z-[3] flex h-[30px] items-center justify-between border-b px-3 font-mono text-xs text-muted-dark"
          style={{
            borderColor: 'var(--line-dark)',
            background: 'rgba(7, 6, 11, 0.65)',
          }}
        >
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-bone/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-bone/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-bone/25" />
          </span>
          <span className="truncate text-[11px]">{project.windowLabel}</span>
        </div>

        <div className="relative flex flex-1 flex-col justify-between overflow-hidden p-4 sm:p-5">
          {coverSrc ? (
            <img
              src={coverSrc}
              alt={`${project.title} sanitized UI screenshot`}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 z-[2] h-full w-full object-cover"
            />
          ) : (
            <div className="relative z-[1] flex h-full flex-col justify-between">
              <div className="w-fit rounded-lg border border-dashed border-violet-bright/30 bg-obsidian/50 px-3 py-1.5 font-mono text-xs text-violet-bright">
                UI Preview Slot · {project.galleryNote}
              </div>
              <div>
                <div className="mb-1 font-mono text-xs text-muted-dark">
                  {project.index} // {project.category}
                </div>
                <div
                  className="font-display font-extrabold leading-none tracking-[-0.025em] text-bone"
                  style={{ fontSize: 'clamp(1.35rem, 2.2vw, 2rem)' }}
                >
                  {project.title}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="m-0 text-[15px] leading-[1.62] text-bone/85">{project.oneLiner}</p>

      {(project.hardestProblem || project.highlights?.[0]) && (
        <p className="m-0 border-l-2 border-violet pl-3.5 text-sm leading-[1.56] text-muted-dark">
          {project.hardestProblem
            ? `Hardest problem: ${project.hardestProblem}`
            : project.highlights?.[0]}
        </p>
      )}

      <div className="font-mono text-xs leading-relaxed text-muted-dark">
        {project.tools.join(' · ')}
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
        style={{ borderColor: 'var(--line-dark)' }}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              {project.liveLabel ?? 'Visit Live'} ↗
            </a>
          ) : null}
          <Link
            to={`/projects/${project.slug}`}
            className={project.liveUrl ? 'btn-ghost' : 'btn-primary'}
          >
            Case Study →
          </Link>
        </div>

        <span className="font-mono text-xs text-muted-dark">
          {project.visibility === 'private' ? 'Private Source' : 'Open Source'}
        </span>
      </div>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const heroStickyRef = useRef<HTMLElement>(null);
  const heroGlowRef = useRef<HTMLDivElement>(null);
  const risingSheetRef = useRef<HTMLDivElement>(null);
  const krLeftRef = useRef<HTMLSpanElement>(null);
  const krRightRef = useRef<HTMLSpanElement>(null);
  const portraitRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const scrollVelRef = useRef(0);

  const [litWords, setLitWords] = useState<number>(MANIFESTO_SEGMENTS.length);
  const [gameTabs, setGameTabs] = useState<Record<string, GameTabKey>>({
    'sect-ascendant': 'overview',
    'what-was-forgotten': 'overview',
  });
  const [activeSystemIdx, setActiveSystemIdx] = useState(0);

  // Scroll choreography: hero recede, rising sheet corners, opposing kinetic rail, scroll-lit manifesto, portrait parallax
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      scrollVelRef.current = Math.min(24, Math.max(-24, (y - lastY) * 0.45));
      lastY = y;

      if (reduced) {
        setLitWords(MANIFESTO_SEGMENTS.length);
        return;
      }

      const vh = window.innerHeight;
      const hp = Math.min(1, Math.max(0, y / (vh * 0.95)));

      if (heroStickyRef.current) {
        heroStickyRef.current.style.transform = `scale(${(1 - hp * 0.065).toFixed(4)})`;
        heroStickyRef.current.style.opacity = `${(1 - hp * 0.6).toFixed(3)}`;
      }
      if (risingSheetRef.current) {
        const rad = Math.max(0, Math.round(38 * (1 - Math.min(1, y / (vh * 0.72)))));
        risingSheetRef.current.style.borderTopLeftRadius = `${rad}px`;
        risingSheetRef.current.style.borderTopRightRadius = `${rad}px`;

        const sr = risingSheetRef.current.getBoundingClientRect();
        const railP = Math.max(-1, Math.min(1, (sr.top - vh * 0.35) / vh));
        if (krLeftRef.current) {
          krLeftRef.current.style.transform = `translate3d(${(railP * -42).toFixed(1)}px, 0, 0)`;
        }
        if (krRightRef.current) {
          krRightRef.current.style.transform = `translate3d(${(railP * 42).toFixed(1)}px, 0, 0)`;
        }
      }

      if (manifestoRef.current) {
        const mr = manifestoRef.current.getBoundingClientRect();
        const mp = Math.min(1, Math.max(0, (vh * 0.85 - mr.top) / (vh * 0.58)));
        setLitWords(Math.max(1, Math.ceil(mp * MANIFESTO_SEGMENTS.length)));
      }

      if (portraitRef.current && window.innerWidth > 900) {
        const pr = portraitRef.current.getBoundingClientRect();
        const offset = (pr.top + pr.height * 0.5 - vh * 0.5) * -0.055;
        portraitRef.current.style.transform = `translate3d(0, ${Math.max(
          -28,
          Math.min(28, offset)
        ).toFixed(1)}px, 0)`;
      } else if (portraitRef.current) {
        portraitRef.current.style.transform = 'none';
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Velocity-reactive marquee loop
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let pos = 0;
    let paused = false;
    let rafId = 0;

    const parent = track.parentElement;
    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };
    parent?.addEventListener('mouseenter', onEnter);
    parent?.addEventListener('mouseleave', onLeave);

    const step = () => {
      const half = track.scrollWidth / 2;
      if (!paused && half > 0) {
        pos -= 0.72 + Math.abs(scrollVelRef.current) * 0.16;
        if (pos <= -half) pos += half;
        track.style.transform = `translate3d(${pos}px, 0, 0)`;
      }
      scrollVelRef.current *= 0.92;
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      parent?.removeEventListener('mouseenter', onEnter);
      parent?.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // IntersectionObserver for masked line reveals & expanding leader lines
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-inview');
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleSurfaceLight = (
    e: React.PointerEvent<HTMLElement>,
    varX: string,
    varY: string
  ) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(varX, `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty(varY, `${e.clientY - r.top}px`);
  };

  const handleHeroLight = (e: React.PointerEvent<HTMLElement>) => {
    if (!heroGlowRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    heroGlowRef.current.style.setProperty('--hx', `${e.clientX - r.left}px`);
    heroGlowRef.current.style.setProperty('--hy', `${e.clientY - r.top}px`);
  };

  const renderKineticWord = (word: string) =>
    word.split('').map((ch, idx) => (
      <span key={`${word}-${idx}`} className="k-char">
        {ch}
      </span>
    ));

  const getGameTabCopy = (game: ShowcaseProject, tab: GameTabKey) => {
    if (tab === 'role') return game.myPart ?? game.oneLiner;
    if (tab === 'detail') return game.hardestProblem ?? game.whyMade ?? game.oneLiner;
    return game.oneLiner;
  };

  const activeSystem = SYSTEMS[activeSystemIdx] ?? SYSTEMS[0];

  return (
    <>
      {/* CHAPTER 01: STICKY INTERACTIVE WARPING-MESH HERO */}
      <div className="hero-track" id="top">
        <section
          ref={heroStickyRef}
          className="hero"
          onPointerMove={handleHeroLight}
          aria-label="Introduction"
        >
          <div ref={heroGlowRef} className="hero__glow" aria-hidden="true" />
          <HeroWarpingMesh hostRef={heroStickyRef} />

          <div className="hero__inner">
            <div className="hero__eyebrow">
              <span>
                @{PROFILE.handle} · {PROFILE.location}
              </span>
              <span className="hi">Google Student Ambassador &apos;26 · UKRIDA Informatics</span>
            </div>

            <h1 className="hero__title" aria-label={PROFILE.name}>
              <span className="mask-line">
                <span className="mask-inner">{renderKineticWord(PROFILE.firstName)}</span>
              </span>
              <span className="mask-line">
                <span className="mask-inner">{renderKineticWord(PROFILE.lastName)}</span>
              </span>
            </h1>
          </div>

          <div className="hero__footer">
            <p className="hero__desc">{PROFILE.headline}</p>

            <div className="hero__right">
              <Link to="/projects/sect-ascendant" className="hero__now">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: 'var(--mint)' }}
                  aria-hidden="true"
                />
                <span>
                  Now: <b>Sect Ascendant</b>
                </span>
                <span className="tag">v0.3.2</span>
              </Link>

              <Link to="/#about" className="scroll-cue">
                <ScrambleText text="Scroll" />
                <span className="scroll-cue__arrows" aria-hidden="true">
                  <svg viewBox="0 0 14 16" fill="none">
                    <path
                      d="M7 1v13M2 9.5 7 14.5l5-5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  </svg>
                  <svg viewBox="0 0 14 16" fill="none">
                    <path
                      d="M7 1v13M2 9.5 7 14.5l5-5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* RISING WARM STONE SHEET (GLIDES OVER HERO) */}
      <div ref={risingSheetRef} className="rising-sheet">
        <div className="marquee-band" aria-hidden="true">
          <div ref={marqueeTrackRef} className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-item">
                {MARQUEE_ITEMS.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <span className="marquee-sep">✦</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* CHAPTER 02: REACTIVE WARM STONE ABOUT */}
        <div
          className="stone-surface"
          onPointerMove={(e) => handleSurfaceLight(e, '--sx', '--sy')}
        >
          <section id="about" className="stone-chapter">
            <div className="kinetic-rail" aria-hidden="true">
              <span ref={krLeftRef}>BUILD · TINKER</span>
              <span ref={krRightRef}>PLAY · SHIP</span>
            </div>

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="chapter-label m-0 font-normal">01 — About</h2>
                <figure ref={portraitRef} className="portrait-wrap">
                  <div className="portrait-wrap__media">
                    <picture>
                      <source srcSet="/profile.webp" type="image/webp" />
                      <img
                        src="/profile.jpg"
                        alt="Michael Tandeas in Jakarta"
                        width={768}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                    <div className="portrait-wrap__scrim" />
                    <figcaption className="portrait-wrap__tag">
                      <span>{PROFILE.name}</span>
                      <span>
                        @{PROFILE.handle} · Jakarta
                      </span>
                    </figcaption>
                  </div>
                </figure>
              </div>

              <div className="lg:col-span-7">
                <p
                  ref={manifestoRef}
                  className="m-0 max-w-[27ch] font-normal leading-[1.24] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(1.5rem, 2.9vw, 2.75rem)' }}
                >
                  {MANIFESTO_SEGMENTS.map((seg, idx) => (
                    <span
                      key={idx}
                      className={`scroll-word ${seg.em ? 'is-em' : ''} ${
                        idx < litWords ? 'is-lit' : ''
                      }`}
                    >
                      {seg.text}
                    </span>
                  ))}
                </p>

                <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.65] text-muted-stone">
                  {PROFILE.aboutSecondary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link to="/cv" className="btn-dark-on-stone">
                    Read &amp; Print CV →
                  </Link>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-ink/20 px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-violet-deep hover:text-violet-deep"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-ink/20 px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-violet-deep hover:text-violet-deep"
                  >
                    LinkedIn ↗
                  </a>
                </div>

                <div
                  className="mt-12 grid grid-cols-1 gap-5 border-t pt-7 md:grid-cols-3"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  {NOW_ITEMS.map((item) => (
                    <div
                      key={item.kicker}
                      className="rounded-xl p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-deep/5"
                    >
                      <div className="mb-2 font-mono text-xs text-violet-deep">
                        {item.kicker}
                      </div>
                      <h3 className="m-0 mb-1.5 text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="m-0 text-sm leading-[1.54] text-muted-stone">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* CHAPTER 03: SMOKED PLUM INDIE GAME THEATER */}
      <section
        id="games"
        className="games-chapter"
        onPointerMove={(e) => handleSurfaceLight(e, '--gx', '--gy')}
      >
        <div
          className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b pb-10 sm:mb-20 sm:pb-14"
          style={{ borderColor: 'var(--line-dark)' }}
          data-reveal
        >
          <h2
            className="m-0 font-display font-extrabold uppercase leading-[0.89] tracking-[-0.042em]"
            style={{ fontSize: 'clamp(2.6rem, 7vw, 6.4rem)' }}
          >
            <span className="rv">
              <span className="rv-i">Indie</span>
            </span>
            <span className="rv">
              <span className="rv-i" style={{ transitionDelay: '80ms' }}>
                Games
              </span>
            </span>
          </h2>
          <div className="max-w-[36ch] font-mono text-xs leading-[1.65] text-muted-dark sm:text-right">
            Hobbyist worlds built from scratch.
            <br />
            Source code private · Releasing builds via itch.io
          </div>
        </div>

        <div className="flex flex-col gap-16 sm:gap-24">
          {GAMES.map((game, idx) => {
            const currentTab = gameTabs[game.slug] ?? 'overview';
            const isReversed = idx % 2 === 1;
            const detailLabel = game.hardestProblem ? 'Hardest Problem' : 'Why I Made It';

            return (
              <article
                key={game.slug}
                className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16 ${
                  idx < GAMES.length - 1 ? 'border-b pb-16 sm:pb-24' : ''
                }`}
                style={{ borderColor: 'var(--line-dark)' }}
              >
                <div
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <Link
                    to={`/projects/${game.slug}`}
                    aria-label={`Open ${game.title} showcase`}
                    className="block"
                  >
                    <GameMediaFrame project={game} />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="mb-3.5 font-mono text-xs uppercase tracking-[0.07em] text-violet-bright">
                    Game {game.index} // {game.category.replace('Indie Game · ', '')}
                  </div>
                  <h3
                    className="m-0 mb-5 font-display font-bold leading-[0.98] tracking-[-0.03em]"
                    style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
                  >
                    {game.title}
                  </h3>

                  <div
                    className="mb-5 flex flex-wrap gap-x-5 gap-y-1 border-b sm:inline-flex sm:gap-6"
                    style={{ borderColor: 'var(--line-dark)' }}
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
                          className={`relative min-h-[44px] pb-2.5 font-mono text-xs uppercase tracking-[0.05em] transition-colors ${
                            selected ? 'text-bone' : 'text-muted-dark hover:text-bone'
                          }`}
                        >
                          {label}
                          {selected && (
                            <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-violet-bright" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <p
                    key={`${game.slug}-${currentTab}`}
                    className="stage-anim m-0 mb-6 min-h-[104px] text-base leading-[1.65] text-bone/85"
                  >
                    {getGameTabCopy(game, currentTab)}
                  </p>

                  <div
                    className="mb-6 flex flex-wrap gap-x-4 gap-y-2 border-y py-4 font-mono text-xs text-muted-dark"
                    style={{ borderColor: 'var(--line-dark)' }}
                  >
                    {game.tools.map((tool, tIdx) => (
                      <React.Fragment key={tool}>
                        <span>{tool}</span>
                        {tIdx < game.tools.length - 1 && <span aria-hidden="true">·</span>}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link to={`/projects/${game.slug}`} className="btn-primary">
                      Open Showcase →
                    </Link>
                    {game.promoChannels?.itch ? (
                      <a
                        href={game.promoChannels.itch}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                      >
                        Download on itch.io ↗
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center rounded-full border border-bone/15 px-4 font-mono text-xs text-muted-dark">
                        itch.io Download · Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t pt-6 font-mono text-xs text-muted-dark sm:mt-24"
          style={{ borderColor: 'var(--line-dark)' }}
        >
          <span>{STUDIO_CHANNELS.note}</span>
          <span>itch.io · YouTube · Twitter / X · Instagram</span>
        </div>
      </section>

      {/* CHAPTER 04: KINETIC SELECTED SYSTEMS INDEX */}
      <section
        id="work"
        className="work-chapter"
        onPointerMove={(e) => handleSurfaceLight(e, '--wx', '--wy')}
      >
        <div
          className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b pb-10 sm:mb-20 sm:pb-14"
          style={{ borderColor: 'var(--line-dark)' }}
          data-reveal
        >
          <h2
            className="m-0 font-display font-extrabold uppercase leading-[0.89] tracking-[-0.042em]"
            style={{ fontSize: 'clamp(2.6rem, 7vw, 6.4rem)' }}
          >
            <span className="rv">
              <span className="rv-i">Selected</span>
            </span>
            <span className="rv">
              <span className="rv-i" style={{ transitionDelay: '80ms' }}>
                Systems
              </span>
            </span>
          </h2>
          <div className="max-w-[36ch] font-mono text-xs leading-[1.65] text-muted-dark sm:text-right">
            Hover or tap any row to inspect.
            <br />
            Live apps &amp; case studies only — zero private 404 GitHub links.
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div
            className="border-t lg:col-span-7"
            style={{ borderColor: 'var(--line-dark)' }}
          >
            {SYSTEMS.map((proj, idx) => {
              const isActive = idx === activeSystemIdx;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  className="work-row"
                  data-active={isActive}
                  onMouseEnter={() => setActiveSystemIdx(idx)}
                  onFocus={() => setActiveSystemIdx(idx)}
                  onClick={() => setActiveSystemIdx(idx)}
                >
                  <span
                    className={`font-mono text-xs transition-colors ${
                      isActive ? 'text-violet-bright' : 'text-muted-dark'
                    }`}
                  >
                    {proj.index}
                  </span>
                  <span
                    className="work-row__title font-display font-bold leading-[0.98] tracking-[-0.032em] text-bone transition-transform duration-300"
                    style={{ fontSize: 'clamp(1.65rem, 3.6vw, 3.3rem)' }}
                  >
                    {proj.title}
                  </span>
                  <span
                    className={`work-row__status font-mono text-xs sm:text-right transition-colors ${
                      isActive ? 'text-violet-bright' : 'text-muted-dark'
                    }`}
                  >
                    {proj.status}
                  </span>
                </button>
              );
            })}
          </div>

          <aside
            className="rounded-[20px] border bg-obsidian-2 p-5 shadow-2xl sm:p-7 lg:sticky lg:top-[84px] lg:col-span-5"
            style={{ borderColor: 'var(--line-dark)' }}
            aria-live="polite"
          >
            <SystemPreviewWindow project={activeSystem} />
          </aside>
        </div>
      </section>

      {/* CHAPTER 05: REACTIVE WARM STONE INVOLVEMENT & CRAFT LEDGER */}
      <div
        className="stone-surface relative z-[12]"
        onPointerMove={(e) => handleSurfaceLight(e, '--sx', '--sy')}
      >
        <section id="info" className="stone-chapter">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24">
            <div data-reveal>
              <div className="chapter-label">02 — Involvement &amp; Recognition</div>
              <h2
                className="m-0 mb-8 font-display font-extrabold uppercase leading-[0.94] tracking-[-0.036em]"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
              >
                <span className="rv">
                  <span className="rv-i">Things</span>
                </span>
                <span className="rv">
                  <span className="rv-i" style={{ transitionDelay: '70ms' }}>
                    I&apos;ve Done
                  </span>
                </span>
              </h2>

              <div
                className="border-b"
                style={{ borderColor: 'var(--line-stone)' }}
              >
                {INVOLVEMENT.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border-t py-5 transition-all duration-300 hover:pl-2.5"
                    style={{ borderColor: 'var(--line-stone)' }}
                  >
                    <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:flex-nowrap">
                      <h3 className="m-0 text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <span
                        className="t-leader hidden sm:block"
                        style={{ transitionDelay: `${idx * 85}ms` }}
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap font-mono text-xs text-violet-deep">
                        {item.period}
                      </span>
                    </div>
                    <p className="m-0 text-sm leading-[1.55] text-muted-stone">
                      {item.summary}
                    </p>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block border-b border-violet-deep font-mono text-xs text-violet-deep transition-opacity hover:opacity-75"
                      >
                        {item.linkLabel ?? 'View Link'} ↗
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal>
              <div className="chapter-label">03 — Honest Craft</div>
              <h2
                className="m-0 mb-8 font-display font-extrabold uppercase leading-[0.94] tracking-[-0.036em]"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
              >
                <span className="rv">
                  <span className="rv-i">What I Do</span>
                </span>
                <span className="rv">
                  <span className="rv-i" style={{ transitionDelay: '70ms' }}>
                    &amp; Own
                  </span>
                </span>
              </h2>

              <div
                className="border-b"
                style={{ borderColor: 'var(--line-stone)' }}
              >
                {CRAFT_GROUPS.map((group) => (
                  <div
                    key={group.index}
                    className="border-t py-5 transition-all duration-300 hover:pl-2.5"
                    style={{ borderColor: 'var(--line-stone)' }}
                  >
                    <h3 className="m-0 mb-2 flex items-baseline justify-between gap-4 text-base font-semibold text-ink">
                      <span>{group.title}</span>
                      <span className="font-mono text-xs font-normal text-violet-deep">
                        {group.index}
                      </span>
                    </h3>
                    <p className="m-0 text-[15px] leading-[1.58] text-muted-stone">
                      {group.summary}
                    </p>
                  </div>
                ))}

                <div
                  className="border-t py-5 transition-all duration-300 hover:pl-2.5"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  <h3 className="m-0 mb-2 flex items-baseline justify-between gap-4 text-base font-semibold text-ink">
                    <span>Education</span>
                    <span className="font-mono text-xs font-normal text-violet-deep">
                      UKRIDA
                    </span>
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.58] text-muted-stone">
                    {EDUCATION.institution} — {EDUCATION.degree} ({EDUCATION.period}),{' '}
                    {EDUCATION.location}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
