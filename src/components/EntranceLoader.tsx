import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';

interface EntranceLoaderProps {
  replayKey: number;
  skipInitial: boolean;
}

const TENS_DIGITS = Array.from({ length: 11 }, (_, i) => i % 10);
const ONES_DIGITS = Array.from({ length: 21 }, (_, i) => i % 10);

export const EntranceLoader: React.FC<EntranceLoaderProps> = ({ replayKey, skipInitial }) => {
  const [visible, setVisible] = useState<boolean>(false);
  const [exiting, setExiting] = useState<boolean>(false);
  const [focused, setFocused] = useState<boolean>(false);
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

  const finishNow = () => {
    clearAllTimers();
    setExiting(true);
    document.body.classList.add('is-ready');
    const id = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
    }, 950);
    timersRef.current.push(id);
  };

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishNow();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isReplay = replayKey > 0;
    const alreadySeen = (() => {
      try {
        return sessionStorage.getItem('mt_intro_seen') === '1';
      } catch {
        return false;
      }
    })();

    if (reduced || (!isReplay && (initialSkipRef.current || alreadySeen))) {
      try {
        sessionStorage.setItem('mt_intro_seen', '1');
      } catch {
        // Ignore storage failures in private browsers
      }
      document.body.classList.add('is-ready');
      setVisible(false);
      return;
    }

    try {
      sessionStorage.setItem('mt_intro_seen', '1');
    } catch {
      // Ignore storage failures in private browsers
    }

    clearAllTimers();
    document.body.classList.remove('is-ready');
    setVisible(true);
    setExiting(false);
    setFocused(false);
    setReel({ h: 0, t: 0, o: 0, pct: 0.04 });

    const beats: Array<[number, number, number, number, number]> = [
      [100, 0, 2, 8, 0.28],
      [330, 0, 6, 4, 0.64],
      [600, 0, 9, 8, 0.94],
      [840, 1, 10, 20, 1.0],
    ];

    beats.forEach(([ms, h, t, o, pct]) => {
      timersRef.current.push(
        window.setTimeout(() => {
          setReel({ h, t, o, pct });
          if (pct >= 0.6) setFocused(true);
        }, ms)
      );
    });

    timersRef.current.push(window.setTimeout(finishNow, 1140));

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
      onClick={finishNow}
    >
      <div className="loader__blinds" aria-hidden="true">
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
        <span className="loader__blind" />
      </div>
      <div className="loader__aura" aria-hidden="true" />

      <div className="loader__stage">
        <div className={`odo-wrap ${reel.h === 1 ? 'is-100' : ''}`}>
          {renderDigits(true)}
          {renderDigits(false)}
        </div>
        <div className="loader__line">
          <div
            className="loader__line-fill"
            style={{ transform: `scaleX(${reel.pct})` }}
          />
        </div>
        <div className="loader__wordmark">
          {PROFILE.name} · Jakarta
        </div>
      </div>
    </div>
  );
};
