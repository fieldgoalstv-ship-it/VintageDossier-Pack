# Turn a script into an image research plan

The project includes a small Node script that splits narration into visual beats, searches Wikimedia Commons for each beat, records source/license metadata, and writes a clearly labeled illustration prompt when search results need a fallback. It does not generate or download images.

## Run it

1. Save your voice-over script as a plain-text file, for example `script.txt` in the project root. Separate intended scenes with blank lines for better beat boundaries. Without blank lines, the tool groups up to two sentences per beat.
2. In the Codespaces terminal, run:

```bash
npm run plan:images -- --script=script.txt --subject="Athlete name" --sport="boxing" --out=Out/image-plan.json
```

Use a real subject and sport. The script text is sent as Wikimedia Commons search terms through its public API. The generated `Out/image-plan.json` contains each narration beat, candidate Commons files and their attribution/license metadata, other search URLs, and a fallback illustration prompt.

3. Open `Out/image-plan.json`. Preview each candidate and open its original file page. Confirm the image truly matches the narrated moment and verify the license and commercial-use conditions. `Unknown` licenses need further clearance; noncommercial licenses may not permit monetized videos.
4. If a beat has no useful image, refine its search manually or use its `generationPrompt` in an image-generation tool. Generated visuals must be presented as illustrations—not authentic archival photographs—and must not invent a real event, quote, or documentary evidence.
5. Add only reviewed, licensed assets to the Remotion composition. This planner does not insert images into the timeline automatically.

The tool is a research assistant, not a factuality checker or legal clearance. Human review is required for every visual and license.
