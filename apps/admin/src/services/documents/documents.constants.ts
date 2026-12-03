import { DocumentType } from "@edumarketing/domain";

export const DOCUMENTS_TABLE = "documents";

export const DOCUMENTS_QUERY_KEYS = {
  all: ["content", "documents"],
  list: (schoolId: string) => ["content", "documents", "list", schoolId],
};

export enum DocumentField {
  Name = "name",
  Description = "description",
  Type = "type",
  Grade = "grade",
  SchoolYearId = "school_year_id",
  FileMediaId = "file_media_id",
}

// Display order of the groups on the Documents screen (design 11.10).
export const DOCUMENT_TYPE_ORDER: DocumentType[] = [
  DocumentType.BookList,
  DocumentType.UniformGuide,
  DocumentType.ApplicationForm,
  DocumentType.MedicalForm,
  DocumentType.PermissionForm,
  DocumentType.AthleticsForm,
  DocumentType.LunchMenu,
  DocumentType.Calendar,
  DocumentType.Handbook,
  DocumentType.AnnouncementAttachment,
  DocumentType.Other,
];

// The website builds these itself now. Existing files stay listed; no new ones can be made.
export const RETIRED_DOCUMENT_TYPES: DocumentType[] = [DocumentType.Calendar];

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  [DocumentType.BookList]: "Book lists",
  [DocumentType.UniformGuide]: "Uniform guide",
  [DocumentType.ApplicationForm]: "Application forms",
  [DocumentType.MedicalForm]: "Medical forms",
  [DocumentType.PermissionForm]: "Permission slips",
  [DocumentType.AthleticsForm]: "Athletics forms",
  [DocumentType.LunchMenu]: "Lunch menus",
  [DocumentType.Calendar]: "Calendars",
  [DocumentType.Handbook]: "Handbooks",
  [DocumentType.AnnouncementAttachment]: "Attachments",
  [DocumentType.Other]: "Other",
};

// Where documents of a type show up besides announcements; null when only linked by hand.
export const DOCUMENT_TYPE_PAGE_AREAS: Record<DocumentType, string | null> = {
  [DocumentType.BookList]: "Academics",
  [DocumentType.UniformGuide]: "Uniforms",
  [DocumentType.ApplicationForm]: "Admissions",
  [DocumentType.MedicalForm]: null,
  [DocumentType.PermissionForm]: null,
  [DocumentType.AthleticsForm]: "Athletics",
  [DocumentType.LunchMenu]: "Lunch menus",
  [DocumentType.Calendar]: null,
  [DocumentType.Handbook]: null,
  [DocumentType.AnnouncementAttachment]: null,
  [DocumentType.Other]: null,
};

// Stored in documents.grade as these exact labels. The order is the sort order of book lists.
export const DOCUMENT_GRADES: string[] = [
  "Pre-K",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];

export const UNTITLED_DOCUMENT = "Untitled document";

// The saved state, plus "draft" for a document that exists only in my draft.
export enum DocumentDisplayStatus {
  Draft = "draft",
  Changed = "changed",
  Archived = "archived",
  Published = "published",
}

export const DOCUMENT_MISSING_FIELD_COPY = {
  file: "Add a PDF",
  name: "Add a name",
  type: "Choose a type",
  grade: "Choose a grade for this book list",
};
