import type { DocumentUpload } from "~hooks";

export interface DocumentSetupDialogProps {
  // Documents whose file is still uploading, or whose upload failed.
  uploads: Record<string, DocumentUpload>;
  onRetryUpload: (documentId: string) => void;
}
