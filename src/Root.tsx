import React from 'react';
import {Composition} from 'remotion';
import {CelebrityDossier, defaultProps} from './CelebrityDossier';

export const Root: React.FC = () => {
  return (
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
    </>
  );
};
