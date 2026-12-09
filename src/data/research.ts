export type SportCategory =
  | 'football'
  | 'basketball'
  | 'american-football'
  | 'baseball'
  | 'boxing'
  | 'tennis'
  | 'golf'
  | 'motorsport'
  | 'olympics'
  | 'other';

export type ResearchCandidate = {
  name: string;
  sport: SportCategory;
  status: 'confirmed' | 'needs-verification';
  topic: 'wealth' | 'bankruptcy' | 'legal-battle' | 'career' | 'controversy' | 'comeback';
  sourceRequirements: string[];
  searchPhrase: string;
};

// A neutral template: each subject and claim must be verified before use.
export const candidateTemplate: ResearchCandidate = {
  name: 'Candidate name',
  sport: 'other',
  status: 'needs-verification',
  topic: 'career',
  sourceRequirements: [
    'Official record verifying the sport and career milestones',
    'Primary court, regulatory, league, team, or financial record for material claims',
    'At least one reputable independent report for context',
    'Clear distinction between allegation, charge, settlement, judgment, and rumor'
  ],
  searchPhrase: '"candidate name" athlete verified records documentary'
};
