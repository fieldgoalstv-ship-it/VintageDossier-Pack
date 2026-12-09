# Audio and sound-effects workflow

## Voiceover

Upload MP3, WAV, M4A/AAC, or OGG audio. The studio validates the file size and format, reads its duration, and makes it available to Remotion as `audioUrl`.

## Sound effects

The composition accepts licensed or original sound-effect URLs in this shape:

```ts
{
  url: '/sfx/page-turn.wav',
  name: 'page-turn',
  startSeconds: 12,
  volume: 0.18
}
```

Use quiet, restrained effects:

- `sting`: one clear chapter transition
- `archive-pulse`: subtle archival atmosphere
- `page-turn`: evidence or source reveal
- `tension-rise`: a short turning-point cue
- `resolution`: the final factual payoff

## Timing rules

- Do not start a sound effect by guessing from the UI; calculate it from the measured audio duration.
- Keep effects 15–25% under the narration in mixed-output volume.
- Never cover speech, proper names, court terminology, or source citations.
- Use only self-created or properly licensed effects and preserve their licenses.
- Sound effects may be disabled at the user's choice for accessibility and cleaner narration.
