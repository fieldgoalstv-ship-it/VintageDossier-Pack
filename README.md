# VintageDossier Sports Remotion Studio

A documentary-style sports video project built with Remotion. It includes a script-to-image research helper and an AI-assisted scene-plan command with a selectable OpenAI or Gemini provider.

## Start Remotion Studio

```bash
npm install
npm run studio
```

## Render

```bash
npm run render
npm run render:short
npm run render:landscape
npm run build
```

## Create an AI scene plan (choose OpenAI or Gemini)

Save narration as `script.txt`, configure the selected provider's API key as a Codespaces secret, then run one of these:

```bash
node scripts/ai-production-plan.mjs --provider=openai --script=script.txt --subject="Athlete name" --sport="boxing" --out=Out/production-plan.json
```

```bash
node scripts/ai-production-plan.mjs --provider=gemini --script=script.txt --subject="Athlete name" --sport="boxing" --out=Out/production-plan.json
```

The output contains scene narration, visual descriptions, image search phrases, fallback illustration prompts, overlay text, and source-check notes. Details and secure API key setup: [docs/AI-PRODUCTION-PLAN.md](docs/AI-PRODUCTION-PLAN.md).

## Image search helper

```bash
npm run plan:images -- --script=script.txt --subject="Athlete name" --sport="boxing" --out=Out/image-plan.json
```

This searches Wikimedia Commons and records candidate metadata, fallback search links, and illustration prompts. It does not automatically clear rights or insert images into a video.

## Production checks

1. Verify facts using primary sources; AI output is not fact-checking.
2. Review every proposed image for relevance, exact-file licensing, commercial permissions, and attribution.
3. Label generated visuals as illustrations, never as authentic archival photographs.
4. Review the Remotion preview, captions, audio, credits, and final render before publishing.
