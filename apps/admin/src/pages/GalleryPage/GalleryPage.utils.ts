import { isGalleryPhotoYearVisible } from "@edumarketing/domain";

import { GalleryYearFilter } from "./GalleryPage.constants";
import type { PhotoEntry, PhotoFilters } from "./GalleryPage.types";

const matchesYear = (photo: PhotoEntry, filters: PhotoFilters): boolean => {
  const { year, currentYearId } = filters;
  if (year === GalleryYearFilter.Evergreen) return photo.schoolYearId === null;
  if (year === null || year === GalleryYearFilter.Current) return isGalleryPhotoYearVisible(photo, currentYearId);
  return photo.schoolYearId === year;
};

// Newest upload first: a higher sort order was added later.
export const filterGalleryPhotos = (photos: PhotoEntry[], filters: PhotoFilters): PhotoEntry[] =>
  photos
    .filter((photo) => filters.categoryId === null || photo.categoryId === filters.categoryId)
    .filter((photo) => matchesYear(photo, filters))
    .filter((photo) => !filters.needsDescription || photo.needsDescription)
    .sort((first, second) => second.sortOrder - first.sortOrder);

export const getPhotoName = (photo: { title: string | null }, fallback: string): string => photo.title?.trim() || fallback;

// The "no value" select option ("") is stored as null.
export const toNullWhenEmpty = (value: string | null): string | null => (value === "" ? null : value);
