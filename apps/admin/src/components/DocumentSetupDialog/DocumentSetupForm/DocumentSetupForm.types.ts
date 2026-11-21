import type { DocumentUpload } from "~hooks";
import type { SchoolDocument } from "~services";

export interface DocumentSetupFormProps {
  document: SchoolDocument;
  // Set while this document file is uploading, or when that upload failed.
  upload: DocumentUpload | null;
  onRetryUpload: (documentId: string) => void;
}
