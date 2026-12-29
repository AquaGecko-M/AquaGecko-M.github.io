import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { useAmbientAudio } from '../lib/audio';

interface EntranceLoaderProps {
  replayKey: number;
  skipInitial: boolean;
}

const TENS_DIGITS = Array.from({ length: 11 }, (_, i) => i % 10);
const ONES_DIGITS = Array.from({ length: 21 }, (_, i) => i % 10);
const ROW_EM = 1.05;
const COUNT_DURATION_MS = 1420;
const HOLD_AT_100_MS = 240;
const EXIT_CLEANUP_MS = 1080;

function smoothstep(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
}

// Strictly monotonic C1 curve: gentle start, fluid middle roll, velvety deceleration into 100
function easeOdometer(p: number): number {
  const s = smoothstep(p);
  return 1 - Math.pow(1 - s, 1.55);
}

export const EntranceLoader: React.FC<EntranceLoaderProps> = ({ replayKey, skipInitial }) => {
  const { startAmbient } = useAmbientAudio();

  const [visible, setVisible] = useState<boolean>(false);
  const [exiting, setExiting] = useState<boolean>(false);
  const [focused, setFocused] = useState<boolean>(false);
  const [statusLine, setStatusLine] = useState<string>('CALIBRATING SURFACE');

  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number>(0);
  const initialSkipRef = useRef<boolean>(skipInitial);
  const exitingRef = useRef<boolean>(false);

  // Direct DOM refs for 60/120fps GPU-composited odometer motion (zero React re-renders per frame)
  const mainLayerRef = useRef<HTMLDivElement | null>(null);
  const bloomLayerRef = useRef<HTMLDivElement | null>(null);
  const hColMainRef = useRef<HTMLSpanElement | null>(null);
  const hColBloomRef = useRef<HTMLSpanElement | null>(null);
  const hStripMainRef = useRef<HTMLSpanElement | null>(null);
  const hStripBloomRef = useRef<HTMLSpanElement | null>(null);
  const tStripMainRef = useRef<HTMLSpanElement | null>(null);
  const tStripBloomRef = useRef<HTMLSpanElement | null>(null);
  const oStripMainRef = useRef<HTMLSpanElement | null>(null);
  const oStripBloomRef = useRef<HTMLSpanElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);

  const clearAllTimers = () => {
    window.cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const applyFrame = (e: number) => {
    const hReveal = smoothstep((e - 0.78) / 0.22);
    const layerShift = -0.24 * (1 - hReveal);
    const hY = -hReveal * ROW_EM;
    const tY = -(e * 10) * ROW_EM;
    const oY = -(e * 20) * ROW_EM;

    const layerTransform = `translate3d(${layerShift.toFixed(4)}em, 0, 0)`;
    if (mainLayerRef.current) mainLayerRef.current.style.transform = layerTransform;
    if (bloomLayerRef.current) bloomLayerRef.current.style.transform = layerTransform;

    const hOpacity = hReveal.toFixed(4);
    if (hColMainRef.current) hColMainRef.current.style.opacity = hOpacity;
    if (hColBloomRef.current) hColBloomRef.current.style.opacity = hOpacity;

    const hTransform = `translate3d(0, ${hY.toFixed(4)}em, 0)`;
    if (hStripMainRef.current) hStripMainRef.current.style.transform = hTransform;
    if (hStripBloomRef.current) hStripBloomRef.current.style.transform = hTransform;

    const tTransform = `translate3d(0, ${tY.toFixed(4)}em, 0)`;
    if (tStripMainRef.current) tStripMainRef.current.style.transform = tTransform;
    if (tStripBloomRef.current) tStripBloomRef.current.style.transform = tTransform;

    const oTransform = `translate3d(0, ${oY.toFixed(4)}em, 0)`;
    if (oStripMainRef.current) oStripMainRef.current.style.transform = oTransform;
    if (oStripBloomRef.current) oStripBloomRef.current.style.transform = oTransform;

    if (lineFillRef.current) {
      lineFillRef.current.style.transform = `scaleX(${(0.02 + 0.98 * e).toFixed(4)})`;
    }
  };

  const finishNow = (withSound = false) => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    if (withSound) {
      startAmbient();
    }
    clearAllTimers();
    setExiting(true);
    document.body.classList.add('is-ready');
    const id = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
      exitingRef.current = false;
    }, EXIT_CLEANUP_MS);
    timersRef.current.push(id);
  };

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finishNow(e.key !== 'Escape');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isReplay = replayKey > 0;

    if (reduced || (!isReplay && initialSkipRef.current)) {
      document.body.classList.add('is-ready');
      setVisible(false);
      return;
    }

    clearAllTimers();
    exitingRef.current = false;
    document.body.classList.remove('is-ready');
    setVisible(true);
    setExiting(false);
    setFocused(false);
    setStatusLine('CALIBRATING SURFACE');

    let startTs: number | null = null;
    let stage = 0;

    const tick = (now: number) => {
      if (startTs === null) {
        startTs = now;
        applyFrame(0);
      }
      const elapsed = now - startTs;
      const p = Math.min(1, elapsed / COUNT_DURATION_MS);
      const e = easeOdometer(p);
      applyFrame(e);

      if (stage < 1 && e >= 0.25) {
        stage = 1;
        setStatusLine('LOADING GAME SHOWCASE');
      } else if (stage < 2 && e >= 0.58) {
        stage = 2;
        setFocused(true);
        setStatusLine('TUNING AMBIENT AUDIO');
      } else if (stage < 3 && e >= 0.9) {
        stage = 3;
        setStatusLine('OPENING NOCTURNE FOLIO');
      }

      if (p < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        applyFrame(1);
        setStatusLine('READY');
        timersRef.current.push(window.setTimeout(() => finishNow(false), HOLD_AT_100_MS));
      }
    };

    // Start on next paint so DOM refs are mounted
    rafRef.current = window.requestAnimationFrame(tick);

    return () => clearAllTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replayKey]);

  if (!visible) return null;

  const renderDigits = (isBloom: boolean) => (
    <div
      ref={isBloom ? bloomLayerRef : mainLayerRef}
      className={isBloom ? 'odo-layer odo-layer--bloom' : 'odo-layer'}
      aria-hidden={isBloom ? 'true' : undefined}
    >
      <span
        ref={isBloom ? hColBloomRef : hColMainRef}
        className="odo-col odo-col--h"
      >
        <span
          ref={isBloom ? hStripBloomRef : hStripMainRef}
          className="odo-strip"
        >
          <span>0</span>
          <span>1</span>
        </span>
      </span>
      <span className="odo-col">
        <span
          ref={isBloom ? tStripBloomRef : tStripMainRef}
          className="odo-strip"
        >
          {TENS_DIGITS.map((d, idx) => (
            <span key={idx}>{d}</span>
          ))}
        </span>
      </span>
      <span className="odo-col">
        <span
          ref={isBloom ? oStripBloomRef : oStripMainRef}
          className="odo-strip"
        >
          {ONES_DIGITS.map((d, idx) => (
            <span key={idx}>{d}</span>
          ))}
        </span>
      </span>
    </div>
  );

  return (
    <div
      className={`loader no-print ${exiting ? 'is-exiting' : ''} ${focused ? 'is-focus' : ''}`}
      role="status"
      aria-label="Loading portfolio"
      onClick={() => finishNow(true)}
    >
      {/* 7 Seamless Overlapping Obsidian Shutters */}
      <div className="loader__blinds" aria-hidden="true">
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
      </div>

      {/* Subtle Architectural Aperture Grid & Corner Telemetry */}
      <div className="loader__grid" aria-hidden="true" />
      <div className="loader__corners" aria-hidden="true">
        <span className="loader__corner loader__corner--tl">06°12&apos;S · JAKARTA</span>
        <span className="loader__corner loader__corner--tr">@{PROFILE.handle} // FOLIO</span>
        <span className="loader__corner loader__corner--bl">{statusLine}</span>
        <span className="loader__corner loader__corner--br">CLICK TO ENTER + SOUND</span>
      </div>

      {/* Luminous Rotating Eclipse Rings */}
      <div className="loader__eclipse" aria-hidden="true">
        <svg viewBox="0 0 420 420" className="loader__rings">
          <circle
            cx="210"
            cy="210"
            r="186"
            fill="none"
            stroke="rgba(205, 180, 255, 0.22)"
            strokeWidth="1"
            strokeDasharray="6 10"
            className="loader__ring-outer"
          />
          <circle
            cx="210"
            cy="210"
            r="142"
            fill="none"
            stroke="rgba(167, 125, 255, 0.36)"
            strokeWidth="1.25"
            strokeDasharray="190 95"
            className="loader__ring-inner"
          />
          <circle
            cx="210"
            cy="210"
            r="96"
            fill="none"
            stroke="rgba(245, 194, 107, 0.2)"
            strokeWidth="1"
            strokeDasharray="3 12"
            className="loader__ring-core"
          />
        </svg>
      </div>

      <div className="loader__aura" aria-hidden="true" />

      {/* Center Stage: Smooth Odometer + Horizon Light Beam + Wordmark */}
      <div className="loader__stage">
        <div className="odo-wrap">
          {renderDigits(true)}
          {renderDigits(false)}
        </div>

        <div className="loader__wordmark">{PROFILE.name}</div>

        <div className="loader__line">
          <div ref={lineFillRef} className="loader__line-fill" />
        </div>

        <div className="loader__hint">
          <span className="loader__hint-dot" aria-hidden="true" />
          <span>Click anywhere to enter with ambient sound</span>
        </div>
      </div>
    </div>
  );
};
