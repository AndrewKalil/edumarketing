import type { SchoolYear } from "~services";

export enum RolloverStep {
  ChooseYear = 0,
  Review = 1,
  Gallery = 2,
  Theme = 3,
  Confirm = 4,
}

export interface RolloverFormValues {
  label: string;
  startsOn: string;
  endsOn: string;
  archiveStudents: boolean;
  archiveBookLists: boolean;
  copyTerms: boolean;
  makeCurrent: boolean;
  themeText: string;
  themeReference: string;
}

export interface SuggestedYear {
  label: string;
  startsOn: string;
  endsOn: string;
}

export interface SuggestSchoolYearOptions {
  currentYear: SchoolYear | null;
  today: string;
}

export interface UseRolloverGalleryOptions {
  schoolId: string;
  currentYearId: string | null;
}
