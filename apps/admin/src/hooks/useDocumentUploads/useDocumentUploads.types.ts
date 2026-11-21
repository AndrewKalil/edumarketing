import type { DocumentUploadStatus } from "~constants";

export interface DocumentUpload {
  status: DocumentUploadStatus;
  file: File;
  // Set when status is failed.
  errorMessage: string | null;
}

// A file that was just dropped and the draft document created for it.
export interface DroppedDocument {
  documentId: string;
  file: File;
}

export interface UseDocumentUploadsResult {
  // Keyed by document id; a document that finished uploading is removed.
  uploads: Record<string, DocumentUpload>;
  start: (items: DroppedDocument[]) => void;
  retry: (documentId: string) => void;
}
