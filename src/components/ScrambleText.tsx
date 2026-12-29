import React from 'react';
import { useScramble } from '../lib/useScramble';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({ text, className }) => {
  const { display, trigger } = useScramble(text);
  return (
    <span className={className} onMouseEnter={trigger}>
      {display}
    </span>
  );
};
