# VintageDossier Sports Remotion Studio

A vintage documentary-style vertical video studio for verified sports stories, with modules for research, scripts, licensed image discovery, narration, sound effects, captions, rendering, and publication checks.

## Start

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

## Core workflow

1. Create a source-ledger entry for the athlete and sport.
2. Verify the career, financial, and legal claims against primary records.
3. Generate a `ScriptBrief` and human-review every sentence.
4. Discover an image through the image module, then verify the live license.
5. Supply `imageUrl`, `audioUrl`, `soundEffects`, facts, and sources as composition props.
6. Add licensed SFX at exact seconds relative to the full narration timeline.
7. Preview in Remotion Studio and proof captions and source credits.
8. Render the MP4 and export captions/source records.
9. Complete the final publication checklist before uploading.

## Important boundaries

- No claim is confirmed by this code until a human verifies it in primary sources.
- No image is cleared merely because its search result was free or reusable.
- AI illustrations must be labeled as illustrations, never as authentic archival photographs.
- Bankruptcy, legal proceedings, and disputed allegations require careful attribution.
- Audience-retention techniques may improve structure, but they do not guarantee YouTube views.
