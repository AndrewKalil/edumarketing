import type { DocumentType } from "@edumarketing/domain";

import type { SchoolDocument } from "~services";

// This year's file of a kind, else one that belongs to no particular year.
export const findCurrentDocument = (documents: SchoolDocument[], type: DocumentType): SchoolDocument | null => {
  const matches = documents.filter((document) => document.type === type);
  return matches.find((document) => document.isCurrentYear) ?? matches.find((document) => !document.schoolYearLabel) ?? null;
};
