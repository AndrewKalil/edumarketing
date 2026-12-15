import { DocumentType, splitBookList } from "@edumarketing/domain";

import { DOCUMENT_SECTIONS_COPY } from "~constants/copy/resources";
import {
  getCourseGrades,
  getCourses,
  getCurrentLunchWeek,
  getDivisions,
  getDocuments,
  getGrades,
  getPaymentMethods,
  getUniformGroups,
} from "~services";
import { findCurrentDocument, getVisibleGrades } from "~utils";
import type { SchoolDocument } from "~services";

import { DOCUMENT_SECTION_TYPES, FORM_DOCUMENT_TYPES } from "./ResourcesPage.constants";
import type { BookGrade, DocumentSectionData, ResourcesData, ResourcesView } from "./ResourcesPage.types";

export const getResourcesPageData = async (): Promise<ResourcesData> => {
  const [documents, uniformGroups, lunchWeek, paymentMethods, divisions, grades, courses, courseGrades] = await Promise.all([
    getDocuments(),
    getUniformGroups(),
    getCurrentLunchWeek(),
    getPaymentMethods(),
    getDivisions(),
    getGrades(),
    getCourses(),
    getCourseGrades(),
  ]);
  return { documents, uniformGroups, lunchWeek, paymentMethods, divisions, grades, courses, courseGrades };
};

const getForms = (documents: SchoolDocument[]): SchoolDocument[] =>
  FORM_DOCUMENT_TYPES.flatMap((type) => documents.filter((document) => document.type === type));

// One section per listed type that has copy and at least one document; a type with no document is left out.
const getDocumentSections = (documents: SchoolDocument[]): DocumentSectionData[] =>
  DOCUMENT_SECTION_TYPES.flatMap((type) => {
    const copy = DOCUMENT_SECTIONS_COPY[type];
    const matches = documents.filter((document) => document.type === type);
    return copy && matches.length > 0 ? [{ id: type, ...copy, documents: matches }] : [];
  });

// Grades in school order, each with the courses that have book text for it, in course order.
// A grade with no book text is left out.
const getBookGrades = (data: ResourcesData | undefined): BookGrade[] => {
  if (!data) return [];
  const { divisions, grades, courses, courseGrades } = data;
  const orderedCourses = [...courses].sort((first, second) => first.sortOrder - second.sortOrder);
  return getVisibleGrades({ divisions, grades }).flatMap((grade) => {
    const rows = courseGrades.filter(({ gradeId }) => gradeId === grade.id);
    const bookCourses = orderedCourses.flatMap((course) => {
      const row = rows.find(({ courseId }) => courseId === course.id);
      const books = splitBookList(row?.bookList);
      return books.length > 0 ? [{ courseId: course.id, courseName: course.name, books }] : [];
    });
    return bookCourses.length > 0 ? [{ grade, courses: bookCourses }] : [];
  });
};

export const getResourcesView = (data: ResourcesData | undefined): ResourcesView => {
  const documents = data?.documents ?? [];
  return {
    uniformGroups: data?.uniformGroups ?? [],
    paymentMethods: data?.paymentMethods ?? [],
    bookGrades: getBookGrades(data),
    forms: getForms(documents),
    documentSections: getDocumentSections(documents),
    uniformGuide: findCurrentDocument(documents, DocumentType.UniformGuide),
    lunchDocument: findCurrentDocument(documents, DocumentType.LunchMenu),
  };
};
