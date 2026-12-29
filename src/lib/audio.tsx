import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export interface AmbientTrack {
  id: 'moonlit' | 'afterlight';
  label: string;
  source: string;
  src: string;
  volume: number;
}

export const AMBIENT_TRACKS: readonly AmbientTrack[] = [
  {
    id: 'moonlit',
    label: 'Moonlit',
    source: 'Sect Ascendant',
    src: '/audio/ambient-moonlit.mp3?v=2',
    volume: 0.27,
  },
  {
    id: 'afterlight',
    label: 'Afterlight',
    source: 'What Was Forgotten',
    src: '/audio/ambient-dusk.mp3?v=2',
    volume: 0.25,
  },
] as const;

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  isReady: boolean;
  currentTrack: AmbientTrack;
  nextTrack: AmbientTrack;
  startAmbient: () => void;
  toggleAmbient: () => void;
  cycleTrack: () => void;
  playUiTick: (freq?: number) => void;
}

const AmbientAudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  isMuted: false,
  isReady: false,
  currentTrack: AMBIENT_TRACKS[0],
  nextTrack: AMBIENT_TRACKS[1],
  startAmbient: () => {},
  toggleAmbient: () => {},
  cycleTrack: () => {},
  playUiTick: () => {},
});

const MUTE_KEY = 'mt_ambient_muted';
const TRACK_KEY = 'mt_ambient_track';

function loadInitialTrackIndex(): number {
  try {
    const saved = sessionStorage.getItem(TRACK_KEY);
    const idx = AMBIENT_TRACKS.findIndex((t) => t.id === saved);
    if (idx >= 0) return idx;
  } catch {
    // ignore storage errors
  }
  return 0;
}

export const AmbientAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedSrcRef = useRef<string>('');
  const fadeRafRef = useRef<number>(0);
  const webAudioRef = useRef<AudioContext | null>(null);
  const userMutedRef = useRef<boolean>(false);
  const playingRef = useRef<boolean>(false);

  const [trackIndex, setTrackIndex] = useState<number>(loadInitialTrackIndex);
  const trackIndexRef = useRef<number>(trackIndex);
  trackIndexRef.current = trackIndex;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const currentTrack = AMBIENT_TRACKS[trackIndex] ?? AMBIENT_TRACKS[0];
  const nextTrack = AMBIENT_TRACKS[(trackIndex + 1) % AMBIENT_TRACKS.length];

  const fadeVolumeTo = useCallback((target: number, durationMs: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) {
      onDone?.();
      return;
    }
    window.cancelAnimationFrame(fadeRafRef.current);

    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / Math.max(1, durationMs));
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

  const ensureAudioForTrack = useCallback((track: AmbientTrack) => {
    if (!audioRef.current) {
      const audio = new Audio(track.src);
      audio.loop = true;
      audio.preload = 'metadata';
      audio.volume = 0;
      audio.addEventListener('canplay', () => setIsReady(true));
      audioRef.current = audio;
      loadedSrcRef.current = track.src;
      return audio;
    }
    if (loadedSrcRef.current !== track.src) {
      audioRef.current.pause();
      audioRef.current.src = track.src;
      audioRef.current.load();
      audioRef.current.volume = 0;
      loadedSrcRef.current = track.src;
    }
    return audioRef.current;
  }, []);

  const playTrack = useCallback(
    (track: AmbientTrack, fadeMs = 1500) => {
      userMutedRef.current = false;
      setIsMuted(false);
      try {
        sessionStorage.removeItem(MUTE_KEY);
      } catch {
        // ignore storage errors
      }

      const audio = ensureAudioForTrack(track);
      if (!audio.paused) {
        playingRef.current = true;
        setIsPlaying(true);
        fadeVolumeTo(track.volume, Math.min(fadeMs, 900));
        return;
      }

      audio.volume = 0;
      audio
        .play()
        .then(() => {
          playingRef.current = true;
          setIsPlaying(true);
          fadeVolumeTo(track.volume, fadeMs);
        })
        .catch(() => {
          playingRef.current = false;
          setIsPlaying(false);
        });
    },
    [ensureAudioForTrack, fadeVolumeTo]
  );

  const startAmbient = useCallback(() => {
    const track = AMBIENT_TRACKS[trackIndexRef.current] ?? AMBIENT_TRACKS[0];
    playTrack(track, 1500);
  }, [playTrack]);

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
      fadeVolumeTo(0, 460, () => {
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

  const cycleTrack = useCallback(() => {
    const nextIdx = (trackIndexRef.current + 1) % AMBIENT_TRACKS.length;
    const targetTrack = AMBIENT_TRACKS[nextIdx];
    trackIndexRef.current = nextIdx;
    setTrackIndex(nextIdx);
    try {
      sessionStorage.setItem(TRACK_KEY, targetTrack.id);
    } catch {
      // ignore
    }

    const audio = audioRef.current;
    if (audio && !audio.paused) {
      fadeVolumeTo(0, 300, () => {
        playTrack(targetTrack, 950);
      });
    } else {
      playTrack(targetTrack, 1000);
    }
  }, [fadeVolumeTo, playTrack]);

  // Subtle harmonic micro-tick (only fires when ambient sound is active)
  const playUiTick = useCallback((freq = 440) => {
    if (!playingRef.current || userMutedRef.current) return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
      osc.frequency.exponentialRampToValueAtTime(freq * 0.84, now + 0.085);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.02, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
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
      const activeTrack = AMBIENT_TRACKS[trackIndexRef.current] ?? AMBIENT_TRACKS[0];
      if (document.hidden && !audio.paused) {
        fadeVolumeTo(0, 260, () => audio.pause());
      } else if (!document.hidden && playingRef.current && !userMutedRef.current) {
        audio
          .play()
          .then(() => fadeVolumeTo(activeTrack.volume, 700))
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
      value={{
        isPlaying,
        isMuted,
        isReady,
        currentTrack,
        nextTrack,
        startAmbient,
        toggleAmbient,
        cycleTrack,
        playUiTick,
      }}
    >
      {children}
    </AmbientAudioContext.Provider>
  );
};

export function useAmbientAudio(): AudioContextValue {
  return useContext(AmbientAudioContext);
}
