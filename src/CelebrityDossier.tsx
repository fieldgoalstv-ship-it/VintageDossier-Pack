import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import './styles.css';

export type DossierProps = {
  title: string;
  subtitle: string;
  eyebrow: string;
  facts: Array<{heading: string; text: string}>;
  sources: string[];
  imageUrl?: string;
  audioUrl?: string;
};

export const defaultProps: DossierProps = {
  title: 'WORLD CUP WINNERS WHO LOST EVERYTHING',
  subtitle: 'How fame, fortune, and football collided',
  eyebrow: 'WEALTH • BANKRUPTCY • LEGAL BATTLES',
  facts: [
    {heading: 'The rise', text: 'A World Cup winner reached extraordinary wealth—but elite fame can create the illusion that the money will never stop.'},
    {heading: 'The pressure', text: 'Bad investments, expensive entourages, tax disputes, and legal costs are recurring pressure points—not proof of a simple villain or hero.'},
    {heading: 'The fall', text: 'Use court filings and primary reporting to separate documented losses from rumors, exaggerations, and recycled tabloid claims.'}
  ],
  sources: ['Research every claim', 'Use court filings and direct interviews', 'Distinguish allegations from judgments']
};

export const CelebrityDossier: React.FC<DossierProps> = (props) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const sceneCount = props.facts.length;
  const sceneLength = Math.floor(durationInFrames / (sceneCount + 2));
  const introEnd = sceneLength;
  const factIndex = Math.max(0, Math.min(sceneCount - 1, Math.floor((frame - introEnd) / sceneLength)));
  const fact = props.facts[factIndex] ?? props.facts[0];
  const localFrame = frame - introEnd - factIndex * sceneLength;
  const reveal = spring({frame: localFrame, fps, config: {damping: 18, stiffness: 120}});
  const intro = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  const outroStart = durationInFrames - sceneLength;

  if (frame >= outroStart) {
    return (
      <AbsoluteFill className="outro">
        <div className="stamp">SOURCE CHECKED</div>
        <h1>Don’t believe the headline.<br/>Check the record.</h1>
        <div className="sources">
          {props.sources.map((source) => <p key={source}>• {source}</p>)}
        </div>
      </AbsoluteFill>
    );
  }

  if (frame < introEnd) {
    return (
      <AbsoluteFill className="intro" style={{opacity: intro}}>
        {props.imageUrl ? <Img src={props.imageUrl} className="backgroundImage" /> : null}
        <div className="vignette" />
        <div className="content">
          <div className="eyebrow">{props.eyebrow}</div>
          <h1>{props.title}</h1>
          <p>{props.subtitle}</p>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill className="scene">
      {props.imageUrl ? <Img src={props.imageUrl} className="backgroundImage" /> : null}
      <div className="vignette" />
      <div className="fact" style={{opacity: reveal, transform: `translateY(${interpolate(reveal, [0, 1], [60, 0])}px)`}}>
        <div className="counter">{String(factIndex + 1).padStart(2, '0')} / {String(sceneCount).padStart(2, '0')}</div>
        <h2>{fact.heading}</h2>
        <p>{fact.text}</p>
      </div>
      {props.audioUrl ? <Audio src={props.audioUrl} /> : null}
      <div className="badge">2-MINUTE DOSSIER</div>
    </AbsoluteFill>
  );
};
