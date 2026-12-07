import type { SchoolYear } from "~services";

export enum RolloverStep {
  ChooseYear = 0,
  Review = 1,
  Theme = 2,
  Confirm = 3,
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
