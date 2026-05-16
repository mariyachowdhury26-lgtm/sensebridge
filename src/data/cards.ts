import { getCustomCards } from '@services/storage';
import type { PictureCard } from '@types';

export const defaultCards: PictureCard[] = [
  { id: 'happy', label: 'Happy', imageUrl: '/cards/happy.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'sad', label: 'Sad', imageUrl: '/cards/sad.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'angry', label: 'Angry', imageUrl: '/cards/angry.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'scared', label: 'Scared', imageUrl: '/cards/scared.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'tired', label: 'Tired', imageUrl: '/cards/tired.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'excited', label: 'Excited', imageUrl: '/cards/excited.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'sick', label: 'Sick', imageUrl: '/cards/sick.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'hurt', label: 'Hurt', imageUrl: '/cards/hurt.svg', categoryId: 'feelings', isCustom: false, createdAt: 0 },
  { id: 'help', label: 'Help', imageUrl: '/cards/help.svg', categoryId: 'needs', isCustom: false, createdAt: 0 },
  { id: 'break', label: 'Break', imageUrl: '/cards/break.svg', categoryId: 'needs', isCustom: false, createdAt: 0 },
  { id: 'bathroom', label: 'Bathroom', imageUrl: '/cards/bathroom.svg', categoryId: 'needs', isCustom: false, createdAt: 0 },
  { id: 'home', label: 'Go Home', imageUrl: '/cards/home.svg', categoryId: 'needs', isCustom: false, createdAt: 0 },
  { id: 'quiet', label: 'Quiet', imageUrl: '/cards/quiet.svg', categoryId: 'needs', isCustom: false, createdAt: 0 },
  { id: 'hug', label: 'Hug', imageUrl: '/cards/hug.svg', categoryId: 'needs', isCustom: false, createdAt: 0 },
  { id: 'space', label: 'Space', imageUrl: '/cards/space.svg', categoryId: 'needs', isCustom: false, createdAt: 0 },
  { id: 'water', label: 'Water', imageUrl: '/cards/water.svg', categoryId: 'food', isCustom: false, createdAt: 0 },
  { id: 'eat', label: 'Eat', imageUrl: '/cards/eat.svg', categoryId: 'food', isCustom: false, createdAt: 0 },
  { id: 'snack', label: 'Snack', imageUrl: '/cards/snack.svg', categoryId: 'food', isCustom: false, createdAt: 0 },
  { id: 'apple', label: 'Apple', imageUrl: '/cards/apple.svg', categoryId: 'food', isCustom: false, createdAt: 0 },
  { id: 'banana', label: 'Banana', imageUrl: '/cards/banana.svg', categoryId: 'food', isCustom: false, createdAt: 0 },
  { id: 'milk', label: 'Milk', imageUrl: '/cards/milk.svg', categoryId: 'food', isCustom: false, createdAt: 0 },
  { id: 'bread', label: 'Bread', imageUrl: '/cards/bread.svg', categoryId: 'food', isCustom: false, createdAt: 0 },
  { id: 'play', label: 'Play', imageUrl: '/cards/play.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'stop', label: 'Stop', imageUrl: '/cards/stop.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'go', label: 'Go', imageUrl: '/cards/go.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'want', label: 'Want', imageUrl: '/cards/want.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'look', label: 'Look', imageUrl: '/cards/look.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'listen', label: 'Listen', imageUrl: '/cards/listen.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'share', label: 'Share', imageUrl: '/cards/share.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'wait', label: 'Wait', imageUrl: '/cards/wait.svg', categoryId: 'actions', isCustom: false, createdAt: 0 },
  { id: 'mom', label: 'Mom', imageUrl: '/cards/mom.svg', categoryId: 'people', isCustom: false, createdAt: 0 },
  { id: 'dad', label: 'Dad', imageUrl: '/cards/dad.svg', categoryId: 'people', isCustom: false, createdAt: 0 },
  { id: 'teacher', label: 'Teacher', imageUrl: '/cards/teacher.svg', categoryId: 'people', isCustom: false, createdAt: 0 },
  { id: 'friend', label: 'Friend', imageUrl: '/cards/friend.svg', categoryId: 'people', isCustom: false, createdAt: 0 },
  { id: 'doctor', label: 'Doctor', imageUrl: '/cards/doctor.svg', categoryId: 'people', isCustom: false, createdAt: 0 },
  { id: 'school', label: 'School', imageUrl: '/cards/school.svg', categoryId: 'places', isCustom: false, createdAt: 0 },
  { id: 'park', label: 'Park', imageUrl: '/cards/park.svg', categoryId: 'places', isCustom: false, createdAt: 0 },
  { id: 'store', label: 'Store', imageUrl: '/cards/store.svg', categoryId: 'places', isCustom: false, createdAt: 0 },
  { id: 'bedroom', label: 'Bedroom', imageUrl: '/cards/bedroom.svg', categoryId: 'places', isCustom: false, createdAt: 0 },
  { id: 'what', label: 'What?', imageUrl: '/cards/what.svg', categoryId: 'questions', isCustom: false, createdAt: 0 },
  { id: 'where', label: 'Where?', imageUrl: '/cards/where.svg', categoryId: 'questions', isCustom: false, createdAt: 0 },
  { id: 'why', label: 'Why?', imageUrl: '/cards/why.svg', categoryId: 'questions', isCustom: false, createdAt: 0 },
  { id: 'when', label: 'When?', imageUrl: '/cards/when.svg', categoryId: 'questions', isCustom: false, createdAt: 0 },
  { id: 'yes', label: 'Yes', imageUrl: '/cards/yes.svg', categoryId: 'answers', isCustom: false, createdAt: 0 },
  { id: 'no', label: 'No', imageUrl: '/cards/no.svg', categoryId: 'answers', isCustom: false, createdAt: 0 },
  { id: 'maybe', label: 'Maybe', imageUrl: '/cards/maybe.svg', categoryId: 'answers', isCustom: false, createdAt: 0 },
  { id: 'done', label: 'Done', imageUrl: '/cards/done.svg', categoryId: 'answers', isCustom: false, createdAt: 0 },
  { id: 'more', label: 'More', imageUrl: '/cards/more.svg', categoryId: 'answers', isCustom: false, createdAt: 0 },
  { id: 'all-done', label: 'All Done', imageUrl: '/cards/all-done.svg', categoryId: 'answers', isCustom: false, createdAt: 0 }
];

export async function getMergedCardLibrary(): Promise<PictureCard[]> {
  try {
    const customCards = await getCustomCards();
    const cardMap = new Map<string, PictureCard>();

    for (const card of defaultCards) {
      cardMap.set(card.id, card);
    }
    for (const card of customCards) {
      cardMap.set(card.id, card);
    }

    const merged = Array.from(cardMap.values());
    merged.sort((a, b) => {
      if (a.categoryId !== b.categoryId) {
        return a.categoryId.localeCompare(b.categoryId);
      }
      if (a.isCustom !== b.isCustom) {
        return a.isCustom ? 1 : -1;
      }
      return a.label.localeCompare(b.label);
    });
    return merged;
  } catch (err) {
    console.error('Failed to merge card library:', err);
    return [...defaultCards];
  }
}

export async function getCustomCardLibrary(): Promise<PictureCard[]> {
  try {
    return await getCustomCards();
  } catch (err) {
    console.error('Failed to load custom cards:', err);
    return [];
  }
}

export function isDefaultCardId(cardId: string): boolean {
  return defaultCards.some(card => card.id === cardId);
}

export async function getActiveCategories(): Promise<string[]> {
  const cards = await getMergedCardLibrary();
  return Array.from(new Set(cards.map(c => c.categoryId))).sort();
}
