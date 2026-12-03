import type { AdmissionDate, AdmissionStep } from "~services";

export interface ApplySectionProps {
  steps: AdmissionStep[];
  dates: AdmissionDate[];
}
