import { useCallback } from 'react';
import { speak as speakText, stopSpeaking } from '@services/speech';
import type { AppSettings } from '@types';

export function useSpeech(settings: AppSettings) {
  const speak = useCallback(
    (text: string) => {
      speakText(text, {
        rate: settings.voiceRate,
        pitch: settings.voicePitch,
        volume: settings.voiceVolume,
        voiceURI: settings.selectedVoiceURI
      });
    },
    [settings.voiceRate, settings.voicePitch, settings.voiceVolume, settings.selectedVoiceURI]
  );

  const stop = useCallback(() => {
    stopSpeaking();
  }, []);

  return { speakCurrentSentence: speak, stop };
}
