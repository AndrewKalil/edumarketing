export const REFERENCE_VALUE_COPY = {
  // Shown when the row is not on the live site yet, by the table it lives in.
  newRow: { documents: "A new document", school_years: "A new school year" } as Record<string, string>,
  unknown: "A new item",
} as const;
