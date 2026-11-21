import type { DocumentType } from "@edumarketing/domain";

export interface DocumentPickerProps {
  label: string;
  // The owning row: its table, id and the column that holds the document id.
  tableName: string;
  rowId: string;
  field: string;
  // The document id the owning row currently points at, from the overlay.
  effectiveValue: string | null;
  // The type given to a document uploaded from here.
  documentType: DocumentType;
  // Types offered in the list; defaults to the upload type only.
  listedTypes?: DocumentType[];
}

export interface DocumentPickerOption {
  value: string;
  label: string;
}

export interface NewDocumentEditorProps {
  document: {
    id: string;
    name: string;
    fileMediaId: string | null;
  };
}
