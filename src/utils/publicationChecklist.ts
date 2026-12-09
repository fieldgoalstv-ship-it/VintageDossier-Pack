export type PublicationChecklist = {
  subjectVerified: boolean;
  financialClaimsVerified: boolean;
  legalStatusAttributionClear: boolean;
  imageRightsVerified: boolean;
  imageCreditsIncluded: boolean;
  sourceLinksIncluded: boolean;
  aiIllustrationsLabeled: boolean;
  audioRightsVerified: boolean;
  soundEffectRightsVerified: boolean;
  captionsProofread: boolean;
};

export function createPublicationChecklist(): PublicationChecklist {
  return {
    subjectVerified: false,
    financialClaimsVerified: false,
    legalStatusAttributionClear: false,
    imageRightsVerified: false,
    imageCreditsIncluded: false,
    sourceLinksIncluded: false,
    aiIllustrationsLabeled: false,
    audioRightsVerified: false,
    soundEffectRightsVerified: false,
    captionsProofread: false
  };
}

export function getChecklistStatus(checklist: PublicationChecklist): {
  complete: boolean;
  remaining: string[];
} {
  const labels: Record<keyof PublicationChecklist, string> = {
    subjectVerified: 'Verify the subject and career milestones',
    financialClaimsVerified: 'Verify financial claims against primary records',
    legalStatusAttributionClear: 'Clarify allegation, charge, settlement, and judgment status',
    imageRightsVerified: 'Verify image licenses',
    imageCreditsIncluded: 'Add exact image credits',
    sourceLinksIncluded: 'Include source links in the video or description',
    aiIllustrationsLabeled: 'Label generated or reconstructed imagery',
    audioRightsVerified: 'Verify narration and music rights',
    soundEffectRightsVerified: 'Verify sound-effect licenses',
    captionsProofread: 'Proofread all captions'
  };

  const remaining = (Object.keys(checklist) as Array<keyof PublicationChecklist>)
    .filter((key) => !checklist[key])
    .map((key) => labels[key]);

  return {complete: remaining.length === 0, remaining};
}
