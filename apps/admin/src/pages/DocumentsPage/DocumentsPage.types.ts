import type { DocumentType } from "@edumarketing/domain";

import type { DocumentEntry, DocumentUpload } from "~hooks";

export interface DocumentCardProps {
  entry: DocumentEntry;
  yearLabel: string | null;
  // How many announcements attach this document.
  usedByCount: number;
  // Set while the file is still uploading or its upload failed.
  upload: DocumentUpload | null;
  onOpen: (documentId: string) => void;
  onDuplicated: (documentId: string) => void;
}

export interface DocumentIncompleteIconProps {
  messages: string[];
  onOpen: () => void;
}

export interface DocumentCardMenuProps {
  entry: DocumentEntry;
  onDuplicated: (documentId: string) => void;
}

export interface DocumentCardGroupProps {
  type: DocumentType;
  label: string;
  entries: DocumentEntry[];
  isCollapsed: boolean;
  yearLabels: Record<string, string>;
  usedByCounts: Record<string, number>;
  uploads: Record<string, DocumentUpload>;
  onToggle: (type: DocumentType) => void;
  onOpen: (documentId: string) => void;
  onDuplicated: (documentId: string) => void;
}
