import { GALLERY_CATEGORIES_TABLE, GALLERY_QUERY_KEYS, getGalleryCategories } from "~services";
import type { GalleryCategory } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { useOverlayTable } from "../useOverlayTable";
import { normalizeGalleryCategory } from "./useGalleryCategories.utils";

// The school's photo categories as I see them (live plus my draft, archived hidden), in school order.
export const useGalleryCategories = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { rows: categories, newRowIds, isLoading } = useOverlayTable<GalleryCategory>({
    tableName: GALLERY_CATEGORIES_TABLE,
    schoolId,
    queryKey: GALLERY_QUERY_KEYS.categories(schoolId),
    queryFn: () => getGalleryCategories(schoolId),
    normalize: normalizeGalleryCategory,
  });

  return { categories, newRowIds, isLoading };
};
