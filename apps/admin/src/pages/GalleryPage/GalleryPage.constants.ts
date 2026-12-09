export const GALLERY_PARAMS = {
  category: "category",
  year: "year",
  needsDescription: "needs",
  edit: "edit",
};

export const NEEDS_DESCRIPTION_FLAG = "1";

// Year filter values that are not a school year id.
export enum GalleryYearFilter {
  Current = "current",
  Evergreen = "evergreen",
}

export enum BulkUploadStatus {
  Waiting = "waiting",
  Uploading = "uploading",
  Done = "done",
  Failed = "failed",
}

export enum BulkUploadFailure {
  TooLarge = "too-large",
  WrongType = "wrong-type",
  StorageFull = "storage-full",
  UploadFailed = "upload-failed",
}

export const BULK_UPLOAD_CONCURRENCY = 3;
export const GALLERY_ICON_SIZE = 18;
export const GALLERY_THUMBNAIL_WIDTH = 1200;
export const GALLERY_ACCEPT_ATTRIBUTE = "image/jpeg,image/png,image/webp";
export const GALLERY_DIALOG_MAX_WIDTH = 720;
export const NO_VALUE_OPTION = "";

export const GALLERY_PAGE_COPY = {
  title: "Gallery",
  loading: "Loading the gallery...",
  description: "Photos for the Life at school mosaic and the public gallery page.",
  addPhotos: "Add photos",
  categories: "Categories",
  photoCount: (count: number) => (count === 1 ? "1 photo" : `${count} photos`),
  homeTitle: "Shown on home",
  homeSubtitle: (count: number, limit: number) => `${count} of ${limit} pinned. Drag to set the order.`,
  homeEmpty: "No photos pinned. The site shows the newest photos.",
  pin: "Show on home",
  unpin: "Remove from home",
  pinLimit: (limit: number) => `${limit} photos are already shown on home. Remove one first.`,
  archive: "Archive photo",
  needsDescription: "Needs a description",
  untitled: "Untitled photo",
  reorderPhoto: (name: string) => `Reorder ${name}`,
  openPhoto: (name: string) => `Edit ${name}`,
  categoryFilter: "Category",
  allCategories: "All categories",
  yearFilter: "Year",
  allYears: "Current year",
  evergreenYears: "Every year only",
  emptyGrid: "No photos match these filters.",
} as const;

export const GALLERY_UPLOAD_COPY = {
  title: "Drop photos here",
  hint: "JPG, PNG or WebP, up to 5 MB each. We resize them for you.",
  button: "Choose photos",
  progressTitle: "Uploading photos",
  retry: "Try again",
  dismiss: "Clear list",
  waiting: "Waiting",
  uploading: "Uploading...",
  done: "Added",
  failure: {
    [BulkUploadFailure.TooLarge]: "Larger than 5 MB.",
    [BulkUploadFailure.WrongType]: "Not a JPG, PNG or WebP photo.",
    [BulkUploadFailure.StorageFull]: "Your school's photo and file storage is full. Remove files you no longer need.",
    [BulkUploadFailure.UploadFailed]: "Could not be uploaded.",
  },
} as const;

export const GALLERY_EMPTY_COPY = {
  title: "No photos yet",
  body: "Add photos and describe each one. Pin up to five to show on the home page.",
} as const;

export const PHOTO_DIALOG_COPY = {
  title: "Photo",
  decorative: "Decorative photo (no description needed)",
  titleLabel: "Title",
  caption: "Caption",
  category: "Category",
  noCategory: "No category",
  year: "School year",
  everyYear: "Every year (evergreen)",
  takenOn: "Taken on",
  setFocusPoint: "Set focus point",
} as const;

export const CATEGORIES_DIALOG_COPY = {
  title: "Categories",
  empty: "No categories yet.",
  add: "Add category",
  archive: "Archive category",
  rename: (name: string) => `Rename ${name}`,
  placeholder: "Category name",
  reorder: (name: string) => `Reorder ${name}`,
} as const;
