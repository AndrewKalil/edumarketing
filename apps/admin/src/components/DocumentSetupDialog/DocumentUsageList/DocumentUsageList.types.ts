import type { DocumentType } from "@edumarketing/domain";

export interface DocumentUsageListProps {
  documentId: string;
  type: DocumentType | null;
}
