import type { DocumentType } from "@edumarketing/domain";

import type { GroupableDocument } from "../groupDocuments";

export interface StorageSegment {
  // A document type, or null for everything that is not a document (photos).
  type: DocumentType | null;
  bytes: number;
}

export interface GetStorageBreakdownOptions {
  entries: GroupableDocument[];
  bytesUsed: number;
}
