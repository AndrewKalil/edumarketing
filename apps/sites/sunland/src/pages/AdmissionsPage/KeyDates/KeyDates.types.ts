import type { AdmissionDate } from "~services";

export interface KeyDatesProps {
  dates: AdmissionDate[];
  yearLabel: string | null;
}
