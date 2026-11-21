import { DocumentDisplayStatus } from "~services";
import type { SchoolDocument } from "~services";

import type { ToDocumentStatusOptions } from "./useDocumentOverlay.types";

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
export const normalizeDocument = (row: Partial<SchoolDocument> & Pick<SchoolDocument, "id">): SchoolDocument => {
  const now = new Date().toISOString();
  return {
    id: row.id,
    schoolId: row.schoolId ?? "",
    name: row.name ?? "",
    description: row.description ?? null,
    type: row.type ?? null,
    grade: row.grade ?? null,
    schoolYearId: row.schoolYearId ?? null,
    fileMediaId: row.fileMediaId ?? "",
    archivedAt: row.archivedAt ?? null,
    createdAt: row.createdAt ?? now,
    updatedAt: row.updatedAt ?? now,
  };
};

export const toDocumentStatus = (options: ToDocumentStatusOptions): DocumentDisplayStatus => {
  const { document, isNew, hasPendingChanges } = options;
  if (isNew) return DocumentDisplayStatus.Draft;
  if (document.archivedAt !== null) return DocumentDisplayStatus.Archived;
  if (hasPendingChanges) return DocumentDisplayStatus.Changed;
  return DocumentDisplayStatus.Published;
};
