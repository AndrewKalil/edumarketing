import type { DocumentType } from "@edumarketing/domain";

import type { StorageSegment } from "~utils";

export interface StorageMeterProps {
  bytesUsed: number;
  bytesLimit: number;
  segments: StorageSegment[];
  // The document type the list is filtered to, if any.
  activeType: DocumentType | null;
  onSegmentSelect: (type: DocumentType) => void;
}

export interface StorageSegmentBarProps {
  segment: StorageSegment;
  bytesLimit: number;
  // Position in the biggest-first order; later segments are lighter.
  index: number;
  isActive: boolean;
  onSelect: (type: DocumentType) => void;
}
