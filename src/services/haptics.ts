export const HapticPatterns = {
  TAP: [15],
  SPEAK: [20, 30, 20],
  SUCCESS: [10, 50, 10, 50, 10],
  ERROR: [40, 20, 40],
  TASK_DONE: [15, 30, 15, 30, 15, 60],
  BREATHE_IN: [30],
  BREATHE_OUT: [20],
  CALM_START: [10, 20, 10],
  NAVIGATE: [12],
  TOGGLE: [8],
  DELETE: [25, 15, 25]
} as const;

type HapticPatternKey = keyof typeof HapticPatterns;

export function isHapticsSupported(): boolean {
  return typeof navigator !== 'undefined' && 'vibrate' in navigator;
}

export function triggerHaptic(pattern: HapticPatternKey | number[]): void {
  if (!isHapticsSupported()) {
    return;
  }

  try {
    const patternArray = Array.isArray(pattern) ? pattern : HapticPatterns[pattern];
    navigator.vibrate(patternArray);
  } catch {
    // Ignore failures silently.
  }
}

export function hapticTap(): void {
  triggerHaptic('TAP');
}

export function hapticSpeak(): void {
  triggerHaptic('SPEAK');
}

export function hapticSuccess(): void {
  triggerHaptic('SUCCESS');
}

export function hapticError(): void {
  triggerHaptic('ERROR');
}

export function hapticTaskDone(): void {
  triggerHaptic('TASK_DONE');
}

export function hapticBreath(phase: 'inhale' | 'exhale'): void {
  triggerHaptic(phase === 'inhale' ? 'BREATHE_IN' : 'BREATHE_OUT');
}

export function hapticNavigate(): void {
  triggerHaptic('NAVIGATE');
}

export function hapticToggle(): void {
  triggerHaptic('TOGGLE');
}

export function hapticDelete(): void {
  triggerHaptic('DELETE');
}

export function stopHaptics(): void {
  if (!isHapticsSupported()) {
    return;
  }

  try {
    navigator.vibrate(0);
  } catch {
    // Ignore.
  }
}

export function areHapticsEnabled(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const stored = localStorage.getItem('sensebridge-haptics-enabled');
    return stored === null ? true : stored === 'true';
  } catch {
    return true;
  }
}

export function setHapticsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem('sensebridge-haptics-enabled', String(enabled));
  } catch {
    // Ignore.
  }
}

export function hapticIfEnabled(pattern: HapticPatternKey | number[]): void {
  if (areHapticsEnabled()) {
    triggerHaptic(pattern);
  }
}
