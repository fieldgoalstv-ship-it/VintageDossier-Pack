# AI script-to-video production plan

This command uses either OpenAI or Gemini to turn a narration script into a scene-by-scene production plan. The provider is selected per run. It does not generate images, create voiceover, or render the video yet; it supplies narration excerpts, visual descriptions, search queries, illustration prompts, on-screen text, and source-check notes.

## Add an API key securely

Use Codespaces **Settings → Secrets and variables → Codespaces** to add `OPENAI_API_KEY` and/or `GEMINI_API_KEY`. Restart the Codespace after adding a secret. Do not commit keys or paste them into chat. For a local shell, export the key in that shell before running the command.

Optional model overrides are `OPENAI_MODEL` and `GEMINI_MODEL`. Defaults are shown in `.env.example`.

## Run with OpenAI or Gemini

Save the narration as `script.txt`, then choose a provider:

```bash
node scripts/ai-production-plan.mjs --provider=openai --script=script.txt --subject="Athlete name" --sport="basketball" --out=Out/production-plan.json
```

```bash
node scripts/ai-production-plan.mjs --provider=gemini --script=script.txt --subject="Athlete name" --sport="basketball" --out=Out/production-plan.json
```

The result is `Out/production-plan.json`. It includes scene beats, visual descriptions, Commons/search phrases, conceptual illustration prompts, overlay text, and source-check reminders. The script text is sent to the selected provider's API. Review the provider's data-use and billing terms before use.

This is the first provider-selectable workflow component, not a complete Hermes Agent clone. It does not search for assets automatically or insert them into Remotion. Search results do not prove rights; check the original asset page, license, attribution, and relevance before using an image. AI output is not factual verification.
