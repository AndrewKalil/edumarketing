import { DocumentType } from "@edumarketing/domain";

export const RESOURCES_QUERY_KEY = ["page", "resources"];

export enum ResourcesSectionId {
  Uniforms = "uniforms",
  Books = "books",
  Lunch = "lunch",
  Fees = "fees",
  Forms = "forms",
}

// The order forms are listed in.
export const FORM_DOCUMENT_TYPES: DocumentType[] = [
  DocumentType.ApplicationForm,
  DocumentType.MedicalForm,
  DocumentType.PermissionForm,
  DocumentType.AthleticsForm,
];

// Document types shown as their own section after Fees and Forms. Sunland's choice: another school lists other types.
export const DOCUMENT_SECTION_TYPES: DocumentType[] = [DocumentType.Handbook];
