import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import './styles.css';

export type RenderProgressProps = {
  status: string;
  progress: number;
};

export const RenderProgress: React.FC<RenderProgressProps> = ({status, progress}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <AbsoluteFill className="outro">
      <div className="stamp">RENDER STATUS</div>
      <h1>{status}</h1>
      <div className="progressTrack" aria-label={`Render progress ${Math.round(clamped * 100)} percent`}>
        <div className="progressFill" style={{width: `${clamped * 100}%`}} />
      </div>
      <p>{frame + 1} / {durationInFrames} frames</p>
    </AbsoluteFill>
  );
};
