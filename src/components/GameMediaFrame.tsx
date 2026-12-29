import React, { useEffect, useRef } from 'react';
import { getProjectCover } from '../data/projects';
import type { ShowcaseProject } from '../data/types';

interface GameMediaFrameProps {
  project: ShowcaseProject;
  showSlotHint?: boolean;
}

export const GameMediaFrame: React.FC<GameMediaFrameProps> = ({
  project,
  showSlotHint = true,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coverSrc = getProjectCover(project.slug);
  const hasRealMedia = Boolean(coverSrc);

  // 3D perspective tilt + specular light sheen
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
      card.style.transform = `rotateX(${((0.5 - py) * 9).toFixed(2)}deg) rotateY(${((px - 0.5) * 11).toFixed(2)}deg)`;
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

  // Atmospheric procedural fallback canvas (auto-stops when real screenshot is loaded)
  useEffect(() => {
    if (hasRealMedia) return;
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mx = 0.5;
    let my = 0.5;
    let tx = 0.5;
    let ty = 0.5;
    let energy = 0;
    let rafId = 0;

    const resize = () => {
      const r = frame.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const r = frame.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      energy = Math.min(1, energy + 0.18);
    };
    const onLeave = () => {
      tx = 0.5;
      ty = 0.5;
    };
    frame.addEventListener('pointermove', onMove, { passive: true });
    frame.addEventListener('pointerleave', onLeave);

    const motes = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 37.3) % 100) / 100,
      y: ((i * 53.7) % 100) / 100,
      s: 1.5 + (i % 4),
      v: 0.14 + (i % 5) * 0.05,
    }));

    const theme = project.canvasTheme ?? 'sect';

    const draw = (now: number) => {
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      energy *= 0.94;
      const time = now * 0.001;
      const ox = (mx - 0.5) * 34;
      const oy = (my - 0.5) * 22;
      ctx.clearRect(0, 0, w, h);

      if (theme === 'sect') {
        const g = ctx.createRadialGradient(
          w * 0.65 + ox,
          h * 0.42 + oy,
          10,
          w * 0.62,
          h * 0.46,
          w * 0.8
        );
        g.addColorStop(0, '#6e31ee');
        g.addColorStop(0.36, '#261148');
        g.addColorStop(0.75, '#0f081b');
        g.addColorStop(1, '#07040c');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.translate(w * 0.66 + ox * 0.75, h * 0.44 + oy * 0.75);
        for (let i = 1; i <= 4; i++) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(205, 180, 255, ${(0.38 - i * 0.06).toFixed(2)})`;
          ctx.lineWidth = i === 2 ? 1.5 : 1;
          ctx.setLineDash(i % 2 === 0 ? [8, 10] : []);
          const angle = time * (i % 2 ? 0.45 : -0.35);
          ctx.arc(0, 0, i * Math.min(w, h) * 0.115, angle, angle + Math.PI * 1.72);
          ctx.stroke();
        }
        ctx.rotate(time * 0.28);
        ctx.strokeStyle = 'rgba(245, 194, 107, 0.52)';
        ctx.setLineDash([]);
        const d = Math.min(w, h) * 0.16;
        ctx.strokeRect(-d / 2, -d / 2, d, d);
        ctx.rotate(Math.PI / 4);
        ctx.strokeRect(-d / 2, -d / 2, d, d);
        ctx.restore();

        motes.forEach((m, i) => {
          const ey = (((m.y - time * m.v * 0.25) % 1) + 1) % 1;
          const ex = m.x + Math.sin(time * 1.5 + i) * 0.015;
          ctx.fillStyle =
            i % 3 === 0 ? 'rgba(245, 194, 107, 0.8)' : 'rgba(205, 180, 255, 0.65)';
          ctx.fillRect(ex * w + ox * 0.35, ey * h, m.s, m.s);
        });

        [
          { y: 0.74, amp: 54, col: '#170d29', s: 0.35 },
          { y: 0.87, amp: 34, col: '#0a0613', s: 0.75 },
        ].forEach((L, idx) => {
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w + 16; x += 16) {
            const p =
              Math.sin((x + ox * L.s * 2) * 0.01 + idx * 1.9) * L.amp +
              Math.cos((x - ox * L.s) * 0.024) * (L.amp * 0.42);
            ctx.lineTo(x, h * L.y - Math.abs(p));
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = L.col;
          ctx.fill();
        });

        const bars = 16;
        const bw = 4;
        const bg = 4;
        const bx0 = w - bars * (bw + bg) - 24;
        const by0 = h - 48;
        for (let i = 0; i < bars; i++) {
          const bh = 5 + Math.abs(Math.sin(time * 3.5 + i * 0.55)) * (14 + energy * 24);
          ctx.fillStyle = `rgba(205, 180, 255, ${(0.45 + energy * 0.45).toFixed(2)})`;
          ctx.fillRect(bx0 + i * (bw + bg), by0 - bh, bw, bh);
        }
      } else {
        const lx = mx * w;
        const ly = my * h;
        const g = ctx.createRadialGradient(
          w * 0.36 + ox,
          h * 0.56 + oy,
          10,
          w * 0.38,
          h * 0.54,
          w * 0.8
        );
        g.addColorStop(0, '#2e224d');
        g.addColorStop(0.45, '#130e22');
        g.addColorStop(1, '#07060c');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(245, 240, 231, 0.045)';
        const tile = 26;
        for (let x = ((ox * 0.3) % tile + tile) % tile; x < w; x += tile) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = ((oy * 0.3) % tile + tile) % tile; y < h; y += tile) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        const lg = ctx.createRadialGradient(lx, ly, 4, lx, ly, w * 0.35);
        lg.addColorStop(0, 'rgba(110, 242, 184, 0.42)');
        lg.addColorStop(0.45, 'rgba(167, 125, 255, 0.16)');
        lg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = lg;
        ctx.fillRect(0, 0, w, h);

        motes.forEach((m, i) => {
          let fx = ((((m.x + time * 0.025 * (i % 2 ? 1 : -1)) % 1) + 1) % 1) * w;
          let fy = m.y * h * 0.78 + Math.sin(time * 2 + i) * 12;
          const d = Math.hypot(fx - lx, fy - ly);
          if (d < 90 && d > 1) {
            fx += ((fx - lx) / d) * (90 - d) * 0.45;
            fy += ((fy - ly) / d) * (90 - d) * 0.45;
          }
          const sz = i % 3 === 0 ? 4 : 2.5;
          ctx.fillStyle =
            i % 3 === 0 ? 'rgba(110, 242, 184, 0.85)' : 'rgba(205, 180, 255, 0.62)';
          ctx.fillRect(fx, fy, sz, sz);
        });

        ctx.fillStyle = '#0d0917';
        ctx.fillRect(0, h * 0.76, w * 0.38, h * 0.24);
        ctx.fillRect(w * 0.44 + ox * 0.15, h * 0.64, w * 0.26, h * 0.36);
        ctx.fillRect(w * 0.74, h * 0.72, w * 0.26, h * 0.28);
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(0);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      frame.removeEventListener('pointermove', onMove);
      frame.removeEventListener('pointerleave', onLeave);
    };
  }, [hasRealMedia, project.canvasTheme]);

  const dotColor =
    project.statusTone === 'live'
      ? 'var(--mint)'
      : project.statusTone === 'progress'
        ? 'var(--violet-bright)'
        : 'var(--muted-dark)';

  return (
    <div className="tilt-wrap has-corners">
      <span className="corners" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>

      <div ref={frameRef} className="game-frame">
        {!hasRealMedia && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 z-[1] h-full w-full"
          />
        )}

        {coverSrc && (
          <img
            src={coverSrc}
            alt={`${project.title} showcase capture`}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 z-[2] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        )}

        <div className="game-frame__sheen" />

        <div
          className="relative z-[4] flex h-full flex-col justify-between p-4 sm:p-6"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,6,11,0.44) 0%, transparent 34%, transparent 64%, rgba(7,6,11,0.84) 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider text-bone/85">
            <span className="truncate">{project.windowLabel}</span>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-bone/20 bg-obsidian/75 px-3 py-1 backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: dotColor }}
              />
              <span>{project.status}</span>
            </span>
          </div>

          {!hasRealMedia && showSlotHint && (
            <div className="mx-auto my-auto rounded-2xl border border-dashed border-violet-bright/35 bg-obsidian/55 px-5 py-3.5 text-center backdrop-blur-sm">
              <div className="font-display text-base font-bold tracking-tight text-bone sm:text-xl">
                {project.title}
              </div>
              <div className="mt-1 font-mono text-xs text-violet-bright">
                Screenshots coming soon · {project.galleryNote}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider text-bone/80">
            <span className="truncate">{project.platforms}</span>
            <span className="shrink-0">Private Source</span>
          </div>
        </div>
      </div>
    </div>
  );
};
