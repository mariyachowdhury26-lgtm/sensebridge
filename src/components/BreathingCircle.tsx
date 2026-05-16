import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

interface BreathingCircleProps {
  isActive: boolean;
  onToggle: () => void;
  durationSeconds?: number;
}

export default function BreathingCircle({
  isActive,
  onToggle,
  durationSeconds = 8
}: BreathingCircleProps): JSX.Element {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [progress, setProgress] = useState(0);

  const timeline = useMemo(() => [
    { phase: 'inhale', duration: Math.round(durationSeconds * 0.4) },
    { phase: 'hold', duration: Math.round(durationSeconds * 0.2) },
    { phase: 'exhale', duration: Math.round(durationSeconds * 0.4) }
  ], [durationSeconds]);

  useEffect(() => {
    if (!isActive) {
      setPhase('inhale');
      setProgress(0);
      return;
    }

    let elapsed = 0;
    const total = timeline.reduce((sum, item) => sum + item.duration, 0);
    const interval = window.setInterval(() => {
      elapsed += 1;
      const nextTotal = elapsed % (total || 1);
      let running = 0;
      for (const item of timeline) {
        if (nextTotal < running + item.duration) {
          setPhase(item.phase as typeof phase);
          break;
        }
        running += item.duration;
      }
      setProgress((nextTotal / total) * 100);
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [isActive, timeline]);

  return (
    <div className="flex flex-col items-center gap-4 px-4 py-6 bg-sb-bg-soft rounded-card border border-sb-border">
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ scale: isActive ? 1.15 : 1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="flex items-center justify-center rounded-full bg-sb-primary/10"
          style={{ width: 220, height: 220 }}
        >
          <motion.div
            animate={{ scale: isActive ? 0.8 : 0.5 }}
            transition={{ duration: durationSeconds / 2, ease: 'easeInOut', repeat: isActive ? Infinity : 0, repeatType: 'mirror' }}
            className="rounded-full bg-sb-primary/30"
            style={{ width: 150, height: 150 }}
          >
            <div className="flex h-full w-full items-center justify-center rounded-full text-sb-text font-semibold text-lg">
              {phase}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="w-full rounded-button bg-white border border-sb-border overflow-hidden">
        <div
          className="h-2 bg-sb-primary transition-all duration-1000 ease-sensory"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        onClick={onToggle}
        className="rounded-button bg-sb-primary px-5 py-3 text-white font-semibold shadow-md hover:bg-sb-primary-dark"
      >
        {isActive ? 'Pause' : 'Start'} breathing
      </button>
    </div>
  );
}
