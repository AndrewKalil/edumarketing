import type { PersonCategory, PersonDivision, PersonGender, PersonRole } from "@edumarketing/domain";

export interface Person {
  id: string;
  schoolId: string;
  category: PersonCategory;
  role: PersonRole;
  // A manual title; when set it replaces the title derived from role and gender.
  displayTitle: string | null;
  honorific: string | null;
  fullName: string;
  // The old fixed division; retired in backend 53. Screens use divisionId.
  division: PersonDivision | null;
  divisionId: string | null;
  gender: PersonGender;
  imageMediaId: string | null;
  // Required for students.
  schoolYearId: string | null;
  consentRecordedAt: string | null;
  consentRecordedBy: string | null;
  consentNote: string | null;
  showOnSite: boolean;
  sortOrder: number;
  archivedAt: string | null;
}
