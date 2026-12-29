import React from 'react';
import { SkipForward, Volume2, VolumeX } from 'lucide-react';
import { useAmbientAudio } from '../lib/audio';
import { Magnetic } from './Magnetic';

export const AmbientAudioToggle: React.FC = () => {
  const { isPlaying, currentTrack, nextTrack, toggleAmbient, cycleTrack } = useAmbientAudio();

  return (
    <div
      className="no-print fixed bottom-4 right-4 z-[90] sm:bottom-6 sm:right-6"
      data-audio-toggle="true"
    >
      <Magnetic strength={0.2}>
        <div
          className={`audio-pill ${isPlaying ? 'is-playing' : ''}`}
          role="group"
          aria-label="Ambient soundtrack controls"
        >
          <button
            type="button"
            onClick={toggleAmbient}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? `${currentTrack.label} ambient music playing from ${currentTrack.source}. Mute sound`
                : `Sound Off. Play ${currentTrack.label} ambient music from ${currentTrack.source}`
            }
            title={
              isPlaying
                ? `Playing: ${currentTrack.label} (${currentTrack.source}) — Click to mute`
                : `Play calm ambient soundtrack (${currentTrack.label} · ${currentTrack.source})`
            }
            className="audio-pill__main"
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
              {isPlaying ? currentTrack.label : 'Sound Off'}
            </span>
          </button>

          <span className="audio-pill__divider" aria-hidden="true" />

          <button
            type="button"
            onClick={cycleTrack}
            aria-label={`Switch ambient track to ${nextTrack.label} from ${nextTrack.source}`}
            title={`Switch to ${nextTrack.label} (${nextTrack.source})`}
            className="audio-pill__next"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Magnetic>
    </div>
  );
};
