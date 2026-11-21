import type { DocumentType } from "@edumarketing/domain";

import type { DroppedDocument } from "~hooks";

export interface DocumentUploadDialogProps {
  isOpen: boolean;
  defaultYearId: string;
  presetType?: DocumentType;
  onClose: () => void;
  onDropped: (items: DroppedDocument[]) => void;
}
