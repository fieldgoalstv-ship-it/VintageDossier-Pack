export type ExportPreset = {
  id: 'youtube-short' | 'youtube-vertical' | 'youtube-landscape';
  label: string;
  width: number;
  height: number;
  fps: 30;
  suggestedDurationSeconds: number;
};

export const exportPresets: ExportPreset[] = [
  {id: 'youtube-short', label: 'YouTube Short', width: 1080, height: 1920, fps: 30, suggestedDurationSeconds: 120},
  {id: 'youtube-vertical', label: 'Vertical 1080', width: 1080, height: 1920, fps: 30, suggestedDurationSeconds: 180},
  {id: 'youtube-landscape', label: 'YouTube Landscape', width: 1920, height: 1080, fps: 30, suggestedDurationSeconds: 600}
];

export type RenderJobStatus = 'queued' | 'preparing' | 'rendering' | 'encoding' | 'complete' | 'failed';

export type RenderJob = {
  status: RenderJobStatus;
  progress: number;
  message: string;
  outputUrl?: string;
};

export function createInitialRenderJob(): RenderJob {
  return {status: 'queued', progress: 0, message: 'Waiting to prepare the documentary dossier.'};
}

export function getRenderProgress(frame: number, durationInFrames: number): number {
  if (durationInFrames <= 0) return 0;
  return Math.max(0, Math.min(1, frame / durationInFrames));
}

export function formatRenderStatus(job: RenderJob): string {
  if (job.status === 'complete') return 'Render complete';
  if (job.status === 'failed') return 'Render failed';
  return `${job.status.charAt(0).toUpperCase()}${job.status.slice(1)} — ${Math.round(job.progress * 100)}%`;
}
