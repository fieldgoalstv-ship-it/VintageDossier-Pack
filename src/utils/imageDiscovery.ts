export type ImageLicense =
  | 'Public domain'
  | 'CC0'
  | 'CC BY'
  | 'CC BY-SA'
  | 'CC BY-NC'
  | 'CC BY-NC-SA'
  | 'Rights holder approval required'
  | 'Unknown';

export type LicensedImage = {
  title: string;
  provider: 'Wikimedia Commons' | 'Pexels' | 'Unsplash' | 'Library of Congress';
  pageUrl: string;
  imageUrl: string;
  thumbnailUrl: string;
  author: string;
  license: ImageLicense;
  licenseUrl?: string;
  sourceDate?: string;
  attributionText: string;
  searchTerms: string;
  relevanceScore: number;
};

export type ImageDiscoveryBrief = {
  subject: string;
  sport: string;
  searchTerms: string[];
  exactSearchPhrase: string;
  candidates: LicensedImage[];
  fallbackSearches: Array<{provider: string; url: string}>;
  generationPrompt: string;
};

export function buildSearchTerms(subject: string, sport: string, moment?: string): string[] {
  const name = subject.trim().replace(/\s+/g, ' ');
  const discipline = sport.trim().replace(/\s+/g, ' ');
  const event = moment?.trim();

  return [...new Set([
    `${name} ${discipline} portrait`,
    `${name} ${discipline} match`,
    event ? `${name} ${event} ${discipline}` : '',
    `${discipline} athlete archival portrait`
  ].filter(Boolean))];
}

export function encodeSearch(value: string): string {
  return encodeURIComponent(value);
}

export function buildImageDiscoveryBrief(subject: string, sport: string, moment?: string): ImageDiscoveryBrief {
  const searchTerms = buildSearchTerms(subject, sport, moment);
  const exactSearchPhrase = `${subject} ${moment || sport} documentary photo`;

  return {
    subject,
    sport,
    searchTerms,
    exactSearchPhrase,
    candidates: [],
    fallbackSearches: [
      {provider: 'Wikimedia Commons', url: `https://commons.wikimedia.org/w/index.php?search=${encodeSearch(exactSearchPhrase)}&title=Special:MediaSearch&type=image`},
      {provider: 'Unsplash', url: `https://unsplash.com/s/photos/${encodeSearch(searchTerms[0])}`},
      {provider: 'Pexels', url: `https://www.pexels.com/search/${encodeSearch(searchTerms[0])}/`},
      {provider: 'Library of Congress', url: `https://www.loc.gov/photos/?q=${encodeSearch(exactSearchPhrase)}&fo=json`}
    ],
    generationPrompt: `Respectful editorial documentary still of ${subject}, ${sport}${moment ? `, ${moment}` : ''}, cinematic archival film texture, 9:16 vertical composition, period-accurate clothing and setting, no fake logos, no invented events, no fictional text, clearly illustrative rather than presented as a real recorded photograph`
  };
}

export async function searchWikimediaImages(subject: string, sport: string, moment?: string): Promise<ImageDiscoveryBrief> {
  const brief = buildImageDiscoveryBrief(subject, sport, moment);
  const query = brief.searchTerms[0];
  const endpoint = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeSearch(query)}&gsrnamespace=6&gsrlimit=20&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1080&format=json&origin=*`;

  try {
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error(`Wikimedia returned ${response.status}`);

    const data = await response.json();
    const pages = data?.query?.pages ? Object.values(data.query.pages) as Array<any> : [];

    brief.candidates = pages
      .map((page: any) => {
        const info = page.imageinfo?.[0];
        const metadata = info?.extmetadata || {};
        const title = String(page.title || '').replace(/^File:/, '');
        const author = stripHtml(metadata.Artist?.value || metadata.Credit?.value || 'Author not listed');
        const licenseName = stripHtml(metadata.LicenseShortName?.value || 'Unknown');
        const license = normalizeLicense(licenseName);

        return {
          title,
          provider: 'Wikimedia Commons' as const,
          pageUrl: `https://commons.wikimedia.org/wiki/${encodeSearch(title.replace(/ /g, '_'))}`,
          imageUrl: info?.url || '',
          thumbnailUrl: info?.thumburl || info?.url || '',
          author,
          license,
          licenseUrl: metadata.LicenseUrl?.value || undefined,
          sourceDate: metadata.DateTimeOriginal?.value || metadata.DateTime?.value || undefined,
          attributionText: `“${title}” by ${author}, Wikimedia Commons, ${licenseName}${metadata.LicenseUrl?.value ? ` (${metadata.LicenseUrl.value})` : ''}.`,
          searchTerms: query,
          relevanceScore: estimateRelevance(title, subject, sport, moment)
        };
      })
      .filter((item: LicensedImage) => item.imageUrl && item.license !== 'Unknown')
      .sort((a: LicensedImage, b: LicensedImage) => b.relevanceScore - a.relevanceScore);
  } catch {
    // Exact fallback URLs remain available even when Wikimedia API access fails.
  }

  return brief;
}

export function normalizeLicense(name: string): ImageLicense {
  const value = name.toLowerCase();
  if (value.includes('public domain') || value.includes('pdm')) return 'Public domain';
  if (value.includes('cc0')) return 'CC0';
  if (value.includes('cc by-sa') || value.includes('attribution-sharealike')) return 'CC BY-SA';
  if (value.includes('cc by-nc-sa')) return 'CC BY-NC-SA';
  if (value.includes('cc by-nc')) return 'CC BY-NC';
  if (value.includes('cc by') || value.includes('attribution')) return 'CC BY';
  return 'Unknown';
}

export function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").trim();
}

export function estimateRelevance(title: string, subject: string, sport: string, moment?: string): number {
  const haystack = `${title} ${sport} ${moment || ''}`.toLowerCase();
  return [subject, sport, moment]
    .filter(Boolean)
    .reduce((score, term) => score + (haystack.includes(String(term).toLowerCase()) ? 20 : 0), 0);
}
