import React, { useEffect, useRef } from 'react';

interface HeroWarpingMeshProps {
  hostRef: React.RefObject<HTMLElement | null>;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  max: number;
  alpha: number;
}

interface MosaicCell {
  col: number;
  row: number;
  alpha: number;
  tone: 'violet' | 'mint' | 'amber';
}

export const HeroWarpingMesh: React.FC<HeroWarpingMeshProps> = ({ hostRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ptr = { x: -999, y: -999, tx: -999, ty: -999 };
    const ripples: Ripple[] = [];
    const mosaicMap = new Map<string, MosaicCell>();
    let rafId = 0;

    const sparks = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 41.7) % 100) / 100,
      y: ((i * 63.1) % 100) / 100,
      vx: (i % 2 === 0 ? 1 : -1) * (0.008 + (i % 4) * 0.004),
      vy: -(0.012 + (i % 5) * 0.005),
      size: 1.5 + (i % 3) * 0.9,
      gold: i % 5 === 0,
    }));

    const gap = 46;

    const lightCell = (col: number, row: number, strength: number, tone: MosaicCell['tone']) => {
      const key = `${col}:${row}`;
      const existing = mosaicMap.get(key);
      if (existing) {
        existing.alpha = Math.min(0.42, Math.max(existing.alpha, strength));
      } else {
        mosaicMap.set(key, { col, row, alpha: strength, tone });
      }
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const lx = e.clientX - r.left;
      const ly = e.clientY - r.top;
      ptr.tx = lx;
      ptr.ty = ly;

      if (!prefersReduced) {
        const col = Math.floor(lx / gap);
        const row = Math.floor(ly / gap);
        lightCell(col, row, 0.24, 'violet');
        if (Math.random() < 0.45) {
          const dCol = Math.random() < 0.5 ? -1 : 1;
          const dRow = Math.random() < 0.5 ? 0 : (Math.random() < 0.5 ? -1 : 1);
          lightCell(col + dCol, row + dRow, 0.14, Math.random() < 0.18 ? 'mint' : 'violet');
        }
      }
    };

    const onLeave = () => {
      ptr.tx = -999;
      ptr.ty = -999;
    };

    const onDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const r = host.getBoundingClientRect();
      const lx = e.clientX - r.left;
      const ly = e.clientY - r.top;
      ripples.push({
        x: lx,
        y: ly,
        r: 10,
        max: 480,
        alpha: 1,
      });

      // Ethiack-style crisp mosaic cluster burst on click
      const c0 = Math.floor(lx / gap);
      const r0 = Math.floor(ly / gap);
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (Math.abs(dr) + Math.abs(dc) <= 3 && Math.random() < 0.65) {
            const tone: MosaicCell['tone'] =
              dr === 0 && dc === 0 ? 'amber' : Math.random() < 0.25 ? 'mint' : 'violet';
            lightCell(c0 + dc, r0 + dr, 0.34, tone);
          }
        }
      }
    };

    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('pointerdown', onDown);

    const warpPoint = (x: number, y: number, t: number) => {
      let ox = 0;
      let oy = 0;
      let heat = 0;
      const dx = x - ptr.x;
      const dy = y - ptr.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 240 && dist > 0.1) {
        const f = 1 - dist / 240;
        const pull = f * f * 25;
        ox -= (dx / dist) * pull;
        oy -= (dy / dist) * pull;
        heat = Math.max(heat, f);
      }

      if (!prefersReduced) {
        oy += Math.sin(x * 0.008 + t) * 4.2;
        ox += Math.cos(y * 0.009 + t * 0.85) * 2.4;
      }

      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        const rdx = x - rp.x;
        const rdy = y - rp.y;
        const rd = Math.hypot(rdx, rdy);
        const band = Math.abs(rd - rp.r);
        if (band < 74 && rd > 0.1) {
          const rf = (1 - band / 74) * rp.alpha;
          ox += (rdx / rd) * rf * 28;
          oy += (rdy / rd) * rf * 28;
          heat = Math.max(heat, rf * 0.98);
        }
      }
      return { x: x + ox, y: y + oy, heat };
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ptr.x += (ptr.tx - ptr.x) * 0.14;
      ptr.y += (ptr.ty - ptr.y) * 0.14;
      const t = now * 0.0012;

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 9.8;
        ripples[i].alpha *= 0.955;
        if (ripples[i].r > ripples[i].max || ripples[i].alpha < 0.02) {
          ripples.splice(i, 1);
        }
      }

      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const grid: Array<Array<{ x: number; y: number; heat: number }>> = [];

      for (let r = 0; r <= rows; r++) {
        const row = [];
        for (let c = 0; c <= cols; c++) {
          row.push(warpPoint(c * gap, r * gap, t));
        }
        grid.push(row);
      }

      // Render glowing Ethiack-inspired phosphor mosaic wake inside warped quads
      mosaicMap.forEach((cell, key) => {
        cell.alpha *= 0.945;
        if (cell.alpha < 0.012 || cell.row < 0 || cell.col < 0 || cell.row >= rows || cell.col >= cols) {
          mosaicMap.delete(key);
          return;
        }
        const tl = grid[cell.row][cell.col];
        const tr = grid[cell.row][cell.col + 1];
        const br = grid[cell.row + 1][cell.col + 1];
        const bl = grid[cell.row + 1][cell.col];

        ctx.beginPath();
        ctx.moveTo(tl.x, tl.y);
        ctx.lineTo(tr.x, tr.y);
        ctx.lineTo(br.x, br.y);
        ctx.lineTo(bl.x, bl.y);
        ctx.closePath();

        if (cell.tone === 'mint') {
          ctx.fillStyle = `rgba(110, 242, 184, ${(cell.alpha * 0.72).toFixed(3)})`;
        } else if (cell.tone === 'amber') {
          ctx.fillStyle = `rgba(245, 194, 107, ${(cell.alpha * 0.78).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(167, 125, 255, ${cell.alpha.toFixed(3)})`;
        }
        ctx.fill();
      });

      // Warped horizontal & vertical grid lines
      ctx.lineWidth = 1;
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p1 = grid[r][c];
          const p2 = grid[r][c + 1];
          const heat = Math.max(p1.heat, p2.heat);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle =
            heat > 0.08
              ? `rgba(186, 146, 255, ${(0.07 + heat * 0.44).toFixed(3)})`
              : 'rgba(245, 240, 231, 0.05)';
          ctx.stroke();
        }
      }

      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r < rows; r++) {
          const p1 = grid[r][c];
          const p2 = grid[r + 1][c];
          const heat = Math.max(p1.heat, p2.heat);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle =
            heat > 0.08
              ? `rgba(186, 146, 255, ${(0.07 + heat * 0.44).toFixed(3)})`
              : 'rgba(245, 240, 231, 0.05)';
          ctx.stroke();
        }
      }

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const p = grid[r][c];
          if (p.heat > 0.14) {
            const s = 1.6 + p.heat * 3.8;
            ctx.fillStyle = `rgba(205, 180, 255, ${(p.heat * 0.94).toFixed(3)})`;
            ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
          }
        }
      }

      // Expanding double shockwave rings on click
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(205, 180, 255, ${(rp.alpha * 0.42).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (rp.r > 24) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(110, 242, 184, ${(rp.alpha * 0.22).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Drifting ambient spirit motes
      sparks.forEach((sp, i) => {
        const sx = ((((sp.x + t * sp.vx * 0.25) % 1) + 1) % 1) * w;
        const sy = ((((sp.y + t * sp.vy * 0.35) % 1) + 1) % 1) * h;
        const pulse = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2.2 + i));
        ctx.fillStyle = sp.gold
          ? `rgba(245, 194, 107, ${pulse.toFixed(3)})`
          : `rgba(205, 180, 255, ${pulse.toFixed(3)})`;
        ctx.fillRect(sx, sy, sp.size, sp.size);
      });

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(0);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onDown);
    };
  }, [hostRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
};
