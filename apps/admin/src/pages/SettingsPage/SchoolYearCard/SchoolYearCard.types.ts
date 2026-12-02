import type { SchoolYear } from "~services";

export interface SchoolYearCardProps {
  schoolId: string;
  years: SchoolYear[];
  admissionsYearLabel: string | null;
  onCurrentYearChange: (yearId: string) => void;
}
