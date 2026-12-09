import type { GalleryPhoto, Media } from "~services";

import type { BulkUploadFailure, BulkUploadStatus } from "./GalleryPage.constants";

// A photo with what the tiles need: its picture and whether it still lacks a description.
export interface PhotoEntry extends GalleryPhoto {
  media: Media | null;
  thumbnailUrl: string | null;
  needsDescription: boolean;
  isPinned: boolean;
}

export interface PhotoFilters {
  categoryId: string | null;
  // A school year id, a GalleryYearFilter value, or null (current year plus evergreen).
  year: string | null;
  needsDescription: boolean;
  currentYearId: string | null;
}

export interface BulkUploadItem {
  id: string;
  file: File;
  status: BulkUploadStatus;
  failure: BulkUploadFailure | null;
}

export interface UseGalleryBulkUploadOptions {
  schoolId: string;
  currentYearId: string | null;
  categoryId: string | null;
  firstSortOrder: number;
}

export interface SetParamOptions {
  key: string;
  value: string | null;
  isReplace: boolean;
}
