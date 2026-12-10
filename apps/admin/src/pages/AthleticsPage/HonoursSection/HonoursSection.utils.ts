import { honourNeedsPhoto } from "@edumarketing/domain";
import type { Honour } from "@edumarketing/domain";

import type { GetHonourEntriesOptions, HonourEntry } from "./HonoursSection.types";

export const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

export const toHonourEntry = (honour: Honour): HonourEntry => ({
  ...honour,
  needsPhoto: honourNeedsPhoto(honour),
});

// The rows the list shows: live ones, or only the archived ones, narrowed by the search text, in website order.
export const getHonourEntries = (options: GetHonourEntriesOptions): HonourEntry[] => {
  const { honours, search, isArchivedOnly } = options;
  const query = search.trim().toLowerCase();
  return honours
    .filter((honour) => (honour.archivedAt !== null) === isArchivedOnly)
    .filter(
      (honour) =>
        query === "" ||
        honour.title.toLowerCase().includes(query) ||
        (honour.description ?? "").toLowerCase().includes(query),
    )
    .sort(bySortOrder)
    .map(toHonourEntry);
};

export const getNextSortOrder = (honours: Pick<Honour, "sortOrder">[]): number =>
  honours.reduce((highest, honour) => Math.max(highest, honour.sortOrder + 1), 0);

export const getExcerpt = (text: string | null, maxLength: number): string => {
  const trimmed = (text ?? "").trim();
  return trimmed.length > maxLength ? `${trimmed.slice(0, maxLength).trimEnd()}…` : trimmed;
};
