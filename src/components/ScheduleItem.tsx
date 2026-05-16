import type { ScheduleItem as ScheduleItemType } from '@types';

interface ScheduleItemProps {
  item: ScheduleItemType;
  onToggleComplete: (id: string) => void;
}

export default function ScheduleItem({ item, onToggleComplete }: ScheduleItemProps): JSX.Element {
  return (
    <div className="flex items-center justify-between gap-3 rounded-card border border-sb-border bg-white p-4 shadow-sm">
      <div>
        <p className="font-semibold text-sb-text">{item.label}</p>
        <p className="text-sm text-sb-text-muted">{item.time}</p>
      </div>
      <button
        type="button"
        onClick={() => onToggleComplete(item.id)}
        className={`rounded-button px-4 py-2 font-semibold transition-colors duration-sensory ease-sensory
          ${item.isCompleted ? 'bg-sb-success text-white' : 'bg-sb-primary text-white hover:bg-sb-primary-dark'}`}
      >
        {item.isCompleted ? 'Done' : 'Complete'}
      </button>
    </div>
  );
}
