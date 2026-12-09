#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const options = Object.fromEntries(process.argv.slice(2).map((arg) => {
  const match = arg.match(/^--([^=]+)=(.*)$/);
  return match ? [match[1], match[2]] : [arg.replace(/^--/, ''), true];
}));
const provider = String(options.provider || 'openai').toLowerCase();
const scriptPath = options.script;
const subject = String(options.subject || '').trim();
const sport = String(options.sport || '').trim();
const output = path.resolve(String(options.out || 'Out/production-plan.json'));

if (!['openai', 'gemini'].includes(provider)) {
  console.error('Provider must be openai or gemini. Example: --provider=gemini');
  process.exit(1);
}
if (!scriptPath || !subject || !sport) {
  console.error('Usage: node scripts/ai-production-plan.mjs --provider=openai|gemini --script=script.txt --subject="Athlete name" --sport="sport" [--out=Out/production-plan.json]');
  process.exit(1);
}

const apiKey = process.env[provider === 'openai' ? 'OPENAI_API_KEY' : 'GEMINI_API_KEY'];
if (!apiKey) {
  console.error(`Missing ${provider === 'openai' ? 'OPENAI_API_KEY' : 'GEMINI_API_KEY'}. Add it as a Codespaces secret or environment variable; do not put keys in source files.`);
  process.exit(1);
}

const script = (await fs.readFile(path.resolve(String(scriptPath)), 'utf8')).trim();
if (!script) {
  console.error('The script file is empty.');
  process.exit(1);
}

const systemPrompt = `You are a documentary video pre-production assistant. Convert the provided narration into a clear visual plan. Preserve the script's meaning and wording; do not add factual claims, quotes, dates, locations, or events that are not in the script. Do not treat allegations as proven. Do not imply that a conceptual illustration is archival evidence. Return only valid JSON with this shape: {"title":"short title","scenes":[{"narration":"exact excerpt from input","visualDescription":"what should be shown","searchQuery":"short image search query","imagePrompt":"prompt for a clearly illustrative, non-photorealistic image; no fake news/archival photo, logos, or readable text","onScreenText":"brief readable overlay","sourceNotes":"claims or visual details that need a source check"}]}. Split into distinct scenes appropriate for a short documentary. Make visualDescription useful even when no exact licensed image exists. Use concise, production-ready text.`;
const userPrompt = `Subject: ${subject}\nSport: ${sport}\n\nNarration script:\n${script}`;

async function callOpenAI() {
  const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      model,
      response_format: {type: 'json_object'},
      messages: [{role: 'system', content: systemPrompt}, {role: 'user', content: userPrompt}],
      temperature: 0.4
    })
  });
  if (!response.ok) throw new Error(`OpenAI request failed (${response.status}): ${(await response.text()).slice(0, 500)}`);
  const data = await response.json();
  return {model, text: data.choices?.[0]?.message?.content || ''};
}

async function callGemini() {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {'x-goog-api-key': apiKey, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      contents: [{role: 'user', parts: [{text: `${systemPrompt}\n\n${userPrompt}`}]}],
      generationConfig: {responseMimeType: 'application/json', temperature: 0.4}
    })
  });
  if (!response.ok) throw new Error(`Gemini request failed (${response.status}): ${(await response.text()).slice(0, 500)}`);
  const data = await response.json();
  return {model, text: data.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('') || ''};
}

try {
  const {model, text} = provider === 'openai' ? await callOpenAI() : await callGemini();
  const jsonText = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  const plan = JSON.parse(jsonText);
  if (!plan || typeof plan.title !== 'string' || !Array.isArray(plan.scenes) || plan.scenes.length === 0) {
    throw new Error('The model response did not contain the expected title and scenes. Try again or shorten the script.');
  }
  plan.scenes = plan.scenes.map((scene, index) => ({scene: index + 1, ...scene}));
  const result = {
    subject,
    sport,
    provider,
    model,
    createdAt: new Date().toISOString(),
    humanReviewRequired: true,
    disclaimer: 'AI-generated production plan only. Verify every factual claim and visual; confirm licenses for selected assets. Generated images must be labeled as illustrations.',
    ...plan
  };
  await fs.mkdir(path.dirname(output), {recursive: true});
  await fs.writeFile(output, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
  console.log(`Created ${result.scenes.length}-scene ${provider} plan with ${model}: ${output}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Could not create the production plan.');
  process.exit(1);
}
