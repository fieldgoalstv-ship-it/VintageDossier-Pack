export type AudioAsset = {
  url: string;
  name: string;
  mimeType: string;
  durationSeconds?: number;
};

export type SoundEffectAsset = {
  url: string;
  name: 'sting' | 'archive-pulse' | 'page-turn' | 'tension-rise' | 'resolution';
  startSeconds: number;
  volume?: number;
};

export type TimelineBeat = {
  name: string;
  startSeconds: number;
  endSeconds: number;
};

export function validateAudioAsset(file: File): string[] {
  const errors: string[] = [];
  const supported = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/aac', 'audio/ogg'];

  const typeSupported = supported.includes(file.type.toLowerCase());
  const extensionSupported = /\.(mp3|wav|m4a|aac|ogg)$/i.test(file.name);

  if (!typeSupported && !extensionSupported) {
    errors.push('Unsupported file type. Upload MP3, WAV, M4A/AAC, or OGG audio.');
  }
  if (file.size > 100 * 1024 * 1024) {
    errors.push('Audio exceeds the 100 MB upload limit.');
  }
  return errors;
}

export function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const audio = document.createElement('audio');
    audio.preload = 'metadata';

    audio.onloadedmetadata = () => {
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
      URL.revokeObjectURL(objectUrl);
      resolve(duration);
    };
    audio.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read this audio file.'));
    };
    audio.src = objectUrl;
  });
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
  const minutes = Math.floor(safe / 60);
  const remainder = Math.floor(safe % 60);
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}

export function buildTimeline(sectionCount: number, durationSeconds: number): TimelineBeat[] {
  const count = Math.max(1, sectionCount);
  const sectionLength = durationSeconds / count;

  return Array.from({length: count}, (_, index) => ({
    name: `Section ${index + 1}`,
    startSeconds: index * sectionLength,
    endSeconds: (index + 1) * sectionLength
  }));
}
