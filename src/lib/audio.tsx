import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  isReady: boolean;
  startAmbient: () => void;
  toggleAmbient: () => void;
  playUiTick: (freq?: number) => void;
}

const AmbientAudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  isMuted: false,
  isReady: false,
  startAmbient: () => {},
  toggleAmbient: () => {},
  playUiTick: () => {},
});

const TARGET_VOLUME = 0.28;
const MUTE_KEY = 'mt_ambient_muted';

export const AmbientAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);
  const webAudioRef = useRef<AudioContext | null>(null);
  const userMutedRef = useRef<boolean>(false);
  const playingRef = useRef<boolean>(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const fadeVolumeTo = useCallback((target: number, durationMs: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    window.cancelAnimationFrame(fadeRafRef.current);

    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / Math.max(1, durationMs));
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - t, 3);
      audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      if (t < 1) {
        fadeRafRef.current = window.requestAnimationFrame(step);
      } else {
        onDone?.();
      }
    };

    fadeRafRef.current = window.requestAnimationFrame(step);
  }, []);

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio('/audio/wwf-ambient.mp3');
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;
    audio.addEventListener('canplay', () => setIsReady(true));
    audioRef.current = audio;
    return audio;
  }, []);

  const startAmbient = useCallback(() => {
    userMutedRef.current = false;
    setIsMuted(false);
    try {
      sessionStorage.removeItem(MUTE_KEY);
    } catch {
      // ignore storage errors
    }

    const audio = ensureAudio();
    if (!audio.paused) {
      playingRef.current = true;
      setIsPlaying(true);
      fadeVolumeTo(TARGET_VOLUME, 900);
      return;
    }

    audio.volume = 0;
    audio
      .play()
      .then(() => {
        playingRef.current = true;
        setIsPlaying(true);
        fadeVolumeTo(TARGET_VOLUME, 1500);
      })
      .catch(() => {
        // Browser still requires an explicit gesture; pill stays ready to start
        playingRef.current = false;
        setIsPlaying(false);
      });
  }, [ensureAudio, fadeVolumeTo]);

  const stopAmbient = useCallback(
    (markUserMuted: boolean) => {
      if (markUserMuted) {
        userMutedRef.current = true;
        setIsMuted(true);
        try {
          sessionStorage.setItem(MUTE_KEY, '1');
        } catch {
          // ignore
        }
      }
      const audio = audioRef.current;
      if (!audio) {
        playingRef.current = false;
        setIsPlaying(false);
        return;
      }
      fadeVolumeTo(0, 480, () => {
        audio.pause();
        playingRef.current = false;
        setIsPlaying(false);
      });
    },
    [fadeVolumeTo]
  );

  const toggleAmbient = useCallback(() => {
    if (playingRef.current) {
      stopAmbient(true);
    } else {
      startAmbient();
    }
  }, [startAmbient, stopAmbient]);

  // Subtle nocturnal harmonic micro-tick (only fires when ambient sound is active)
  const playUiTick = useCallback((freq = 440) => {
    if (!playingRef.current || userMutedRef.current) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      if (!webAudioRef.current) {
        webAudioRef.current = new Ctx();
      }
      const ctx = webAudioRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.82, now + 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch {
      // ignore Web Audio failures
    }
  }, []);

  // Initialize mute state & arm gentle fade-in on first user gesture if not muted
  useEffect(() => {
    try {
      if (sessionStorage.getItem(MUTE_KEY) === '1') {
        userMutedRef.current = true;
        setIsMuted(true);
      }
    } catch {
      // ignore
    }

    const onFirstGesture = (e: Event) => {
      if (userMutedRef.current || playingRef.current) return;
      // Don't hijack an explicit click on the toggle button itself
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-audio-toggle]')) return;
      startAmbient();
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
    };

    window.addEventListener('pointerdown', onFirstGesture, true);
    window.addEventListener('keydown', onFirstGesture, true);

    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden && !audio.paused) {
        fadeVolumeTo(0, 260, () => audio.pause());
      } else if (!document.hidden && playingRef.current && !userMutedRef.current) {
        audio
          .play()
          .then(() => fadeVolumeTo(TARGET_VOLUME, 700))
          .catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
      document.removeEventListener('visibilitychange', onVisibility);
      window.cancelAnimationFrame(fadeRafRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [fadeVolumeTo, startAmbient]);

  return (
    <AmbientAudioContext.Provider
      value={{ isPlaying, isMuted, isReady, startAmbient, toggleAmbient, playUiTick }}
    >
      {children}
    </AmbientAudioContext.Provider>
  );
};

export function useAmbientAudio(): AudioContextValue {
  return useContext(AmbientAudioContext);
}
