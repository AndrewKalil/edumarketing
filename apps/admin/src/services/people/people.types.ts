import type { PersonCategory, PersonGender, PersonRole } from "@edumarketing/domain";

export interface Person {
  id: string;
  schoolId: string;
  category: PersonCategory;
  role: PersonRole;
  // A manual title; when set it replaces the title derived from role and gender.
  displayTitle: string | null;
  honorific: string | null;
  fullName: string;
  // The card is for more than one person; fullName then holds every name, titles included.
  isPlural: boolean;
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
  // A short bio and the subjects taught; shown on the Teachers page.
  bioMd: string | null;
  archivedAt: string | null;
}
