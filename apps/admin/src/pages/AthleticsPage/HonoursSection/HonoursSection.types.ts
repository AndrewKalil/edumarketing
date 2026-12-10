import type { Honour } from "~services";

// One row of the list. The id is the honour's, so the sortable list can key on it.
export interface HonourEntry extends Honour {
  // No photo, so the website shows the honour without one.
  needsPhoto: boolean;
}

export interface GetHonourEntriesOptions {
  honours: Honour[];
  search: string;
  isArchivedOnly: boolean;
}
