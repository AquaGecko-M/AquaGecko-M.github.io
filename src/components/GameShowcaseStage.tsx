import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Maximize2, Pause, Play, X } from 'lucide-react';
import { getMediaCaption, getProjectCover, getProjectMedia, getProjectVideo } from '../data/projects';
import type { ShowcaseProject } from '../data/types';

interface MediaSlide {
  kind: 'video' | 'image';
  src: string;
  poster?: string;
  label: string;
}

interface GameShowcaseStageProps {
  project: ShowcaseProject;
  priority?: boolean;
}

export const GameShowcaseStage: React.FC<GameShowcaseStageProps> = ({
  project,
  priority = false,
}) => {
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

  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  useEffect(() => {
    setActiveIdx(0);
    setUserPaused(false);
  }, [project.slug]);

  const activeSlide = slides[activeIdx] ?? slides[0];

  // Auto-play video only while visible in viewport & motion allowed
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

    const observer = new IntersectionObserver(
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

    observer.observe(host);
    return () => {
      observer.disconnect();
      vid.pause();
    };
  }, [activeSlide, userPaused, lightboxOpen]);

  // Native modal <dialog> lifecycle + Safari click-outside fallback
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

  // Keyboard arrow navigation while lightbox is open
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

  if (!activeSlide) {
    return null;
  }

  return (
    <div ref={stageRef} className="space-y-2.5">
      {/* Matte Media Pedestal — 100% Unobstructed Game Viewport + Clean Control Strip Below */}
      <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 p-2">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#07070b]">
          {activeSlide.kind === 'video' ? (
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
              className="h-full w-full object-contain"
            />
          ) : (
            <img
              key={activeSlide.src}
              src={activeSlide.src}
              alt={`${project.title} — ${activeSlide.label}`}
              width={960}
              height={540}
              fetchPriority={priority && activeIdx === 0 ? 'high' : undefined}
              loading={priority && activeIdx === 0 ? undefined : 'lazy'}
              decoding="async"
              className="h-full w-full object-contain"
            />
          )}
        </div>

        {/* Clean Caption & Controls Bar (Never Covers In-Game HUD) */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1.5 py-0.5">
          <div className="flex min-w-0 flex-1 items-center gap-2 font-mono text-[11px] text-muted">
            {activeSlide.kind === 'video' && (
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  isPlaying ? 'bg-live' : 'bg-muted-2'
                }`}
                aria-hidden="true"
              />
            )}
            <span className="truncate text-fg/90">{activeSlide.label}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {activeSlide.kind === 'video' && (
              <button
                type="button"
                onClick={toggleVideoPlay}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 font-mono text-[11px] text-fg transition-colors hover:border-accent hover:text-accent"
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
              aria-label={`Expand ${activeSlide.label}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 font-mono text-[11px] text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>Expand</span>
            </button>
          </div>
        </div>
      </div>

      {/* Flush Edge-to-Edge Thumbnail Grid (Zero Overflow / Zero Scrollbar) */}
      {slides.length > 1 && (
        <div
          className="grid grid-cols-3 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
          role="region"
          aria-label={`${project.title} captures`}
        >
          {slides.map((slide, idx) => {
            const selected = idx === activeIdx;
            const thumbSrc = slide.kind === 'video' ? slide.poster ?? images[0] : slide.src;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Show ${slide.label}`}
                aria-current={selected ? 'true' : undefined}
                className={`group relative aspect-[16/10] w-full overflow-hidden rounded-lg border bg-[#07070b] transition-colors ${
                  selected
                    ? 'border-accent ring-1 ring-accent'
                    : 'border-line opacity-75 hover:border-line-strong hover:opacity-100'
                }`}
              >
                {thumbSrc && (
                  <img
                    src={thumbSrc}
                    alt=""
                    width={180}
                    height={112}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                )}
                {slide.kind === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/45">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#09090e]/85 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white">
                      <Film className="h-3 w-3 text-[#c4b0ff]" aria-hidden="true" />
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
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h1 id={dialogTitleId} className="m-0 truncate font-display text-sm font-bold text-white">
              {project.title}
            </h1>
            <p className="m-0 truncate font-mono text-xs text-[#9a98ab]">
              {activeIdx + 1} / {slides.length} · {activeSlide.label}
            </p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close fullscreen preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#f3f2f7] transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="relative flex max-h-[76svh] min-h-[260px] items-center justify-center bg-[#060609] p-3 sm:p-5">
          {lightboxOpen && activeSlide.kind === 'video' ? (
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
          ) : lightboxOpen ? (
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
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#09090e]/85 text-white backdrop-blur-md transition-colors hover:border-accent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i + 1) % slides.length)}
                aria-label="Next capture"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#09090e]/85 text-white backdrop-blur-md transition-colors hover:border-accent"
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
