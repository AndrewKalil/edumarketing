import type { DocumentUpload, DroppedDocument } from "../useDocumentUploads";

export interface UseDocumentUploadFlowResult {
  isUploadOpen: boolean;
  onUploadOpenHandler: () => void;
  onUploadCloseHandler: () => void;
  // The draft documents exist and their uploads start; the setup modal opens at once for them.
  onDroppedHandler: (items: DroppedDocument[]) => void;
  uploads: Record<string, DocumentUpload>;
  onRetryUploadHandler: (documentId: string) => void;
}
