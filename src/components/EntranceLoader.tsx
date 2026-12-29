import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { useAmbientAudio } from '../lib/audio';

interface EntranceLoaderProps {
  replayKey: number;
  skipInitial: boolean;
}

const TENS_DIGITS = Array.from({ length: 11 }, (_, i) => i % 10);
const ONES_DIGITS = Array.from({ length: 21 }, (_, i) => i % 10);

export const EntranceLoader: React.FC<EntranceLoaderProps> = ({ replayKey, skipInitial }) => {
  const { startAmbient } = useAmbientAudio();

  const [visible, setVisible] = useState<boolean>(false);
  const [exiting, setExiting] = useState<boolean>(false);
  const [focused, setFocused] = useState<boolean>(false);
  const [statusLine, setStatusLine] = useState<string>('INITIALIZING FOLIO');
  const [reel, setReel] = useState<{ h: number; t: number; o: number; pct: number }>({
    h: 0,
    t: 0,
    o: 0,
    pct: 0.04,
  });

  const timersRef = useRef<number[]>([]);
  const initialSkipRef = useRef<boolean>(skipInitial);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const finishNow = (withSound = false) => {
    if (withSound) {
      startAmbient();
    }
    clearAllTimers();
    setExiting(true);
    document.body.classList.add('is-ready');
    const id = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
    }, 1050);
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
    document.body.classList.remove('is-ready');
    setVisible(true);
    setExiting(false);
    setFocused(false);
    setStatusLine('CALIBRATING SURFACE');
    setReel({ h: 0, t: 0, o: 0, pct: 0.04 });

    const beats: Array<[number, number, number, number, number, string]> = [
      [110, 0, 2, 4, 0.24, 'LOADING GAME SHOWCASE'],
      [420, 0, 6, 2, 0.62, 'TUNING AMBIENT AUDIO'],
      [780, 0, 9, 4, 0.92, 'OPENING NOCTURNE FOLIO'],
      [1100, 1, 10, 20, 1.0, 'READY'],
    ];

    beats.forEach(([ms, h, t, o, pct, label]) => {
      timersRef.current.push(
        window.setTimeout(() => {
          setReel({ h, t, o, pct });
          setStatusLine(label);
          if (pct >= 0.6) setFocused(true);
        }, ms)
      );
    });

    timersRef.current.push(window.setTimeout(() => finishNow(false), 1620));

    return () => clearAllTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replayKey]);

  if (!visible) return null;

  const renderDigits = (isBloom: boolean) => (
    <div
      className={isBloom ? 'odo-layer odo-layer--bloom' : 'odo-layer'}
      aria-hidden={isBloom ? 'true' : undefined}
    >
      <span className="odo-col odo-col--h">
        <span
          className="odo-strip"
          style={{ transform: `translateY(-${reel.h * 1.05}em)` }}
        >
          <span>0</span>
          <span>1</span>
        </span>
      </span>
      <span className="odo-col">
        <span
          className="odo-strip"
          style={{ transform: `translateY(-${reel.t * 1.05}em)` }}
        >
          {TENS_DIGITS.map((d, idx) => (
            <span key={idx}>{d}</span>
          ))}
        </span>
      </span>
      <span className="odo-col">
        <span
          className="odo-strip"
          style={{ transform: `translateY(-${reel.o * 1.05}em)` }}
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
      {/* 7 Sculpted Obsidian Shutters */}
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

      {/* Center Stage: Odometer + Horizon Light Beam + Split Wordmark */}
      <div className="loader__stage">
        <div className="loader__monogram" aria-hidden="true">
          <span>M</span>
          <i />
          <span>T</span>
        </div>

        <div className={`odo-wrap ${reel.pct >= 1 ? 'is-100' : ''}`}>
          {renderDigits(true)}
          {renderDigits(false)}
        </div>

        <div className="loader__wordmark">{PROFILE.name}</div>

        <div className="loader__line">
          <div
            className="loader__line-fill"
            style={{ transform: `scaleX(${reel.pct})` }}
          />
        </div>

        <div className="loader__hint">
          <span className="loader__hint-dot" aria-hidden="true" />
          <span>Click anywhere to enter with ambient sound</span>
        </div>
      </div>
    </div>
  );
};
