import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAmbientAudio } from '../lib/audio';
import { Magnetic } from './Magnetic';

export const AmbientAudioToggle: React.FC = () => {
  const { isPlaying, toggleAmbient } = useAmbientAudio();

  return (
    <div className="no-print fixed bottom-4 right-4 z-[90] sm:bottom-6 sm:right-6">
      <Magnetic strength={0.22}>
        <button
          type="button"
          data-audio-toggle="true"
          onClick={toggleAmbient}
          aria-label={isPlaying ? 'Mute ambient background music' : 'Play eerie calm ambient music'}
          title={
            isPlaying
              ? 'Playing: What Was Forgotten (Remastered Ambient) — Click to mute'
              : 'Play ambient soundtrack (What Was Forgotten)'
          }
          className={`audio-pill ${isPlaying ? 'is-playing' : ''}`}
        >
          <span className="audio-pill__icon" aria-hidden="true">
            {isPlaying ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </span>

          <span className="audio-eq" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>

          <span className="audio-pill__label">
            {isPlaying ? 'Sound On' : 'Sound Off'}
          </span>
        </button>
      </Magnetic>
    </div>
  );
};
