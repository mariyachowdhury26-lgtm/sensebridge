import type { AmbientTrack, ScheduleItem } from '@types';
import { defaultCards } from './cards';
import { defaultCategories } from './categories';
import { defaultSchedules } from './schedules';

export const defaultAmbientTracks: AmbientTrack[] = [
  {
    id: 'rain',
    name: 'Rainfall',
    description: 'Soft rain for calm focus.',
    category: 'nature',
    fileName: 'rain.mp3'
  },
  {
    id: 'ocean',
    name: 'Ocean Waves',
    description: 'Gentle ocean sounds for relaxation.',
    category: 'nature',
    fileName: 'ocean.mp3'
  },
  {
    id: 'white-noise',
    name: 'White Noise',
    description: 'A steady whisper of quiet background sound.',
    category: 'ambient',
    fileName: 'white-noise.mp3'
  }
];

export const defaultSchedule: ScheduleItem[] = defaultSchedules.flatMap(schedule => schedule.tasks).map((task, index) => ({
  ...task,
  time: task.time ?? `${8 + Math.floor(index / 2)}:${(index % 2) === 0 ? '00' : '30'}`
}));

export { defaultCards, defaultCategories, defaultSchedules };
