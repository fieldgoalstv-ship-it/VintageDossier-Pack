export type CaptionCue = {
  startSeconds: number;
  endSeconds: number;
  text: string;
};

export function escapeSrtText(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, ' ');
}

export function formatSrtTime(seconds: number): string {
  const safe = Math.max(0, seconds);
  const wholeMilliseconds = Math.round(safe * 1000);
  const hours = Math.floor(wholeMilliseconds / 3600000);
  const minutes = Math.floor((wholeMilliseconds % 3600000) / 60000);
  const secs = Math.floor((wholeMilliseconds % 60000) / 1000);
  const millis = wholeMilliseconds % 1000;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(millis).padStart(3, '0')}`;
}

export function toSrt(cues: CaptionCue[]): string {
  return cues.map((cue, index) =>
    `${index + 1}\n${formatSrtTime(cue.startSeconds)} --> ${formatSrtTime(cue.endSeconds)}\n${escapeSrtText(cue.text)}`
  ).join('\n\n') + '\n';
}

export function splitCaptionText(text: string, maxWords = 10): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const chunks: string[] = [];

  for (let index = 0; index < words.length; index += maxWords) {
    chunks.push(words.slice(index, index + maxWords).join(' '));
  }

  return chunks.length ? chunks : [''];
}
