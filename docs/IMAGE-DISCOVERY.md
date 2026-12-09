# Licensed image discovery

This module searches Wikimedia Commons and provides exact fallback searches and source metadata.

```ts
import {searchWikimediaImages} from './src/utils/imageDiscovery';

const result = await searchWikimediaImages('Athlete Name', 'boxing', 'championship fight');
console.log(result.candidates);
console.log(result.exactSearchPhrase);
console.log(result.generationPrompt);
```

Before any image is used:

1. Open the live source page.
2. Verify the license and commercial-use terms on the exact file.
3. Confirm the creator or photographer credit.
4. Preserve attribution and retain a source record.
5. Mark uncertain rights as `Rights holder approval required`.
6. Clearly label AI images as illustrations rather than authentic archival photographs.
