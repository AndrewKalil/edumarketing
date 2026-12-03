import type { AdmissionDate, AdmissionStep, Fee, RequiredDocument, SchoolDocument } from "~services";

export interface AdmissionsData {
  steps: AdmissionStep[];
  dates: AdmissionDate[];
  fees: Fee[];
  requiredDocuments: RequiredDocument[];
  documents: SchoolDocument[];
}

export interface AdmissionsView {
  steps: AdmissionStep[];
  dates: AdmissionDate[];
  fees: Fee[];
  requiredDocuments: RequiredDocument[];
  applicationForm: SchoolDocument | null;
}
