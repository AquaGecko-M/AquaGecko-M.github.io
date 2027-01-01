import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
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
import { SystemVisualStage } from '../components/SystemVisualStage';
import { Magnetic } from '../components/Magnetic';
import {
  InstagramIcon,
  ItchIcon,
  TiktokIcon,
  XIcon,
  YoutubeIcon,
} from '../components/Icons';
import { useAmbientAudio } from '../lib/audio';

const MANIFESTO_SEGMENTS: Array<{ text: string; em?: boolean }> = [
  { text: "I'm an Informatics student in Jakarta " },
  { text: 'who loves diving deep into whatever ' },
  { text: 'new idea catches my interest—' },
  { text: 'combining ' },
  { text: 'tools, engines, and AI ', em: true },
  { text: "to shape something that's truly mine." },
];

const MARQUEE_ITEMS = [
  'Shui Mahjong · Play in Browser',
  'Sect Ascendant v0.3.2 · Playable',
  'Offline Mandarin RPG',
  'What Was Forgotten v1.0 · Playable',
  'Momo AI Workstation',
  'SnapBudget on Google Play',
  "GSA Indonesia '26",
];

type GameTabKey = 'overview' | 'role' | 'detail';

const SystemPreviewWindow: React.FC<{ project: ShowcaseProject }> = ({ project }) => {
  const coverSrc = getProjectCover(project.slug);
  const dotColor =
    project.statusTone === 'live'
      ? 'var(--mint)'
      : project.statusTone === 'progress'
        ? 'var(--violet-bright)'
        : 'var(--muted-dark)';

  return (
    <div key={project.slug} className="stage-anim flex flex-col gap-5">
      {/* Bespoke Obsidian Architectural Dossier Frame (Zero Fake Placeholders) */}
      <div
        className="relative flex flex-col overflow-hidden rounded-[14px] border border-violet-bright/20"
        style={{
          background:
            'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(124, 58, 237, 0.2), transparent 65%), linear-gradient(150deg, #140e24 0%, #09070f 100%)',
        }}
      >
        <div
          className="relative z-[3] flex items-center justify-between gap-2 border-b px-4 py-2.5 font-mono text-[11px] text-muted-dark"
          style={{
            borderColor: 'var(--line-dark)',
            background: 'rgba(7, 6, 11, 0.72)',
          }}
        >
          <span className="truncate">{project.windowLabel}</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-bone/15 bg-obsidian/80 px-2.5 py-0.5 text-[10px] text-bone">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: dotColor }}
              aria-hidden="true"
            />
            <span>{project.status}</span>
          </span>
        </div>

        {coverSrc ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07060b]">
            <img
              src={coverSrc}
              alt={`${project.title} sanitized UI screenshot`}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="spec-grid-bg relative flex flex-col justify-between gap-3">
            <div className="aspect-[16/9] w-full">
              <SystemVisualStage project={project} />
            </div>

            {project.systemSpecs && project.systemSpecs.length > 0 && (
              <dl className="m-0 divide-y divide-bone/10 border-t border-bone/12 bg-obsidian/70 px-4 py-1 backdrop-blur-sm">
                {project.systemSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-dark">
                      {spec.label}
                    </dt>
                    <dd className="m-0 font-mono text-[11px] text-bone sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>

      <p className="m-0 text-[15px] leading-[1.64] text-bone/85">{project.oneLiner}</p>

      {(project.hardestProblem || project.highlights?.[0]) && (
        <p className="m-0 border-l-2 border-violet pl-3.5 text-sm leading-[1.58] text-muted-dark">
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
    'shui-mahjong': 'overview',
  });
  const [activeSystemIdx, setActiveSystemIdx] = useState(0);
  const { playUiTick } = useAmbientAudio();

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
        const mp = Math.min(1, Math.max(0, (vh * 0.92 - mr.top) / (vh * 0.48)));
        setLitWords(Math.max(2, Math.ceil(mp * MANIFESTO_SEGMENTS.length)));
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
      { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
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
  const studioLinks = [
    STUDIO_CHANNELS.youtube
      ? { label: 'YouTube', href: STUDIO_CHANNELS.youtube, Icon: YoutubeIcon }
      : null,
    STUDIO_CHANNELS.x ? { label: 'X', href: STUDIO_CHANNELS.x, Icon: XIcon } : null,
    STUDIO_CHANNELS.instagram
      ? { label: 'Instagram', href: STUDIO_CHANNELS.instagram, Icon: InstagramIcon }
      : null,
    STUDIO_CHANNELS.tiktok
      ? { label: 'TikTok', href: STUDIO_CHANNELS.tiktok, Icon: TiktokIcon }
      : null,
    STUDIO_CHANNELS.itch
      ? { label: 'itch.io', href: STUDIO_CHANNELS.itch, Icon: ItchIcon }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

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
              <Magnetic strength={0.2}>
                <Link to="/#games" className="hero__now">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: 'var(--mint)' }}
                    aria-hidden="true"
                  />
                  <span>
                    Playable Now: <b>3 Indie Games</b>
                  </span>
                  <span className="tag">Play &amp; Download ↓</span>
                </Link>
              </Magnetic>

              <Magnetic strength={0.24}>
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
              </Magnetic>
            </div>
          </div>
        </section>
      </div>

      {/* RISING WARM STONE SHEET (GLIDES OVER HERO) */}
      <div ref={risingSheetRef} className="rising-sheet">
        <div className="marquee-band" aria-hidden="true">
          <div ref={marqueeTrackRef} className="marquee-track">
            {[0, 1, 2, 3].map((dup) => (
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
          <section id="about" className="stone-chapter scroll-mt-16">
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
                        style={{
                          objectPosition: 'center 22%',
                          transform: 'scale(1.08)',
                        }}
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
                  <Magnetic strength={0.2}>
                    <Link to="/cv" className="btn-dark-on-stone">
                      Read &amp; Print CV →
                    </Link>
                  </Magnetic>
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
                  className="mt-12 grid grid-cols-1 gap-4 border-t pt-7 md:grid-cols-3"
                  style={{ borderColor: 'var(--line-stone)' }}
                >
                  {NOW_ITEMS.map((item) => (
                    <div
                      key={item.kicker}
                      className="now-card rounded-xl p-4"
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
        className="games-chapter scroll-mt-16"
        onPointerMove={(e) => handleSurfaceLight(e, '--gx', '--gy')}
      >
        <div
          className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b pb-10 sm:mb-20 sm:pb-14"
          style={{ borderColor: 'var(--line-dark)' }}
          data-reveal
        >
          <h2
            className="m-0 font-display font-extrabold uppercase leading-[0.89] tracking-[-0.042em]"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6.4rem)' }}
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
          <div className="max-w-[38ch] font-mono text-xs leading-[1.65] text-muted-dark sm:text-right">
            Real in-engine gameplay, live browser play &amp; downloadable builds.
            <br />
            Play Shui Mahjong online or grab direct builds · Private source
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
                data-reveal
                className={`reveal-up relative grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14 ${
                  idx < GAMES.length - 1 ? 'border-b pb-16 sm:pb-24' : ''
                }`}
                style={{ borderColor: 'var(--line-dark)' }}
              >
                <span className="game-watermark" aria-hidden="true">
                  {game.index} /{' '}
                  {game.slug === 'sect-ascendant'
                    ? 'SECT'
                    : game.slug === 'what-was-forgotten'
                      ? 'FORGOTTEN'
                      : 'MAHJONG'}
                </span>

                <div
                  className={`relative z-[1] lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <GameMediaFrame project={game} priority={idx === 0} />
                </div>

                <div
                  className={`relative z-[1] lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="mb-3.5 font-mono text-xs uppercase tracking-[0.07em] text-violet-bright">
                    Game {game.index} // {game.category.replace('Indie Game · ', '')}
                  </div>
                  <h3
                    className="m-0 mb-5 font-display font-bold leading-[0.98] tracking-[-0.03em]"
                    style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)' }}
                  >
                    {game.title}
                  </h3>

                  <div
                    className="mb-5 flex flex-wrap gap-x-4 gap-y-1 border-b sm:inline-flex sm:gap-6"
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
                          onClick={() => {
                            setGameTabs((prev) => ({ ...prev, [game.slug]: key }));
                            playUiTick(480);
                          }}
                          className={`relative min-h-[44px] whitespace-nowrap pb-2.5 font-mono text-[11px] uppercase tracking-[0.05em] transition-colors sm:text-xs ${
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
                    className="stage-anim m-0 mb-6 min-h-[96px] text-base leading-[1.65] text-bone/85"
                  >
                    {getGameTabCopy(game, currentTab)}
                  </p>

                  <div
                    className="mb-6 flex flex-wrap gap-x-3.5 gap-y-1.5 border-y py-4 font-mono text-xs text-muted-dark"
                    style={{ borderColor: 'var(--line-dark)' }}
                  >
                    {game.tools.map((tool, tIdx) => (
                      <React.Fragment key={tool}>
                        <span>{tool}</span>
                        {tIdx < game.tools.length - 1 && <span aria-hidden="true">·</span>}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Ethiack-Style Split Tactile Play / Download Buttons + Showcase Link */}
                  <div className="flex flex-wrap items-center gap-3">
                    {game.liveUrl && (
                      <Magnetic strength={0.18}>
                        <a
                          href={game.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-split"
                        >
                          <span className="btn-split__text">
                            <span>{game.liveLabel ?? 'Play in Browser'}</span>
                            <span className="font-mono text-[11px] opacity-70">(Live)</span>
                          </span>
                          <span className="btn-split__cap" aria-hidden="true">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </a>
                      </Magnetic>
                    )}

                    {game.builds?.map((b) =>
                      b.primary ? (
                        <Magnetic key={b.url} strength={0.18}>
                          <a href={b.url} download className="btn-split">
                            <span className="btn-split__text">
                              <span>{b.label}</span>
                              <span className="font-mono text-[11px] opacity-70">({b.size})</span>
                            </span>
                            <span className="btn-split__cap" aria-hidden="true">
                              <Download className="h-4 w-4" />
                            </span>
                          </a>
                        </Magnetic>
                      ) : (
                        <a key={b.url} href={b.url} download className="btn-ghost">
                          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{b.label}</span>
                          <span className="font-mono text-[11px] opacity-75">({b.size})</span>
                        </a>
                      )
                    )}

                    <Link to={`/projects/${game.slug}`} className="btn-ghost">
                      Full Showcase →
                    </Link>
                  </div>

                  {game.buildNote && (
                    <p className="m-0 mt-3.5 font-mono text-[11px] leading-relaxed text-muted-dark">
                      {game.buildNote}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="mt-16 flex flex-col gap-5 border-t pt-8 sm:mt-24 lg:flex-row lg:items-center lg:justify-between"
          style={{ borderColor: 'var(--line-dark)' }}
        >
          <div className="flex items-center gap-3.5">
            <img
              src="/images/aquagecko-emblem.webp"
              alt=""
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="h-10 w-10 shrink-0 rounded-full border border-violet-bright/25 bg-[#090710] object-cover"
            />
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-violet-bright">
                {STUDIO_CHANNELS.name}
              </div>
              <p className="m-0 mt-0.5 text-sm text-muted-dark">{STUDIO_CHANNELS.note}</p>
            </div>
          </div>

          <nav
            aria-label="AquaGecko Studio channels"
            className="flex flex-wrap items-center gap-2.5"
          >
            {studioLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-bone/15 bg-obsidian/55 px-4 py-2 font-mono text-xs text-bone transition-colors hover:border-violet-bright hover:text-violet-bright"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
                <span aria-hidden="true" className="opacity-65">
                  ↗
                </span>
              </a>
            ))}
            {!STUDIO_CHANNELS.itch && (
              <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-bone/10 px-3.5 py-2 font-mono text-xs text-muted-dark">
                <ItchIcon className="h-3.5 w-3.5 shrink-0 opacity-70" />
                <span>itch.io · Soon</span>
              </span>
            )}
          </nav>
        </div>
      </section>

      {/* CHAPTER 04: KINETIC SELECTED SYSTEMS INDEX */}
      <section
        id="work"
        className="work-chapter scroll-mt-16"
        onPointerMove={(e) => handleSurfaceLight(e, '--wx', '--wy')}
      >
        <div
          className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b pb-10 sm:mb-20 sm:pb-14"
          style={{ borderColor: 'var(--line-dark)' }}
          data-reveal
        >
          <h2
            className="m-0 font-display font-extrabold uppercase leading-[0.89] tracking-[-0.042em]"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6.4rem)' }}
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
                  onMouseEnter={() => {
                    if (activeSystemIdx !== idx) {
                      setActiveSystemIdx(idx);
                      playUiTick(410 + idx * 45);
                    }
                  }}
                  onFocus={() => setActiveSystemIdx(idx)}
                  onClick={() => {
                    setActiveSystemIdx(idx);
                    playUiTick(460 + idx * 45);
                  }}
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
                    style={{ fontSize: 'clamp(1.55rem, 3.4vw, 3.2rem)' }}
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
        <section id="info" className="stone-chapter scroll-mt-16">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-24">
            <div data-reveal>
              <div className="chapter-label">02 — Involvement &amp; Recognition</div>
              <h2
                className="m-0 mb-8 font-display font-extrabold uppercase leading-[0.94] tracking-[-0.036em]"
                style={{ fontSize: 'clamp(1.9rem, 4vw, 3.4rem)' }}
              >
                <span className="rv">
                  <span className="rv-i">Things</span>
                </span>
                <span className="rv">
                  <span className="rv-i" style={{ transitionDelay: '70ms' }}>
                    I&apos;ve <em className="editorial-italic text-violet-deep">Done</em>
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
                style={{ fontSize: 'clamp(1.9rem, 4vw, 3.4rem)' }}
              >
                <span className="rv">
                  <span className="rv-i">What I Do</span>
                </span>
                <span className="rv">
                  <span className="rv-i" style={{ transitionDelay: '70ms' }}>
                    <em className="editorial-italic text-violet-deep">&amp; Own</em>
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

          {/* Griflan-Inspired Editorial Crest Transition */}
          <div
            data-reveal
            className="reveal-up mt-16 flex flex-col items-center justify-center border-t pt-12 text-center sm:mt-20 sm:pt-14"
            style={{ borderColor: 'var(--line-stone)' }}
          >
            <svg
              viewBox="0 0 120 44"
              className="mb-3 h-9 w-24 text-violet-deep"
              aria-hidden="true"
            >
              <path
                d="M 8 28 Q 34 6, 60 22 T 112 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="60" cy="22" r="4" fill="currentColor" />
            </svg>
            <p className="m-0 font-serif text-2xl italic tracking-tight text-ink sm:text-3xl">
              Built with curiosity, played by hand.
            </p>
            <p className="m-0 mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-stone">
              @{PROFILE.handle} · Jakarta · 24/7 Debian Home Server + GitHub Pages
            </p>
          </div>
        </section>
      </div>
    </>
  );
};
