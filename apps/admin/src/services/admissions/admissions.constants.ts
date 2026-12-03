export const ADMISSION_STEPS_TABLE = "admission_steps";
export const ADMISSION_DATES_TABLE = "admission_dates";
export const FEES_TABLE = "fees";
export const REQUIRED_DOCUMENTS_TABLE = "required_documents";
export const PAYMENT_METHODS_TABLE = "payment_methods";

export const ADMISSIONS_QUERY_KEYS = {
  all: ["content", "admissions"],
  steps: (schoolId: string) => ["content", "admissions", "steps", schoolId],
  dates: (schoolId: string) => ["content", "admissions", "dates", schoolId],
  fees: (schoolId: string) => ["content", "admissions", "fees", schoolId],
  requiredDocuments: (schoolId: string) => ["content", "admissions", "requiredDocuments", schoolId],
  paymentMethods: (schoolId: string) => ["content", "admissions", "paymentMethods", schoolId],
};

// snake_case column names, as record_change expects.
export enum AdmissionStepField {
  Title = "title",
  BodyMd = "body_md",
  SortOrder = "sort_order",
}

export enum AdmissionDateField {
  Label = "label",
  DateText = "date_text",
  SortOrder = "sort_order",
}

export enum FeeField {
  Level = "level",
  AmountText = "amount_text",
  Note = "note",
  SortOrder = "sort_order",
}

export enum RequiredDocumentField {
  Label = "label",
  Note = "note",
  SortOrder = "sort_order",
}

export enum PaymentMethodField {
  Title = "title",
  Details = "details",
  SortOrder = "sort_order",
}
