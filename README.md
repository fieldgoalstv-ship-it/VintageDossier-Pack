# AI Remotion Video Studio

A documentary-style Remotion studio for YouTube stories about **sports, athletes, wealth, bankruptcy, and legal battles**. World Cup stories are one possible subject—not the limit.

The visual direction follows the uploaded VintageDossier documentary pack: archival, evidence-led, cinematic dossier storytelling. Use restrained vintage textures, monochrome/archival imagery, strong typographic chapter cards, dated evidence and source citations, measured narration, and a clear story arc. Preserve that documentary identity rather than switching to a generic social-media template.

## Storytelling goals

Scripts are designed to earn attention with a specific opening question or contradiction, human stakes, carefully paced reveals, and a satisfying payoff. They should sound like a thoughtful person telling a true story—not a formula, a listicle, or an overhyped trailer. Retention techniques are editorial guidance, not a promise of YouTube views or watch time.

## Start

```bash
npm install
npm run dev
```

## Render

Provide a licensed image URL, verified story facts, sources, and an audio URL via `CelebrityDossier` props. For a local render:

```bash
npm run render
```

## Research and publishing guardrails

- Cover any sport and level; do not assume the subject must be a World Cup winner.
- Verify athletic records and every financial or legal claim against primary records where available.
- Attribute claims, link sources, and distinguish allegations, charges, settlements, judgments, insolvency proceedings, and rumors.
- Use licensed or public-domain imagery and preserve credits. When no suitable image is found, provide a precise search phrase and a generation prompt as separate fallbacks.
- Avoid unsupported causation, medical speculation, and sensational claims. Do not frame a person as bankrupt unless reliable evidence supports that exact description.
- Strong hooks must be truthful: do not invent dialogue, scenes, stakes, or facts to manufacture suspense.

The project includes a 9:16 Remotion dossier composition and a structured, human-voiced retention-script framework. Research and image discovery feed the composition props.
