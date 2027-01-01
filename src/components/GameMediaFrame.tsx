import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Maximize2, Pause, Play, X } from 'lucide-react';
import { getMediaCaption, getProjectCover, getProjectMedia, getProjectVideo } from '../data/projects';
import { useAmbientAudio } from '../lib/audio';
import type { ShowcaseProject } from '../data/types';

interface MediaSlide {
  kind: 'video' | 'image';
  src: string;
  poster?: string;
  label: string;
}

interface GameMediaFrameProps {
  project: ShowcaseProject;
  priority?: boolean;
}

export const GameMediaFrame: React.FC<GameMediaFrameProps> = ({
  project,
  priority = false,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const { playUiTick } = useAmbientAudio();

  const images = getProjectMedia(project.slug);
  const video = getProjectVideo(project.slug);
  const cover = getProjectCover(project.slug);

  const slides = useMemo<MediaSlide[]>(() => {
    const list: MediaSlide[] = [];
    if (video) {
      list.push({
        kind: 'video',
        src: video,
        poster: cover,
        label: getMediaCaption(project, video, 'Live Gameplay'),
      });
    }
    images.forEach((src, idx) => {
      list.push({
        kind: 'image',
        src,
        label: getMediaCaption(project, src, `${project.title} screenshot ${idx + 1}`),
      });
    });
    return list;
  }, [images, video, cover, project]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setUserPaused(false);
  }, [project.slug]);

  const activeSlide = slides[activeIdx] ?? slides[0];

  // Signature 3D perspective tilt + specular violet sheen (desktop fine pointer only)
  useEffect(() => {
    const card = frameRef.current;
    if (!card) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.transform = `rotateX(${((0.5 - py) * 6.5).toFixed(2)}deg) rotateY(${((px - 0.5) * 8).toFixed(2)}deg)`;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    };
    const onLeave = () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave);
    return () => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Autoplay live gameplay video only when visible & motion allowed
  useEffect(() => {
    const vid = videoRef.current;
    const host = stageRef.current;
    if (!vid || !host || activeSlide?.kind !== 'video') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || userPaused || lightboxOpen) {
      vid.pause();
      setIsPlaying(false);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !userPaused && !lightboxOpen) {
          vid
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          vid.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(host);
    return () => {
      obs.disconnect();
      vid.pause();
    };
  }, [activeSlide, userPaused, lightboxOpen]);

  // Native <dialog closedby="any"> lightbox lifecycle + Safari click-outside fallback
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (lightboxOpen) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [lightboxOpen]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    const onClose = () => {
      dlg.returnValue = '';
      setLightboxOpen(false);
    };
    dlg.addEventListener('close', onClose);

    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dlg.close();
      };
      dlg.addEventListener('pointerdown', onDown);
      dlg.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dlg.removeEventListener('pointerdown', onDown);
        dlg.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dlg.removeEventListener('close', onClose);
      cleanupFallback?.();
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen || slides.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIdx((i) => (i + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIdx((i) => (i - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, slides.length]);

  const toggleVideoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setUserPaused(false);
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      vid.pause();
      setIsPlaying(false);
    }
  };

  const dotColor =
    project.statusTone === 'live'
      ? 'var(--mint)'
      : project.statusTone === 'progress'
        ? 'var(--violet-bright)'
        : 'var(--muted-dark)';

  const auraClass =
    project.canvasTheme === 'wwf'
      ? 'game-stage-aura--wwf'
      : project.canvasTheme === 'mahjong'
        ? 'game-stage-aura--mahjong'
        : 'game-stage-aura--sect';

  return (
    <div ref={stageRef} className="space-y-3">
      <div className={`game-stage-aura ${auraClass}`}>
        <div className="tilt-wrap has-corners">
        <span className="corners" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>

        <div ref={frameRef} className="game-frame">
          {/* Sleek top telemetry bar (never blocks game canvas!) */}
          <div className="relative z-[4] flex items-center justify-between gap-2 border-b border-bone/10 bg-[#0c0816] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-bone/80">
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

          {/* Unobstructed 16:9 Real Game Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06050a]">
            {activeSlide?.kind === 'video' ? (
              <video
                ref={videoRef}
                key={activeSlide.src}
                src={activeSlide.src}
                poster={activeSlide.poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${project.title} — ${activeSlide.label}`}
                className="media-fade h-full w-full object-contain"
              />
            ) : activeSlide ? (
              <img
                key={activeSlide.src}
                src={activeSlide.src}
                alt={`${project.title} — ${activeSlide.label}`}
                width={960}
                height={540}
                fetchPriority={priority && activeIdx === 0 ? 'high' : undefined}
                decoding="async"
                className="media-fade h-full w-full object-contain"
              />
            ) : null}

            <div className="game-frame__sheen" />
          </div>

          {/* Bottom Cinema Control Strip (Caption + Pause/Play + Expand) */}
          <div className="relative z-[4] flex flex-wrap items-center justify-between gap-2 border-t border-bone/10 bg-[#0c0816] px-3.5 py-2.5">
            <div className="flex min-w-0 flex-1 items-center gap-2 font-mono text-[11px] text-bone/85">
              {activeSlide?.kind === 'video' && (
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: isPlaying ? 'var(--mint)' : 'var(--muted-dark)' }}
                  aria-hidden="true"
                />
              )}
              <span className="truncate">{activeSlide?.label ?? project.title}</span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {activeSlide?.kind === 'video' && (
                <button
                  type="button"
                  onClick={toggleVideoPlay}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-bone/15 bg-obsidian/80 px-2.5 font-mono text-[11px] text-bone transition-colors hover:border-violet-bright hover:text-violet-bright"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Expand ${activeSlide?.label ?? project.title}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-bone/15 bg-obsidian/80 px-2.5 font-mono text-[11px] text-bone transition-colors hover:border-violet-bright hover:text-violet-bright"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Expand</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Flush Edge-to-Edge Interactive Filmstrip */}
      {slides.length > 1 && (
        <div
          className="grid grid-cols-3 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
          role="region"
          aria-label={`${project.title} gameplay captures`}
        >
          {slides.map((slide, idx) => {
            const selected = idx === activeIdx;
            const thumbSrc = slide.kind === 'video' ? slide.poster ?? images[0] : slide.src;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  playUiTick(520 + idx * 35);
                }}
                aria-label={`View ${slide.label}`}
                aria-current={selected ? 'true' : undefined}
                className={`group relative aspect-[16/10] w-full overflow-hidden rounded-xl border bg-[#07060b] transition-all duration-200 ${
                  selected
                    ? 'border-violet-bright ring-1 ring-violet-bright/80 opacity-100'
                    : 'border-bone/15 opacity-70 hover:border-violet-bright/50 hover:opacity-100'
                }`}
              >
                {thumbSrc && (
                  <img
                    src={thumbSrc}
                    alt=""
                    width={180}
                    height={112}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                )}
                {slide.kind === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-obsidian/50">
                    <span className="inline-flex items-center gap-1 rounded-md border border-violet-bright/40 bg-obsidian/90 px-1.5 py-0.5 font-mono text-[10px] font-medium text-violet-bright">
                      <Film className="h-3 w-3" aria-hidden="true" />
                      CLIP
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Native Top-Layer Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby={dialogTitleId}
        className="media-lightbox"
      >
        <div className="flex items-center justify-between gap-3 border-b border-bone/15 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h1 id={dialogTitleId} className="m-0 truncate font-display text-sm font-bold text-bone">
              {project.title}
            </h1>
            <p className="m-0 truncate font-mono text-xs text-muted-dark">
              {activeIdx + 1} / {slides.length} · {activeSlide?.label}
            </p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close fullscreen preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bone/15 text-bone transition-colors hover:border-violet-bright hover:text-violet-bright"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="relative flex max-h-[76svh] min-h-[260px] items-center justify-center bg-[#06050a] p-3 sm:p-5">
          {lightboxOpen && activeSlide?.kind === 'video' ? (
            <video
              src={activeSlide.src}
              poster={activeSlide.poster}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="max-h-[70svh] w-auto max-w-full rounded-lg"
            />
          ) : lightboxOpen && activeSlide ? (
            <img
              src={activeSlide.src}
              alt={`${project.title} — ${activeSlide.label}`}
              className="max-h-[70svh] w-auto max-w-full rounded-lg object-contain"
            />
          ) : null}

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i - 1 + slides.length) % slides.length)}
                aria-label="Previous capture"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-obsidian/85 text-bone backdrop-blur-md transition-colors hover:border-violet-bright hover:text-violet-bright"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i + 1) % slides.length)}
                aria-label="Next capture"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-obsidian/85 text-bone backdrop-blur-md transition-colors hover:border-violet-bright hover:text-violet-bright"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
};
