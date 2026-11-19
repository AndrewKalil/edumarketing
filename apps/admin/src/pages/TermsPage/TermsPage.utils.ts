import type { Term } from "~services";

import type { NormalizeTermInput } from "./TermsPage.types";

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
export const normalizeTerm = (row: NormalizeTermInput): Term => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  schoolYearId: row.schoolYearId ?? "",
  name: row.name ?? "",
  startsOn: row.startsOn ?? null,
  endsOn: row.endsOn ?? null,
  midtermNote: row.midtermNote ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
});

// Unique per term, so the labels of one row never point at another row's input.
export const getTermInputId = (termId: string, field: string): string => `term-${termId}-${field}`;

export const bySortOrder = (first: Term, second: Term): number => first.sortOrder - second.sortOrder;
