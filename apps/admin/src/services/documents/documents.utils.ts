import { DocumentType } from "@edumarketing/domain";

import { DOCUMENT_MISSING_FIELD_COPY } from "./documents.constants";
import type { SchoolDocument } from "./documents.types";

// What is still needed before a document can be published. An empty list means it is complete.
export const getMissingDocumentFields = (document: SchoolDocument): string[] => {
  const missing: string[] = [];
  if (!document.fileMediaId) missing.push(DOCUMENT_MISSING_FIELD_COPY.file);
  if (document.name.trim() === "") missing.push(DOCUMENT_MISSING_FIELD_COPY.name);
  if (document.type === null) missing.push(DOCUMENT_MISSING_FIELD_COPY.type);
  if (document.type === DocumentType.BookList && document.grade === null) missing.push(DOCUMENT_MISSING_FIELD_COPY.grade);
  return missing;
};
