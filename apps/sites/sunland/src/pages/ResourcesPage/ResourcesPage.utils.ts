import { DocumentType } from "@edumarketing/domain";

import { getCurrentLunchWeek, getDocuments, getUniformGroups } from "~services";
import { findCurrentDocument, sortByGrade, splitIntoColumns } from "~utils";
import type { SchoolDocument } from "~services";

import { BOOK_LIST_COLUMNS, FORM_DOCUMENT_TYPES } from "./ResourcesPage.constants";
import type { ResourcesData, ResourcesView } from "./ResourcesPage.types";

export const getResourcesPageData = async (): Promise<ResourcesData> => {
  const [documents, uniformGroups, lunchWeek] = await Promise.all([
    getDocuments(),
    getUniformGroups(),
    getCurrentLunchWeek(),
  ]);
  return { documents, uniformGroups, lunchWeek };
};

const getForms = (documents: SchoolDocument[]): SchoolDocument[] =>
  FORM_DOCUMENT_TYPES.flatMap((type) => documents.filter((document) => document.type === type));

export const getResourcesView = (data: ResourcesData | undefined): ResourcesView => {
  const documents = data?.documents ?? [];
  const bookLists = documents.filter((document) => document.type === DocumentType.BookList && document.isCurrentYear);
  return {
    uniformGroups: data?.uniformGroups ?? [],
    bookColumns: splitIntoColumns(sortByGrade(bookLists), BOOK_LIST_COLUMNS),
    forms: getForms(documents),
    uniformGuide: findCurrentDocument(documents, DocumentType.UniformGuide),
    lunchDocument: findCurrentDocument(documents, DocumentType.LunchMenu),
  };
};
