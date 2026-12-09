export type ScriptFact = {heading: string; text: string};

export type ScriptBrief = {
  subject: string;
  sport: string;
  centralQuestion: string;
  openingImageOrMoment: string;
  stakes: string;
  facts: ScriptFact[];
  turningPoint: string;
  resolution: string;
  finalThought: string;
};

/**
 * Builds a documentary narration draft from verified research. The structure
 * uses an honest curiosity gap, human stakes, progressive reveals, and payoff;
 * it must not invent scenes, quotes, motives, or causal claims.
 */
export function buildRetentionScript(brief: ScriptBrief): string {
  const facts = brief.facts.filter((fact) => fact.heading.trim() && fact.text.trim());
  const beats = [
    `${brief.openingImageOrMoment}\n\n${brief.centralQuestion}`,
    `This is the story of ${brief.subject}—and the part of the ${brief.sport} story that the highlight reel leaves out. ${brief.stakes}`,
    ...facts.map(({heading, text}) => `${heading}. ${text}`),
    `Then came the turning point: ${brief.turningPoint}`,
    `Here is what the record shows. ${brief.resolution}`,
    `${brief.finalThought}`
  ];

  return beats.filter((beat) => beat.trim()).join('\n\n');
}

/**
 * Lightweight editorial checks for a draft. These are prompts for a human
 * review, not a factuality detector or a guarantee of audience retention.
 */
export function reviewScriptDraft(script: string): string[] {
  const notes: string[] = [];
  const words = script.trim().split(/\s+/).filter(Boolean).length;

  if (words < 180) notes.push('Short draft: consider adding verified context, a turning point, and a meaningful payoff.');
  if (!/[?]/.test(script.slice(0, 500))) notes.push('Opening: consider a specific, truthful question or unresolved contradiction early.');
  if (!/according to|court|record|source|reported|filing|statement/i.test(script)) {
    notes.push('Source check: make attribution visible for consequential factual claims.');
  }
  if (/everyone knows|shocking|you won't believe|the truth is/i.test(script)) {
    notes.push('Voice check: replace generic hype with concrete detail and natural spoken language.');
  }

  return notes;
}
