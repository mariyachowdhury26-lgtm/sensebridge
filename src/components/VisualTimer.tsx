import { useEffect, useState } from 'react';

interface VisualTimerProps {
  duration: number;
  onComplete?: () => void;
}

export default function VisualTimer({ duration, onComplete }: VisualTimerProps): JSX.Element {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => setTimeLeft(prev => Math.max(prev - 1, 0)), 1000);
    return () => window.clearTimeout(timer);
  }, [running, timeLeft, onComplete]);

  const progress = Math.round(((duration - timeLeft) / duration) * 100);

  return (
    <div className="space-y-4 rounded-card border border-sb-border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-sb-text">Visual timer</h2>
          <p className="text-sm text-sb-text-muted">Follow the progress until the next step.</p>
        </div>
        <span className="font-semibold text-sb-primary">{timeLeft}s</span>
      </div>

      <div className="w-full h-4 rounded-full bg-sb-border overflow-hidden">
        <div className="h-full bg-sb-primary transition-all duration-1000 ease-sensory" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex justify-between gap-2">
        <button
          type="button"
          onClick={() => setRunning(prev => !prev)}
          className={`rounded-button px-4 py-2 font-semibold text-white ${running ? 'bg-sb-danger' : 'bg-sb-primary'}`}
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setTimeLeft(duration);
          }}
          className="rounded-button px-4 py-2 bg-sb-border text-sb-text-muted font-semibold"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
