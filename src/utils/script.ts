export type ScriptFact = {heading: string; text: string};

export function buildRetentionScript(topic: string, facts: ScriptFact[]): string {
  return [
    `Nobody expects this story to end in ${topic}.`,
    `But behind the trophy, there was a chain of decisions—and consequences—that made every mistake more expensive.`,
    ...facts.map((fact) => `${fact.heading}. ${fact.text}`),
    'Before the final verdict, ask yourself: what would happen if fame arrived faster than financial control?'
  ].join('\n\n');
}
