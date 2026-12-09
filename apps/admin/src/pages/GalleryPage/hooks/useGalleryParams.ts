import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { GALLERY_PARAMS, NEEDS_DESCRIPTION_FLAG } from "../GalleryPage.constants";
import type { SetParamOptions } from "../GalleryPage.types";

// Filters and the open photo are URL state, so a link from Review can open a photo and a filtered view can be shared.
export const useGalleryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const setParam = useCallback(
    (options: SetParamOptions) =>
      setSearchParams(
        (previous) => {
          const { key, value } = options;
          const next = new URLSearchParams(previous);
          if (value === null) next.delete(key);
          else next.set(key, value);
          return next;
        },
        { replace: options.isReplace },
      ),
    [setSearchParams],
  );

  const setCategory = useCallback((value: string | null) => setParam({ key: GALLERY_PARAMS.category, value, isReplace: true }), [setParam]);
  const setYear = useCallback((value: string | null) => setParam({ key: GALLERY_PARAMS.year, value, isReplace: true }), [setParam]);
  const toggleNeedsDescription = useCallback(
    () =>
      setParam({
        key: GALLERY_PARAMS.needsDescription,
        value: searchParams.get(GALLERY_PARAMS.needsDescription) === NEEDS_DESCRIPTION_FLAG ? null : NEEDS_DESCRIPTION_FLAG,
        isReplace: true,
      }),
    [setParam, searchParams],
  );
  const openPhoto = useCallback((photoId: string) => setParam({ key: GALLERY_PARAMS.edit, value: photoId, isReplace: false }), [setParam]);
  const closePhoto = useCallback(() => setParam({ key: GALLERY_PARAMS.edit, value: null, isReplace: true }), [setParam]);

  return {
    categoryId: searchParams.get(GALLERY_PARAMS.category),
    year: searchParams.get(GALLERY_PARAMS.year),
    needsDescription: searchParams.get(GALLERY_PARAMS.needsDescription) === NEEDS_DESCRIPTION_FLAG,
    editId: searchParams.get(GALLERY_PARAMS.edit),
    setCategory,
    setYear,
    toggleNeedsDescription,
    openPhoto,
    closePhoto,
  };
};
