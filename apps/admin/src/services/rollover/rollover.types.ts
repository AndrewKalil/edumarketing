// Photo ids of the closing year; a photo in neither list is left behind.
export interface RolloverGalleryOption {
  keep: string[];
  evergreen: string[];
}

export interface RolloverOptions {
  archiveStudents: boolean;
  archiveBookLists: boolean;
  copyTerms: boolean;
  makeCurrent: boolean;
  themeText: string;
  themeReference: string;
  gallery: RolloverGalleryOption;
}

export interface RolloverPreview {
  students: number;
  bookLists: number;
  terms: number;
  galleryKeep: number;
  galleryEvergreen: number;
  galleryLeftBehind: number;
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
