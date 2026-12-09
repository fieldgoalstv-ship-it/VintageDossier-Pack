import React from 'react';
import {Composition} from 'remotion';
import {CelebrityDossier, defaultProps} from './CelebrityDossier';
import {RenderProgress} from './RenderProgress';

export const Root: React.FC = () => (
  <>
    <Composition
      id="CelebrityDossier"
      component={CelebrityDossier}
      durationInFrames={3600}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultProps}
    />
    <Composition
      id="CelebrityDossierLandscape"
      component={CelebrityDossier}
      durationInFrames={3600}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={defaultProps}
    />
    <Composition
      id="RenderProgress"
      component={RenderProgress}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{status: 'Rendering documentary dossier', progress: 0.5}}
    />
  </>
);
