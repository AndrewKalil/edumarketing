import { DocumentType } from "@edumarketing/domain";

import type { GetTypeValuesOptions } from "./DocumentUploadPanel.types";

// The type (and grade) a new document starts with: the type the screen asked for, otherwise a book list when the
// file name names a grade, otherwise nothing (the setup modal asks).
export const getTypeValues = (options: GetTypeValuesOptions): Record<string, string> => {
  const { presetType, grade } = options;
  if (presetType !== undefined) return { type: presetType };
  if (grade !== null) return { type: DocumentType.BookList, grade };
  return {};
};
