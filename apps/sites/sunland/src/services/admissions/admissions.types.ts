import type {
  ADMISSION_DATES_VIEW,
  ADMISSION_STEPS_VIEW,
  FEES_VIEW,
  PAYMENT_METHODS_VIEW,
  REQUIRED_DOCUMENTS_VIEW,
} from "./admissions.constants";

export type AdmissionsViewName =
  | typeof ADMISSION_DATES_VIEW
  | typeof ADMISSION_STEPS_VIEW
  | typeof FEES_VIEW
  | typeof PAYMENT_METHODS_VIEW
  | typeof REQUIRED_DOCUMENTS_VIEW;

export interface AdmissionStep {
  id: string;
  title: string;
  bodyMd: string | null;
}

// Dates and amounts are text as the school wrote them. Never parsed.
export interface AdmissionDate {
  id: string;
  label: string;
  dateText: string;
}

export interface Fee {
  id: string;
  level: string;
  amountText: string;
  note: string | null;
}

export interface RequiredDocument {
  id: string;
  label: string;
  note: string | null;
}

export interface PaymentMethod {
  id: string;
  title: string;
  details: string;
}
