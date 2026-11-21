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

export interface GetTypeValuesOptions {
  presetType: DocumentType | undefined;
  grade: string | null;
}
