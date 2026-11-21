import type { DocumentType } from "@edumarketing/domain";

export interface SchoolDocument {
  id: string;
  schoolId: string;
  name: string;
  description: string | null;
  // Null until the user picks one: a document created by upload has no type yet.
  type: DocumentType | null;
  grade: string | null;
  schoolYearId: string | null;
  fileMediaId: string;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
