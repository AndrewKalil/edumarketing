import type { AdmissionDate, AdmissionStep, Fee, PaymentMethod, RequiredDocument } from "@edumarketing/domain";

// A row created in my draft only carries the fields I set; the rest default as the database would.
export interface NormalizeAdmissionStepInput extends Partial<AdmissionStep> {
  id: string;
}

export interface NormalizeAdmissionDateInput extends Partial<AdmissionDate> {
  id: string;
}

export interface NormalizeFeeInput extends Partial<Fee> {
  id: string;
}

export interface NormalizeRequiredDocumentInput extends Partial<RequiredDocument> {
  id: string;
}

export interface NormalizePaymentMethodInput extends Partial<PaymentMethod> {
  id: string;
}

export interface UseAdmissionTableOptions<TRow extends { id: string; sortOrder: number; archivedAt: string | null }> {
  tableName: string;
  schoolId: string;
  queryKey: string[];
  queryFn: () => Promise<TRow[]>;
  normalize: (row: TRow) => TRow;
}

export interface AdmissionsBadgesProps {
  itemCount: number;
  unconfirmedCount: number;
}
