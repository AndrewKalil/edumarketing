import { DocumentType } from "@edumarketing/domain";

import { DOCUMENT_GRADES, DOCUMENT_TYPE_ORDER } from "~services";

import type { DocumentGroup, GroupableDocument, SortDocumentsOptions } from "./groupDocuments.types";

const getGradeIndex = (grade: string | null): number => {
  const index = grade === null ? -1 : DOCUMENT_GRADES.indexOf(grade);
  return index === -1 ? DOCUMENT_GRADES.length : index;
};

// Book lists go by grade (then name); everything else by name. Size mode puts the biggest first.
export const sortDocuments = <TEntry extends GroupableDocument>(
  entries: TEntry[],
  options: SortDocumentsOptions,
): TEntry[] =>
  [...entries].sort((first, second) => {
    if (options.isBySize) return (second.sizeBytes ?? 0) - (first.sizeBytes ?? 0);
    if (first.document.type === DocumentType.BookList && second.document.type === DocumentType.BookList) {
      const gradeOrder = getGradeIndex(first.document.grade) - getGradeIndex(second.document.grade);
      if (gradeOrder !== 0) return gradeOrder;
    }
    return first.document.name.localeCompare(second.document.name);
  });

// Groups in the fixed display order; empty groups are left out. A document with no type yet is listed under Other.
export const groupDocumentsByType = <TEntry extends GroupableDocument>(
  entries: TEntry[],
  options: SortDocumentsOptions,
): DocumentGroup<TEntry>[] =>
  DOCUMENT_TYPE_ORDER.map((type) => ({
    type,
    entries: sortDocuments(
      entries.filter((entry) => (entry.document.type ?? DocumentType.Other) === type),
      options,
    ),
  })).filter((group) => group.entries.length > 0);
