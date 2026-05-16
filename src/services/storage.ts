import { get, set, del, keys, createStore } from 'idb-keyval';
import type { PictureCard, DailySchedule, AppSettings, ProgressEntry, AppState } from '@types';

const customStore = createStore('sensebridge-db', 'sensebridge-store');

const APP_STATE_KEY = 'app_state';
const SETTINGS_KEY = 'app_settings';
const CUSTOM_CARDS_KEY = 'custom_cards';
const SCHEDULES_KEY = 'schedules';
const PROGRESS_KEY = 'progress';

const DEFAULT_SETTINGS: AppSettings = {
  touchTargetSize: 'standard',
  voiceRate: 1,
  voicePitch: 1,
  voiceVolume: 1,
  selectedVoiceURI: null,
  highContrast: true,
  reduceAnimations: false,
  showTextLabels: true,
  soundVolume: 0.7,
  dbVersion: 1
};

export async function getSettings(): Promise<AppSettings> {
  const stored = await get<AppSettings>(SETTINGS_KEY, customStore);
  if (!stored) {
    await set(SETTINGS_KEY, DEFAULT_SETTINGS, customStore);
    return { ...DEFAULT_SETTINGS };
  }
  return { ...DEFAULT_SETTINGS, ...stored };
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await set(SETTINGS_KEY, settings, customStore);
}

export async function saveAccessibilityPreferences(settings: AppSettings): Promise<void> {
  return saveSettings(settings);
}

export async function getAppState(): Promise<AppState | null> {
  const stored = await get<AppState>(APP_STATE_KEY, customStore);
  return stored ?? null;
}

export async function saveAppState(state: AppState): Promise<void> {
  await set(APP_STATE_KEY, state, customStore);
}

export async function getCustomCards(): Promise<PictureCard[]> {
  const stored = await get<PictureCard[]>(CUSTOM_CARDS_KEY, customStore);
  return stored ?? [];
}

export async function saveCustomCard(card: PictureCard): Promise<void> {
  const existing = await getCustomCards();
  const filtered = existing.filter(c => c.id !== card.id);
  await set(CUSTOM_CARDS_KEY, [...filtered, card], customStore);
}

export async function deleteCustomCard(cardId: string): Promise<void> {
  const existing = await getCustomCards();
  await set(CUSTOM_CARDS_KEY, existing.filter(c => c.id !== cardId), customStore);
}

export async function addCustomCard(card: PictureCard): Promise<PictureCard> {
  await saveCustomCard(card);
  return card;
}

export async function getSchedules(): Promise<DailySchedule[]> {
  const stored = await get<DailySchedule[]>(SCHEDULES_KEY, customStore);
  return stored ?? [];
}

export async function saveSchedule(schedule: DailySchedule): Promise<void> {
  const existing = await getSchedules();
  const filtered = existing.filter(s => s.id !== schedule.id);
  await set(SCHEDULES_KEY, [...filtered, schedule], customStore);
}

export async function deleteSchedule(scheduleId: string): Promise<void> {
  const existing = await getSchedules();
  await set(SCHEDULES_KEY, existing.filter(s => s.id !== scheduleId), customStore);
}

export async function addProgress(entry: ProgressEntry): Promise<void> {
  const existing = await get<ProgressEntry[]>(PROGRESS_KEY, customStore);
  const list = existing ?? [];
  await set(PROGRESS_KEY, [...list, entry], customStore);
}

export async function getProgress(): Promise<ProgressEntry[]> {
  const stored = await get<ProgressEntry[]>(PROGRESS_KEY, customStore);
  return stored ?? [];
}

export async function clearProgress(): Promise<void> {
  await del(PROGRESS_KEY, customStore);
}

export async function exportAllData(): Promise<string> {
  const data = {
    settings: await getSettings(),
    customCards: await getCustomCards(),
    schedules: await getSchedules(),
    progress: await getProgress(),
    exportedAt: Date.now()
  };
  return JSON.stringify(data, null, 2);
}

export async function importAllData(jsonString: string): Promise<void> {
  const data = JSON.parse(jsonString);
  if (data.settings) await set(SETTINGS_KEY, data.settings, customStore);
  if (data.customCards) await set(CUSTOM_CARDS_KEY, data.customCards, customStore);
  if (data.schedules) await set(SCHEDULES_KEY, data.schedules, customStore);
  if (data.progress) await set(PROGRESS_KEY, data.progress, customStore);
}

export async function clearAllData(): Promise<void> {
  const allKeys = await keys(customStore);
  await Promise.all(allKeys.map(key => del(key, customStore)));
}

export async function getStorageUsage(): Promise<{ used: number; total: number }> {
  if ('storage' in navigator && 'estimate' in navigator.storage) {
    const estimate = await navigator.storage.estimate();
    return {
      used: estimate.usage ?? 0,
      total: estimate.quota ?? 0
    };
  }
  return { used: 0, total: 0 };
}
