import type { DocumentType } from "@edumarketing/domain";

import type { DroppedDocument } from "~hooks";

export interface DocumentUploadPanelProps {
  // The school year new documents start with; "all" or empty means none.
  defaultYearId: string;
  // When set, every dropped file gets this type (for example lunch menus from the Lunch page) instead of a guess.
  presetType?: DocumentType;
  // Called as soon as the files pass the checks and their draft documents exist; the uploads start from here.
  onDropped: (items: DroppedDocument[]) => void;
}

export interface RejectedFile {
  key: string;
  fileName: string;
  message: string;
}

// A drop that will be merged into one PDF, waiting for the person to choose the page order.
export interface PendingDrop {
  pdf: File | null;
  photos: File[];
}

export interface CreateDocumentsOptions {
  files: File[];
  // Merge the photos (and the PDF, if any) into one Uniform guide PDF instead of keeping each file as it is.
  isMerge: boolean;
}

export interface GetTypeValuesOptions {
  presetType: DocumentType | undefined;
}
