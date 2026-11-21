import type { DocumentEntry } from "~hooks";

export interface DocumentActionsOptions {
  entry: DocumentEntry;
  // Called with the id of the copy, so the caller can open it.
  onDuplicated: (documentId: string) => void;
  // Called after a delete, so the caller can close what showed the document (optional).
  onDeleted?: () => void;
}

export type DocumentActionButtonsProps = DocumentActionsOptions;
