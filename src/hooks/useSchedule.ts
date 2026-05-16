import { useEffect, useState, useCallback } from 'react';
import { getSchedules, saveSchedule } from '@services/storage';
import { defaultSchedules } from '@data/schedules';
import type { DailySchedule } from '@types';

export function useSchedule() {
  const [schedules, setSchedules] = useState<DailySchedule[]>([]);
  const [activeSchedule, setActiveSchedule] = useState<DailySchedule | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        const storedSchedules = await getSchedules();
        const merged = storedSchedules.length ? storedSchedules : defaultSchedules;
        setSchedules(merged);
        const active = merged.find(schedule => schedule.isActive) ?? merged[0] ?? null;
        setActiveSchedule(active);
      } catch (err) {
        console.error('Failed to load schedules:', err);
        setSchedules(defaultSchedules);
        setActiveSchedule(defaultSchedules[0] ?? null);
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  const switchSchedule = useCallback(async (scheduleId: string) => {
    setSchedules(prev => prev.map(schedule => ({
      ...schedule,
      isActive: schedule.id === scheduleId
    })));
    setActiveSchedule(prev => {
      const selected = schedules.find(item => item.id === scheduleId);
      return selected ?? prev;
    });
  }, [schedules]);

  const toggleTask = useCallback(async (taskId: string) => {
    setSchedules(prev => {
      const updated = prev.map(schedule => {
        if (!schedule.isActive) return schedule;
        return {
          ...schedule,
          tasks: schedule.tasks.map(task =>
            task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
          )
        };
      });

      const active = updated.find(schedule => schedule.isActive) ?? updated[0] ?? null;
      setActiveSchedule(active);
      return updated;
    });
  }, []);

  useEffect(() => {
    if (!isLoading && schedules.length) {
      schedules.forEach(schedule => {
        saveSchedule(schedule).catch(err => console.error('Failed to persist schedule:', err));
      });
    }
  }, [isLoading, schedules]);

  const resetSchedule = useCallback(() => {
    setSchedules(prev => {
      const reset = prev.map(schedule => ({
        ...schedule,
        tasks: schedule.tasks.map(task => ({ ...task, isCompleted: false }))
      }));
      const active = reset.find(schedule => schedule.isActive) ?? reset[0] ?? null;
      setActiveSchedule(active);
      return reset;
    });
  }, []);

  return {
    schedules,
    activeSchedule,
    isLoading,
    toggleTask,
    resetSchedule,
    switchSchedule
  };
}
