import type { CardCategory } from '@types';

export const defaultCategories: CardCategory[] = [
  { id: 'feelings', name: 'Feelings', icon: 'heart', sortOrder: 0 },
  { id: 'needs', name: 'Needs', icon: 'hand', sortOrder: 1 },
  { id: 'food', name: 'Food', icon: 'apple', sortOrder: 2 },
  { id: 'actions', name: 'Actions', icon: 'star', sortOrder: 3 },
  { id: 'people', name: 'People', icon: 'users', sortOrder: 4 },
  { id: 'places', name: 'Places', icon: 'map', sortOrder: 5 },
  { id: 'questions', name: 'Questions', icon: 'help', sortOrder: 6 },
  { id: 'answers', name: 'Answers', icon: 'check', sortOrder: 7 }
];
