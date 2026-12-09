import { GALLERY_QUERY_KEYS, GALLERY_TABLE, getGalleryPhotos } from "~services";
import type { GalleryPhoto } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { useOverlayTable } from "../useOverlayTable";
import { normalizeGalleryPhoto } from "./useGalleryPhotos.utils";

// The school's gallery photos as I see them (live plus my draft, archived hidden).
export const useGalleryPhotos = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { rows: photos, newRowIds, isLoading } = useOverlayTable<GalleryPhoto>({
    tableName: GALLERY_TABLE,
    schoolId,
    queryKey: GALLERY_QUERY_KEYS.photos(schoolId),
    queryFn: () => getGalleryPhotos(schoolId),
    normalize: normalizeGalleryPhoto,
  });

  return { photos, newRowIds, isLoading };
};
