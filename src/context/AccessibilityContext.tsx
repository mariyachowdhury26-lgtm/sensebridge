import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { getSettings, saveSettings } from '@services/storage';
import type { AppSettings, AccessibilityPreferences } from '@types';

interface AccessibilityContextType {
  preferences: AccessibilityPreferences;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  setAccessibility: (settings: AppSettings) => void;
  toggleHighContrast: () => void;
  toggleReduceAnimations: () => void;
  toggleLargeTouchTargets: () => void;
  setVoiceRate: (rate: number) => void;
  setVoicePitch: (pitch: number) => void;
  setTouchTargetSize: (size: AppSettings['touchTargetSize']) => void;
  resetToDefaults: () => void;
  isLoading: boolean;
}

const defaultSettings: AppSettings = {
  touchTargetSize: 'standard',
  voiceRate: 1,
  voicePitch: 1,
  voiceVolume: 1,
  selectedVoiceURI: null,
  highContrast: false,
  reduceAnimations: false,
  showTextLabels: false,
  soundVolume: 0.7,
  dbVersion: 1
};

const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

export function useAccessibility(): AccessibilityContextType {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}

interface AccessibilityProviderProps {
  children: ReactNode;
}

export function AccessibilityProvider({ children }: AccessibilityProviderProps): JSX.Element {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  const applyThemeClass = useCallback((current: AppSettings) => {
    if (typeof document === 'undefined') return;
    const body = document.body;
    const root = document.documentElement;

    body.classList.remove('high-contrast', 'dark-mode', 'reduce-animations', 'large-touch');

    if (current.highContrast) {
      body.classList.add('high-contrast');
    }

    if (current.reduceAnimations) {
      body.classList.add('reduce-animations');
    }

    if (current.touchTargetSize === 'large' || current.touchTargetSize === 'extra-large') {
      root.style.setProperty('--touch-target', current.touchTargetSize === 'extra-large' ? '120px' : '96px');
      body.classList.add('large-touch');
    } else {
      root.style.setProperty('--touch-target', '76px');
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await getSettings();
        setSettings(stored);
        applyThemeClass(stored);
      } catch (err) {
        console.error('Failed to load accessibility settings:', err);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [applyThemeClass]);

  useEffect(() => {
    applyThemeClass(settings);
  }, [settings, applyThemeClass]);

  const updateSetting = useCallback(<K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings(prev => {
      const updated = { ...prev, [key]: value };
      saveSettings(updated).catch(err => {
        console.error('Failed to save settings:', err);
      });
      return updated;
    });
  }, []);

  const setAccessibility = useCallback((updatedSettings: AppSettings) => {
    setSettings(updatedSettings);
    saveSettings(updatedSettings).catch(err => {
      console.error('Failed to save accessibility settings:', err);
    });
  }, []);

  const toggleHighContrast = useCallback(() => {
    updateSetting('highContrast', !settings.highContrast);
  }, [settings.highContrast, updateSetting]);

  const toggleReduceAnimations = useCallback(() => {
    updateSetting('reduceAnimations', !settings.reduceAnimations);
  }, [settings.reduceAnimations, updateSetting]);

  const toggleLargeTouchTargets = useCallback(() => {
    const sizes: AppSettings['touchTargetSize'][] = ['standard', 'large', 'extra-large'];
    const currentIndex = sizes.indexOf(settings.touchTargetSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    updateSetting('touchTargetSize', sizes[nextIndex]);
  }, [settings.touchTargetSize, updateSetting]);

  const setVoiceRate = useCallback((rate: number) => {
    updateSetting('voiceRate', Math.max(0.5, Math.min(2, rate)));}
  , [updateSetting]);

  const setVoicePitch = useCallback((pitch: number) => {
    updateSetting('voicePitch', Math.max(0.5, Math.min(2, pitch)));}
  , [updateSetting]);

  const setTouchTargetSize = useCallback((size: AppSettings['touchTargetSize']) => {
    updateSetting('touchTargetSize', size);
  }, [updateSetting]);

  const resetToDefaults = useCallback(() => {
    setSettings(defaultSettings);
    saveSettings(defaultSettings).catch(err => {
      console.error('Failed to reset settings:', err);
    });
  }, []);

  const hasActiveFeatures =
    settings.highContrast ||
    settings.reduceAnimations ||
    settings.touchTargetSize !== 'standard' ||
    settings.voiceRate !== 1;

  const themeClass = settings.highContrast ? 'high-contrast' : '';
  const fontScale = settings.touchTargetSize === 'extra-large' ? 1.25 : settings.touchTargetSize === 'large' ? 1.1 : 1;

  const preferences: AccessibilityPreferences = {
    settings,
    hasActiveFeatures,
    themeClass,
    fontScale,
    touchTargetSize: settings.touchTargetSize,
    highContrast: settings.highContrast,
    reduceAnimations: settings.reduceAnimations,
    showTextLabels: settings.showTextLabels,
    largeTouchTargets: settings.touchTargetSize !== 'standard',
    voiceRate: settings.voiceRate,
    voicePitch: settings.voicePitch,
    voiceVolume: settings.voiceVolume,
    soundVolume: settings.soundVolume
  };

  const value: AccessibilityContextType = {
    preferences,
    updateSetting,
    setAccessibility,
    toggleHighContrast,
    toggleReduceAnimations,
    toggleLargeTouchTargets,
    setVoiceRate,
    setVoicePitch,
    setTouchTargetSize,
    resetToDefaults,
    isLoading
  };

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}
