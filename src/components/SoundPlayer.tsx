import { useEffect, useMemo, useState } from 'react';
import type { AmbientTrack } from '@types';
import { playSound, stopSound, setSoundVolume } from '@services/sounds';

interface SoundPlayerProps {
  tracks: AmbientTrack[];
  selectedTrackId: string;
  onSelectTrack: (trackId: string) => void;
}

export default function SoundPlayer({ tracks, selectedTrackId, onSelectTrack }: SoundPlayerProps): JSX.Element {
  const [volume, setLocalVolume] = useState(0.6);

  const selectedTrack = useMemo(() => {
    return tracks.find(track => track.id === selectedTrackId) ?? tracks[0];
  }, [tracks, selectedTrackId]);

  useEffect(() => {
    if (selectedTrackId) {
      setSoundVolume(selectedTrackId, volume);
    }
  }, [selectedTrackId, volume]);

  useEffect(() => {
    if (!selectedTrack) return undefined;
    playSound(selectedTrack.id, { volume });
    return () => stopSound(selectedTrack.id);
  }, [selectedTrack, volume]);

  return (
    <div className="space-y-4 p-4 bg-white rounded-card border border-sb-border shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-sb-text">Calming audio</h2>
          <p className="text-sm text-sb-text-muted">Choose a track and adjust the volume to soothe focus.</p>
        </div>
      </div>

      <div className="grid gap-3">
        {tracks.map(track => (
          <button
            key={track.id}
            type="button"
            onClick={() => onSelectTrack(track.id)}
            className={`
              w-full rounded-button border px-4 py-3 text-left transition-all duration-sensory ease-sensory
              ${selectedTrackId === track.id
                ? 'border-sb-primary bg-sb-primary/10 shadow-sm'
                : 'border-sb-border bg-white hover:bg-sb-bg-soft'
              }
            `}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-sb-text">{track.name}</p>
                <p className="text-sm text-sb-text-muted">{track.description}</p>
              </div>
              <span className="text-sb-primary font-bold">{selectedTrackId === track.id ? 'Playing' : 'Play'}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <label htmlFor="ambient-volume" className="block text-sm font-semibold text-sb-text">Volume</label>
        <input
          id="ambient-volume"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => setLocalVolume(Number(event.target.value))}
          className="w-full accent-sb-primary"
        />
      </div>
    </div>
  );
}
