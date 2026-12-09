export type AudioAsset = {
  url: string;
  name: string;
  mimeType: string;
  durationSeconds?: number;
};

export function validateAudioAsset(file: File): string[] {
  const errors: string[] = [];
  if (!/^audio\/(mpeg|mp3|wav|x-wav|mp4|aac|ogg)$/i.test(file.type)) {
    errors.push('Unsupported file type. Upload MP3, WAV, M4A/AAC, or OGG audio.');
  }
  if (file.size > 100 * 1024 * 1024) {
    errors.push('Audio exceeds the 100 MB upload limit.');
  }
  return errors;
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}
