import type { DocumentDisplayStatus, SchoolDocument } from "~services";

export interface DocumentEntry {
  document: SchoolDocument;
  // Size of the file the screen shows (null while it loads).
  sizeBytes: number | null;
  status: DocumentDisplayStatus;
  hasPendingChanges: boolean;
  isNew: boolean;
  // What is still needed before it can be published (empty when complete).
  missingFields: string[];
  isIncomplete: boolean;
}

export interface UseDocumentOverlayResult {
  entries: DocumentEntry[];
  isLoading: boolean;
}

export interface ToDocumentStatusOptions {
  document: SchoolDocument;
  isNew: boolean;
  hasPendingChanges: boolean;
}
