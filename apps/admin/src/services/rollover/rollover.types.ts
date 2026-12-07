export interface RolloverOptions {
  archiveStudents: boolean;
  archiveBookLists: boolean;
  copyTerms: boolean;
  makeCurrent: boolean;
  themeText: string;
  themeReference: string;
}

export interface RolloverPreview {
  students: number;
  bookLists: number;
  terms: number;
}

export interface PreviewRolloverOptions {
  schoolId: string;
  options: RolloverOptions;
}

export interface StartRolloverOptions extends PreviewRolloverOptions {
  label: string;
  // YYYY-MM-DD
  startsOn: string;
  endsOn: string;
}
