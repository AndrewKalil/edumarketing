import type { SchoolDocument } from "~services";

// A grade with one file is named after the grade; several files keep their own names.
export const getBookListLabel = (document: SchoolDocument, all: SchoolDocument[]): string => {
  const { grade, name } = document;
  if (!grade) return name;
  return all.filter((other) => other.grade === grade).length > 1 ? name : grade;
};
