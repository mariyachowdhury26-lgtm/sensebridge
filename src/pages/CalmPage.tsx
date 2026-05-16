import { useState } from 'react';
import type { AmbientTrack, AccessibilityPreferences } from '@types';
import SoundPlayer from '@components/SoundPlayer';
import BreathingCircle from '@components/BreathingCircle';
import VisualTimer from '@components/VisualTimer';

interface CalmPageProps {
  tracks: AmbientTrack[];
  selectedTrackId: string;
  accessibility: AccessibilityPreferences;
  onTrackSelect: (trackId: string) => void;
}

export default function CalmPage({
  tracks,
  selectedTrackId,
  onTrackSelect
}: CalmPageProps): JSX.Element {
  const [timerDuration, setTimerDuration] = useState(20);
  const [showTimer, setShowTimer] = useState(true);

  return (
    <main className="space-y-6 p-4">
      <section className="space-y-4 rounded-card border border-sb-border bg-white p-4 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-sb-text">Calm corner</h2>
          <p className="text-sm text-sb-text-muted">Soothing audio and breathing activities for quiet moments.</p>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <SoundPlayer tracks={tracks} selectedTrackId={selectedTrackId} onSelectTrack={onTrackSelect} />
          <BreathingCircle
            isActive={showTimer}
            onToggle={() => setShowTimer(prev => !prev)}
            durationSeconds={timerDuration}
          />
        </div>
      </section>

      <section className="space-y-4 rounded-card border border-sb-border bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-sb-text">Set a quiet timer</h3>
            <p className="text-sm text-sb-text-muted">Choose a simple countdown to help transitions feel calm.</p>
          </div>
          <select
            value={timerDuration}
            onChange={(event) => setTimerDuration(Number(event.target.value))}
            className="rounded-button border border-sb-border bg-sb-bg-soft px-3 py-2 focus:ring-2 focus:ring-sb-primary"
          >
            {[10, 20, 30, 45, 60].map(value => (
              <option key={value} value={value}>{value} seconds</option>
            ))}
          </select>
        </div>

        <VisualTimer duration={timerDuration} onComplete={() => {}} />
      </section>
    </main>
  );
}
