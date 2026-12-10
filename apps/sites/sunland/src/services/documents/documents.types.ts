import type { DocumentType } from "@edumarketing/domain";

export interface SchoolDocument {
  id: string;
  name: string;
  description: string | null;
  type: DocumentType;
  grade: string | null;
  schoolYearLabel: string | null;
  isCurrentYear: boolean | null;
  sortOrder: number;
  filePath: string;
  sizeBytes: number;
  mimeType: string;
}
