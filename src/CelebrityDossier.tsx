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
  soundEffects?: Array<{
    url: string;
    name: 'sting' | 'archive-pulse' | 'page-turn' | 'tension-rise' | 'resolution';
    startSeconds: number;
    volume?: number;
  }>;
};

export const defaultProps: DossierProps = {
  title: 'THE PRICE OF THE PERFECT CAREER',
  subtitle: 'A sports documentary about ambition, pressure, and what the record reveals',
  eyebrow: 'A VINTAGE DOSSIER • SPORTS, MONEY & LEGACY',
  facts: [
    {heading: 'The promise', text: 'The verified moment that made the athlete look unstoppable—and the question it left unanswered.'},
    {heading: 'The pressure', text: 'The documented decisions, people, and institutions around the story, without reducing a complicated life to one easy explanation.'},
    {heading: 'The record', text: 'What primary sources establish, what remains disputed, and what the audience can reasonably conclude.'}
  ],
  sources: ['Primary records and reputable reporting', 'Attribution for disputed claims', 'Image credits and usage rights']
};

export const CelebrityDossier: React.FC<DossierProps> = (props) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const sceneCount = Math.max(1, props.facts.length);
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
        {props.audioUrl ? <Audio src={props.audioUrl} /> : null}
        {props.soundEffects?.filter((effect) => Math.abs(frame / fps - effect.startSeconds) < 4).map((effect) => (
          <Audio key={`${effect.name}-${effect.startSeconds}`} src={effect.url} startFrom={0} volume={effect.volume ?? 0.22} />
        ))}
        <div className="stamp">THE DOSSIER</div>
        <h1>What the record shows<br/>matters more than the myth.</h1>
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
        {props.audioUrl ? <Audio src={props.audioUrl} /> : null}
        {props.soundEffects?.filter((effect) => Math.abs(frame / fps - effect.startSeconds) < 4).map((effect) => (
          <Audio key={`${effect.name}-${effect.startSeconds}`} src={effect.url} startFrom={0} volume={effect.volume ?? 0.22} />
        ))}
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
      {props.audioUrl ? <Audio src={props.audioUrl} /> : null}
      {props.soundEffects?.filter((effect) => Math.abs(frame / fps - effect.startSeconds) < 4).map((effect) => (
        <Audio key={`${effect.name}-${effect.startSeconds}`} src={effect.url} startFrom={0} volume={effect.volume ?? 0.22} />
      ))}
      <div className="vignette" />
      <div className="fact" style={{opacity: reveal, transform: `translateY(${interpolate(reveal, [0, 1], [60, 0])}px)`}}>
        <div className="counter">CHAPTER {String(factIndex + 1).padStart(2, '0')} / {String(sceneCount).padStart(2, '0')}</div>
        <h2>{fact.heading}</h2>
        <p>{fact.text}</p>
      </div>
      <div className="badge">DOCUMENTARY DOSSIER</div>
    </AbsoluteFill>
  );
};
