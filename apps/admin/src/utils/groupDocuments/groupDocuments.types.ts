import type { DocumentType } from "@edumarketing/domain";

import type { SchoolDocument } from "~services";

export interface GroupableDocument {
  document: SchoolDocument;
  sizeBytes: number | null;
}

export interface DocumentGroup<TEntry extends GroupableDocument> {
  type: DocumentType;
  entries: TEntry[];
}

export interface SortDocumentsOptions {
  isBySize: boolean;
}
