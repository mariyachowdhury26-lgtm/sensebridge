import { useState } from 'react';
import type { ScheduleItem as ScheduleItemType, AccessibilityPreferences } from '@types';
import ScheduleItem from '@components/ScheduleItem';
import VisualTimer from '@components/VisualTimer';

interface SchedulePageProps {
  schedule: ScheduleItemType[];
  accessibility: AccessibilityPreferences;
  onToggleComplete: (id: string) => void;
}

export default function SchedulePage({ schedule, onToggleComplete }: SchedulePageProps): JSX.Element {
  const [activeTimerDuration, setActiveTimerDuration] = useState(30);

  return (
    <main className="space-y-6 p-4">
      <section className="space-y-4 rounded-card border border-sb-border bg-white p-4 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-sb-text">Daily routine</h2>
          <p className="text-sm text-sb-text-muted">Review each step with a calm, visual plan.</p>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <div className="space-y-4">
            {schedule.map(item => (
              <ScheduleItem key={item.id} item={item} onToggleComplete={onToggleComplete} />
            ))}
          </div>
          <div className="rounded-card border border-sb-border bg-sb-bg-soft p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-sb-text">Quiet countdown</h3>
                <p className="text-sm text-sb-text-muted">Use a visual timer to help with the next task.</p>
              </div>
              <select
                value={activeTimerDuration}
                onChange={(event) => setActiveTimerDuration(Number(event.target.value))}
                className="rounded-button border border-sb-border bg-white px-3 py-2 focus:ring-2 focus:ring-sb-primary"
              >
                {[15, 30, 45, 60].map(value => (
                  <option key={value} value={value}>{value} sec</option>
                ))}
              </select>
            </div>
            <VisualTimer duration={activeTimerDuration} onComplete={() => {}} />
          </div>
        </div>
      </section>
    </main>
  );
}
