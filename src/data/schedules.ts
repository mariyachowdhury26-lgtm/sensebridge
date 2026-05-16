import type { DailySchedule } from '@types';

export const defaultSchedules: DailySchedule[] = [
  {
    id: 'morning',
    name: 'Morning Routine',
    isActive: true,
    tasks: [
      { id: 'm1', cardId: 'wake', label: 'Wake Up', imageUrl: '/cards/wake.svg', isCompleted: false, order: 0 },
      { id: 'm2', cardId: 'bathroom', label: 'Bathroom', imageUrl: '/cards/bathroom.svg', isCompleted: false, order: 1 },
      { id: 'm3', cardId: 'eat', label: 'Eat Breakfast', imageUrl: '/cards/eat.svg', isCompleted: false, order: 2 },
      { id: 'm4', cardId: 'brush', label: 'Brush Teeth', imageUrl: '/cards/brush.svg', isCompleted: false, order: 3 },
      { id: 'm5', cardId: 'get-dressed', label: 'Get Dressed', imageUrl: '/cards/get-dressed.svg', isCompleted: false, order: 4 },
      { id: 'm6', cardId: 'school', label: 'Go to School', imageUrl: '/cards/school.svg', isCompleted: false, order: 5 }
    ]
  },
  {
    id: 'bedtime',
    name: 'Bedtime Routine',
    isActive: false,
    tasks: [
      { id: 'b1', cardId: 'bath', label: 'Bath', imageUrl: '/cards/bath.svg', isCompleted: false, order: 0 },
      { id: 'b2', cardId: 'pajamas', label: 'Pajamas', imageUrl: '/cards/pajamas.svg', isCompleted: false, order: 1 },
      { id: 'b3', cardId: 'brush', label: 'Brush Teeth', imageUrl: '/cards/brush.svg', isCompleted: false, order: 2 },
      { id: 'b4', cardId: 'story', label: 'Story', imageUrl: '/cards/story.svg', isCompleted: false, order: 3 },
      { id: 'b5', cardId: 'hug', label: 'Hug', imageUrl: '/cards/hug.svg', isCompleted: false, order: 4 },
      { id: 'b6', cardId: 'sleep', label: 'Sleep', imageUrl: '/cards/sleep.svg', isCompleted: false, order: 5 }
    ]
  }
];
