import type { GalleryPhoto } from "~services";

import type { NormalizeGalleryPhotoInput } from "./useGalleryPhotos.types";

export const normalizeGalleryPhoto = (row: NormalizeGalleryPhotoInput): GalleryPhoto => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  imageMediaId: row.imageMediaId ?? "",
  categoryId: row.categoryId ?? null,
  schoolYearId: row.schoolYearId ?? null,
  title: row.title ?? null,
  caption: row.caption ?? null,
  takenOn: row.takenOn ?? null,
  homeSortOrder: row.homeSortOrder ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});
