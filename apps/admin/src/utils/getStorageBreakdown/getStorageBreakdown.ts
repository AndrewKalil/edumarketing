import { DocumentType } from "@edumarketing/domain";

import { DOCUMENT_TYPE_ORDER } from "~services";

import type { GetStorageBreakdownOptions, StorageSegment } from "./getStorageBreakdown.types";

// Bytes per document type, biggest first, plus the remainder (photos) so the segments add up to bytesUsed.
export const getStorageBreakdown = (options: GetStorageBreakdownOptions): StorageSegment[] => {
  const { entries, bytesUsed } = options;
  const documentSegments: StorageSegment[] = DOCUMENT_TYPE_ORDER.map((type) => ({
    type,
    bytes: entries
      .filter((entry) => (entry.document.type ?? DocumentType.Other) === type)
      .reduce((total, entry) => total + (entry.sizeBytes ?? 0), 0),
  })).filter((segment) => segment.bytes > 0);

  const documentBytes = documentSegments.reduce((total, segment) => total + segment.bytes, 0);
  const remainder = Math.max(bytesUsed - documentBytes, 0);
  const segments: StorageSegment[] = remainder > 0 ? [...documentSegments, { type: null, bytes: remainder }] : documentSegments;
  return segments.sort((first, second) => second.bytes - first.bytes);
};
