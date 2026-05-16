import { getAppState, getCustomCards, getSchedules, getSettings, getProgress } from './storage';
import type { PictureCard, DailySchedule, AppSettings, ProgressEntry, AppState } from '@types';

export interface BackupData {
  version: number;
  exportedAt: number;
  appName: string;
  appVersion: string;
  data: {
    settings: AppSettings;
    customCards: PictureCard[];
    schedules: DailySchedule[];
    progress: ProgressEntry[];
    appState?: AppState;
  };
}

const BACKUP_VERSION = 1;
const APP_NAME = 'SenseBridge';
const APP_VERSION = '0.1.0';

export async function createBackup(): Promise<string> {
  const [settings, customCards, schedules, progress, appState] = await Promise.all([
    getSettings(),
    getCustomCards(),
    getSchedules(),
    getProgress(),
    getAppState()
  ]);

  const backup: BackupData = {
    version: BACKUP_VERSION,
    exportedAt: Date.now(),
    appName: APP_NAME,
    appVersion: APP_VERSION,
    data: {
      settings,
      customCards,
      schedules,
      progress,
      appState: appState ?? undefined
    }
  };

  return JSON.stringify(backup, null, 2);
}

export function validateBackup(jsonString: string): BackupData {
  let parsed: unknown;

  try {
    parsed = JSON.parse(jsonString);
  } catch {
    throw new Error('Invalid JSON format. Please select a valid SenseBridge backup file.');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Backup file is empty or corrupted.');
  }

  const backup = parsed as Record<string, unknown>;

  if (!('version' in backup) || typeof backup.version !== 'number') {
    throw new Error('Unrecognized backup format. Missing version field.');
  }

  if (backup.version > BACKUP_VERSION) {
    throw new Error(`This backup was created with a newer version of SenseBridge (${backup.version}). Please update the app to restore this backup.`);
  }

  if ('appName' in backup && backup.appName !== APP_NAME) {
    throw new Error(`This backup appears to be from a different app (${backup.appName}). Please select a SenseBridge backup file.`);
  }

  if (!('data' in backup) || !backup.data || typeof backup.data !== 'object') {
    throw new Error('Backup file is missing data section.');
  }

  const data = backup.data as Record<string, unknown>;
  const requiredSections = ['settings', 'customCards', 'schedules', 'progress'];

  for (const section of requiredSections) {
    if (!(section in data)) {
      throw new Error(`Backup is missing "${section}" data.`);
    }
  }

  return backup as unknown as BackupData;
}

export async function restoreBackup(backup: BackupData): Promise<void> {
  const { set, createStore } = await import('idb-keyval');
  const customStore = createStore('sensebridge-db', 'sensebridge-store');
  const { data } = backup;

  const operations = [
    set('app_settings', data.settings, customStore),
    set('custom_cards', data.customCards, customStore),
    set('schedules', data.schedules, customStore),
    set('progress', data.progress, customStore)
  ];

  if (data.appState) {
    operations.push(set('app_state', data.appState, customStore));
  }

  await Promise.all(operations);
}

export function downloadBackupFile(jsonString: string, filename?: string): void {
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename || `sensebridge-backup-${formatDate(new Date())}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('FileReader did not return text.'));
      }
    };

    reader.onerror = () => {
      reject(new Error(`Failed to read file: ${reader.error?.message || 'Unknown error'}`));
    };

    reader.readAsText(file);
  });
}

function formatDate(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
}

export async function exportBackup(): Promise<void> {
  const json = await createBackup();
  downloadBackupFile(json);
}

export async function importBackup(file: File): Promise<BackupData> {
  const text = await readFileAsText(file);
  const backup = validateBackup(text);
  await restoreBackup(backup);
  return backup;
}
