import { DocumentSort } from "~constants";

export const DOCUMENT_TYPE_PARAM = "type";
export const DOCUMENT_YEAR_PARAM = "year";
export const DOCUMENT_SEARCH_PARAM = "q";
export const DOCUMENT_SORT_PARAM = "sort";
export const DOCUMENT_COLLAPSED_PARAM = "collapsed";
export const DOCUMENT_ARCHIVED_PARAM = "archived";

export const ALL_TYPES = "all";
export const ALL_YEARS = "all";
export const COLLAPSED_SEPARATOR = ",";
export const ARCHIVED_ON = "1";

export const DOCUMENT_SORT_OPTIONS = [
  { value: DocumentSort.Name, label: "Name" },
  { value: DocumentSort.Size, label: "Size" },
];

export const DOCUMENTS_PAGE_COPY = {
  title: "Documents",
  create: "Upload documents",
  loading: "Loading documents",
  searchPlaceholder: "Search documents",
  typeLabel: "Document type",
  yearLabel: "School year",
  allTypes: "All types",
  allYears: "All years",
  sortLabel: "Sort documents",
  showArchived: "Show archived",
  emptyNone: "No documents yet. Upload a PDF or photo to get started.",
  emptyFiltered: "No documents match these filters.",
  noSize: "-",
  uploading: "Uploading...",
  untitled: "Untitled document",
};
