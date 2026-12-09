export type ResearchCandidate = {
  name: string;
  sport: 'football';
  status: 'confirmed' | 'needs-verification';
  topic: 'wealth' | 'bankruptcy' | 'legal-battle';
  sourceRequirements: string[];
  searchPhrase: string;
};

// This is a deliberately guarded seed list: names and consequences must be
// verified against primary records before publishing.
export const candidateTemplate: ResearchCandidate = {
  name: 'Candidate name',
  sport: 'football',
  status: 'needs-verification',
  topic: 'bankruptcy',
  sourceRequirements: [
    'World Cup participation or winning record',
    'Court filing or official insolvency register',
    'Contemporaneous reporting from a credible outlet',
    'Exact distinction between allegation, charge, settlement, and judgment'
  ],
  searchPhrase: '"candidate name" World Cup winner bankruptcy court filing'
};
