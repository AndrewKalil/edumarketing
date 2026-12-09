import type { GalleryCategory } from "~services";

import type { NormalizeGalleryCategoryInput } from "./useGalleryCategories.types";

export const normalizeGalleryCategory = (row: NormalizeGalleryCategoryInput): GalleryCategory => ({
  id: row.id,
  name: row.name ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
});
