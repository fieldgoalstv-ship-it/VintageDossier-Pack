export type ScriptSource = {
  label: string;
  url: string;
  type: 'primary-record' | 'court-record' | 'governing-body' | 'reputable-reporting';
};

export type DocumentedFact = {
  claim: string;
  status: 'confirmed' | 'disputed' | 'alleged' | 'historical-context';
  sources: ScriptSource[];
  confidence: 'high' | 'medium' | 'low';
  reviewNote: string;
};

export type SourceLedger = {
  subject: string;
  sport: string;
  researchedAt: string;
  facts: DocumentedFact[];
};

export function createSourceLedger(subject: string, sport: string): SourceLedger {
  return {
    subject,
    sport,
    researchedAt: new Date().toISOString(),
    facts: []
  };
}

export function addDocumentedFact(
  ledger: SourceLedger,
  fact: DocumentedFact
): SourceLedger {
  if (fact.sources.length === 0) {
    return ledger;
  }

  return {
    ...ledger,
    facts: [...ledger.facts, fact]
  };
}
