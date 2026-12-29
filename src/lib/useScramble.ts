import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/↗';

export function useScramble(text: string) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [text]);

  const trigger = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !fine) return;

    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    let frame = 0;

    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < frame) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      frame += 0.65;
      if (frame >= text.length) {
        setDisplay(text);
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, 22);
  }, [text]);

  return { display, trigger };
}
