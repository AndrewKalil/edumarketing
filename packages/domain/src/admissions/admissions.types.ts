export interface AdmissionStep {
  id: string;
  schoolId: string;
  title: string;
  bodyMd: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface AdmissionDate {
  id: string;
  schoolId: string;
  label: string;
  // Free text on purpose: "1 February", "[to be confirmed]".
  dateText: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Fee {
  id: string;
  schoolId: string;
  level: string;
  // Free text on purpose: "$1,250 per term", "[$ amount]".
  amountText: string;
  note: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

// "How to pay" on the public Resources page.
export interface PaymentMethod {
  id: string;
  schoolId: string;
  title: string;
  // Free text on purpose: "[Bank], account [number]."
  details: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

// "What to bring" on the Admissions page.
export interface RequiredDocument {
  id: string;
  schoolId: string;
  label: string;
  note: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}
