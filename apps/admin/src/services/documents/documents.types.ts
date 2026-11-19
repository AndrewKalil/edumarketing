import type { DocumentType } from "@edumarketing/domain";

export interface SchoolDocument {
  id: string;
  schoolId: string;
  name: string;
  description: string | null;
  type: DocumentType;
  grade: string | null;
  schoolYearId: string | null;
  fileMediaId: string;
  archivedAt: string | null;
}
