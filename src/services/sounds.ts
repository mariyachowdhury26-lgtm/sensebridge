import { Howl } from 'howler';

interface ActiveSound {
  howl: Howl;
  id: number;
}

const activeSounds = new Map<string, ActiveSound>();

const soundLibrary: Record<string, { local: string; cdn: string }> = {
  rain: {
    local: '/sounds/rain.mp3',
    cdn: 'https://archive.org/download/rain_thunder_sound/rain.mp3'
  },
  ocean: {
    local: '/sounds/ocean.mp3',
    cdn: 'https://archive.org/download/ocean_waves_sound/ocean.mp3'
  },
  'white-noise': {
    local: '/sounds/white-noise.mp3',
    cdn: 'https://archive.org/download/white_noise_sound/white-noise.mp3'
  },
  forest: {
    local: '/sounds/forest.mp3',
    cdn: 'https://archive.org/download/forest_ambience_sound/forest.mp3'
  },
  heartbeat: {
    local: '/sounds/heartbeat.mp3',
    cdn: 'https://archive.org/download/heartbeat_sound/heartbeat.mp3'
  }
};

function getSoundSrc(soundId: string): string[] {
  const entry = soundLibrary[soundId];
  if (!entry) {
    console.warn(`Sound "${soundId}" not found in library`);
    return [];
  }
  return [entry.local, entry.cdn];
}

export function preloadSound(soundId: string): void {
  const src = getSoundSrc(soundId);
  if (src.length === 0) return;

  if (!activeSounds.has(soundId)) {
    const howl = new Howl({
      src,
      html5: true,
      preload: true,
      loop: true,
      volume: 0.7
    });
    activeSounds.set(soundId, { howl, id: 0 });
  }
}

export function playSound(
  soundId: string,
  options: {
    volume?: number;
    fadeIn?: number;
    loop?: boolean;
  } = {}
): void {
  const src = getSoundSrc(soundId);
  if (src.length === 0) {
    console.warn(`Cannot play: sound "${soundId}" not found`);
    return;
  }

  stopSound(soundId);

  const howl = new Howl({
    src,
    html5: true,
    loop: options.loop ?? true,
    volume: 0,
    onloaderror: (_id, err) => console.error(`Sound load error [${soundId}]:`, err),
    onplayerror: (_id, err) => console.error(`Sound play error [${soundId}]:`, err)
  });

  const id = howl.play();
  activeSounds.set(soundId, { howl, id });

  const targetVolume = options.volume ?? 0.7;
  const fadeIn = options.fadeIn ?? 2000;

  if (fadeIn > 0) {
    howl.fade(0, targetVolume, fadeIn);
  } else {
    howl.volume(targetVolume);
  }
}

export function stopSound(soundId: string, fadeOut = 2000): void {
  const active = activeSounds.get(soundId);
  if (!active) return;

  const { howl } = active;
  if (fadeOut > 0 && howl.playing()) {
    howl.fade(howl.volume(), 0, fadeOut);
    setTimeout(() => {
      howl.stop();
      howl.unload();
      activeSounds.delete(soundId);
    }, fadeOut);
  } else {
    howl.stop();
    howl.unload();
    activeSounds.delete(soundId);
  }
}

export function stopAllSounds(fadeOut = 2000): void {
  activeSounds.forEach((_active, soundId) => {
    stopSound(soundId, fadeOut);
  });
}

export function setSoundVolume(soundId: string, volume: number): void {
  const active = activeSounds.get(soundId);
  if (active) {
    active.howl.volume(Math.max(0, Math.min(1, volume)));
  }
}

export function isPlaying(soundId: string): boolean {
  const active = activeSounds.get(soundId);
  return active ? active.howl.playing() : false;
}

export function getSoundLibrary(): Array<{ id: string; name: string }> {
  return [
    { id: 'rain', name: 'Rain' },
    { id: 'ocean', name: 'Ocean Waves' },
    { id: 'white-noise', name: 'White Noise' },
    { id: 'forest', name: 'Forest' },
    { id: 'heartbeat', name: 'Heartbeat' }
  ];
}
