#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const args = Object.fromEntries(process.argv.slice(2).map((arg) => {
  const match = arg.match(/^--([^=]+)=(.*)$/);
  return match ? [match[1], match[2]] : [arg.replace(/^--/, ''), true];
}));

const scriptPath = args.script;
const subject = String(args.subject || '').trim();
const sport = String(args.sport || '').trim();
const outputPath = args.out ? path.resolve(String(args.out)) : null;

if (!scriptPath || !subject || !sport) {
  console.error('Usage: npm run plan:images -- --script=script.txt --subject="Athlete name" --sport="sport" [--out=visual-plan.json]');
  process.exit(1);
}

const fullScript = await fs.readFile(path.resolve(String(scriptPath)), 'utf8');
const paragraphs = fullScript
  .split(/\n\s*\n/)
  .map((part) => part.replace(/\s+/g, ' ').trim())
  .filter(Boolean);

// If the script has no paragraph breaks, make manageable visual beats of up to
// two sentences each. Keep original words for editorial review.
const beats = paragraphs.length > 1 ? paragraphs : (paragraphs[0] || '')
  .split(/(?<=[.!?])\s+/)
  .reduce((groups, sentence) => {
    if (!groups.length || groups[groups.length - 1].length >= 2) groups.push([]);
    groups[groups.length - 1].push(sentence);
    return groups;
  }, [])
  .map((group) => group.join(' '))
  .filter(Boolean);

if (!beats.length) {
  console.error('The script file is empty. Add script text and try again.');
  process.exit(1);
}

const stripHtml = (value = '') => value.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").trim();
const normalizeLicense = (name = '') => {
  const value = name.toLowerCase();
  if (value.includes('public domain') || value.includes('pdm')) return 'Public domain';
  if (value.includes('cc0')) return 'CC0';
  if (value.includes('cc by-nc-sa')) return 'CC BY-NC-SA';
  if (value.includes('cc by-nc')) return 'CC BY-NC';
  if (value.includes('cc by-sa') || value.includes('attribution-sharealike')) return 'CC BY-SA';
  if (value.includes('cc by') || value.includes('attribution')) return 'CC BY';
  return 'Unknown';
};

async function findImages(beat) {
  const firstSentence = beat.split(/(?<=[.!?])\s+/)[0] || beat;
  const moment = firstSentence.split(/\s+/).slice(0, 10).join(' ');
  const query = `${subject} ${sport} ${moment}`.slice(0, 180);
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: query,
    gsrnamespace: '6',
    gsrlimit: '12',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '900',
    format: 'json',
    origin: '*'
  });
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
  if (!response.ok) throw new Error(`Wikimedia Commons returned HTTP ${response.status}`);
  const data = await response.json();
  const pages = Object.values(data?.query?.pages || {});

  return pages.map((page) => {
    const info = page.imageinfo?.[0];
    const meta = info?.extmetadata || {};
    const title = String(page.title || '').replace(/^File:/, '');
    const author = stripHtml(meta.Artist?.value || meta.Credit?.value || 'Author not listed');
    const licenseName = stripHtml(meta.LicenseShortName?.value || 'Unknown');
    return {
      title,
      pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
      thumbnailUrl: info?.thumburl || info?.url || '',
      author,
      license: normalizeLicense(licenseName),
      licenseUrl: meta.LicenseUrl?.value || null,
      attribution: `“${title}” by ${author}, Wikimedia Commons, ${licenseName}${meta.LicenseUrl?.value ? ` (${meta.LicenseUrl.value})` : ''}`
    };
  }).filter((image) => image.thumbnailUrl);
}

const plan = [];
for (const [index, text] of beats.entries()) {
  const firstSentence = text.split(/(?<=[.!?])\s+/)[0] || text;
  const images = await findImages(text).catch((error) => {
    console.warn(`Image search failed for beat ${index + 1}: ${error.message}`);
    return [];
  });
  const candidates = images.slice(0, 8);
  const prompt = `Create a clearly labeled conceptual documentary illustration for a video about ${subject}, ${sport}. Visual beat: ${firstSentence}. Use a non-photorealistic editorial illustration style, period-appropriate visual details only when supported by the script, no fabricated news photograph, no invented event, no team logos, and no readable text. Compose for 16:9 landscape; crop safely for 9:16. This is an illustration, not archival evidence.`;

  plan.push({
    beat: index + 1,
    narration: text,
    searchQuery: `${subject} ${sport} ${firstSentence.split(/\s+/).slice(0, 10).join(' ')}`,
    status: candidates.length ? 'Candidates found — human review required' : 'No candidates found — use fallback prompt or refine search',
    candidates,
    fallbackSearches: [
      `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(`${subject} ${sport}`)}&title=Special:MediaSearch&type=image`,
      `https://www.loc.gov/photos/?fo=json&q=${encodeURIComponent(`${subject} ${sport}`)}`,
      `https://www.pexels.com/search/${encodeURIComponent(`${sport} archival sports` )}/`,
      `https://unsplash.com/s/photos/${encodeURIComponent(`${sport} stadium` )}`
    ],
    generationPrompt: prompt,
    editorialNote: 'Check visual relevance, exact file page, license, attribution, and permitted use before downloading or publishing. Search results are not rights clearance.'
  });
}

const result = {
  subject,
  sport,
  generatedAt: new Date().toISOString(),
  beatCount: plan.length,
  note: 'This is an image research aid, not an automated factuality check or license clearance.',
  beats: plan
};
const json = `${JSON.stringify(result, null, 2)}\n`;
if (outputPath) {
  await fs.mkdir(path.dirname(outputPath), {recursive: true});
  await fs.writeFile(outputPath, json, 'utf8');
  console.log(`Created image plan for ${plan.length} script beats: ${outputPath}`);
} else {
  process.stdout.write(json);
}
