import type { AdmissionDate, AdmissionStep, Fee, JsonValue, PaymentMethod, RequiredDocument } from "@edumarketing/domain";

import type {
  NormalizeAdmissionDateInput,
  NormalizeAdmissionStepInput,
  NormalizeFeeInput,
  NormalizePaymentMethodInput,
  NormalizeRequiredDocumentInput,
} from "./AdmissionsPage.types";

export const normalizeAdmissionStep = (row: NormalizeAdmissionStepInput): AdmissionStep => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  title: row.title ?? "",
  bodyMd: row.bodyMd ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeAdmissionDate = (row: NormalizeAdmissionDateInput): AdmissionDate => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  label: row.label ?? "",
  dateText: row.dateText ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeFee = (row: NormalizeFeeInput): Fee => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  level: row.level ?? "",
  amountText: row.amountText ?? "",
  note: row.note ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeRequiredDocument = (row: NormalizeRequiredDocumentInput): RequiredDocument => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  label: row.label ?? "",
  note: row.note ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizePaymentMethod = (row: NormalizePaymentMethodInput): PaymentMethod => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  title: row.title ?? "",
  details: row.details ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

// App-shaped values of a new, empty row of each list.
export const getNewStepValues = (sortOrder: number): Record<string, JsonValue> => ({
  title: "",
  bodyMd: null,
  sortOrder,
});

export const getNewDateValues = (sortOrder: number): Record<string, JsonValue> => ({
  label: "",
  dateText: "",
  sortOrder,
});

export const getNewFeeValues = (sortOrder: number): Record<string, JsonValue> => ({
  level: "",
  amountText: "",
  note: null,
  sortOrder,
});

export const getNewRequiredDocumentValues = (sortOrder: number): Record<string, JsonValue> => ({
  label: "",
  note: null,
  sortOrder,
});

export const getNewPaymentMethodValues = (sortOrder: number): Record<string, JsonValue> => ({
  title: "",
  details: "",
  sortOrder,
});

// App-shaped values that copy a row (a duplicate, or an undone removal).
export const getStepValues = (row: AdmissionStep, sortOrder: number): Record<string, JsonValue> => ({
  title: row.title,
  bodyMd: row.bodyMd,
  sortOrder,
});

export const getDateValues = (row: AdmissionDate, sortOrder: number): Record<string, JsonValue> => ({
  label: row.label,
  dateText: row.dateText,
  sortOrder,
});

export const getFeeValues = (row: Fee, sortOrder: number): Record<string, JsonValue> => ({
  level: row.level,
  amountText: row.amountText,
  note: row.note,
  sortOrder,
});

export const getRequiredDocumentValues = (row: RequiredDocument, sortOrder: number): Record<string, JsonValue> => ({
  label: row.label,
  note: row.note,
  sortOrder,
});

export const getPaymentMethodValues = (row: PaymentMethod, sortOrder: number): Record<string, JsonValue> => ({
  title: row.title,
  details: row.details,
  sortOrder,
});

export const getStepName = (row: AdmissionStep): string => row.title || "new step";
export const getDateName = (row: AdmissionDate): string => row.label || "new date";
export const getFeeName = (row: Fee): string => row.level || "new fee";
export const getRequiredDocumentName = (row: RequiredDocument): string => row.label || "new item";
export const getPaymentMethodName = (row: PaymentMethod): string => row.title || "new payment method";
