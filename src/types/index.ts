export interface PictureCard {
  id: string;
  label: string;
  imageUrl: string;
  categoryId: string;
  isCustom: boolean;
  createdAt: number;
}

export interface CardCategory {
  id: string;
  name: string;
  icon: string;
  sortOrder: number;
}

export interface SentenceItem {
  cardId: string;
  label: string;
  timestamp: number;
}

export interface ScheduleItem {
  id: string;
  cardId: string;
  label: string;
  imageUrl: string;
  isCompleted: boolean;
  order: number;
  time?: string;
}

export type ScheduleTask = ScheduleItem;

export interface DailySchedule {
  id: string;
  name: string;
  tasks: ScheduleItem[];
  isActive: boolean;
}

export interface AppSettings {
  touchTargetSize: 'standard' | 'large' | 'extra-large';
  voiceRate: number;
  voicePitch: number;
  voiceVolume: number;
  selectedVoiceURI: string | null;
  highContrast: boolean;
  reduceAnimations: boolean;
  soundVolume: number;
  showTextLabels: boolean;
  dbVersion: number;
}

export interface AccessibilityPreferences {
  settings: AppSettings;
  hasActiveFeatures: boolean;
  themeClass: string;
  fontScale: number;
  touchTargetSize: AppSettings['touchTargetSize'];
  highContrast: boolean;
  reduceAnimations: boolean;
  showTextLabels: boolean;
  largeTouchTargets: boolean;
  voiceRate: number;
  voicePitch: number;
  voiceVolume: number;
  soundVolume: number;
}

export interface AmbientTrack {
  id: string;
  name: string;
  description: string;
  category: string;
  fileName: string;
}

export interface AppState {
  cards: PictureCard[];
  accessibility: AccessibilityPreferences;
  selectedTrackId: string;
  schedule: ScheduleItem[];
}

export interface ProgressEntry {
  id: string;
  type: 'communication' | 'schedule' | 'sensory';
  detail: string;
  timestamp: number;
}

export interface SoundAsset {
  id: string;
  name: string;
  fileName: string;
  category: 'nature' | 'white-noise' | 'ambient';
}

export interface VisualStimulationConfig {
  colors: string[];
  duration: number;
  easing: 'linear' | 'ease-in-out';
}

export const DEFAULT_VISUAL_CONFIG: VisualStimulationConfig = {
  colors: ['#2563EB', '#0891B2', '#7C3AED', '#2563EB'],
  duration: 12,
  easing: 'linear'
};

export type AppPage = 'home' | 'communication' | 'calm' | 'schedule' | 'settings';
