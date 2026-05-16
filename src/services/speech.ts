let synthesis: SpeechSynthesis | null = null;
let voices: SpeechSynthesisVoice[] = [];
let isInitialized = false;

function init(): void {
  if (isInitialized || typeof window === 'undefined') return;
  synthesis = window.speechSynthesis;
  loadVoices();
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  isInitialized = true;
}

function loadVoices(): void {
  if (!synthesis) return;
  voices = synthesis.getVoices();
}

export function getAvailableVoices(): SpeechSynthesisVoice[] {
  init();
  return [...voices];
}

export function speak(
  text: string,
  options: {
    rate?: number;
    pitch?: number;
    volume?: number;
    voiceURI?: string | null;
  } = {}
): void {
  init();
  if (!synthesis) {
    console.warn('Speech synthesis not available');
    return;
  }

  synthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options.rate ?? 1;
  utterance.pitch = options.pitch ?? 1;
  utterance.volume = options.volume ?? 1;

  if (options.voiceURI) {
    const voice = voices.find(v => v.voiceURI === options.voiceURI);
    if (voice) utterance.voice = voice;
  }

  utterance.onerror = (event) => {
    console.error('Speech synthesis error:', event.error);
  };

  synthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (synthesis) {
    synthesis.cancel();
  }
}

export function isSpeaking(): boolean {
  return synthesis ? synthesis.speaking : false;
}

export function preloadVoices(): void {
  init();
  if (synthesis && !voices.length) {
    const dummy = new SpeechSynthesisUtterance('');
    dummy.volume = 0;
    synthesis.speak(dummy);
    synthesis.cancel();
  }
}
