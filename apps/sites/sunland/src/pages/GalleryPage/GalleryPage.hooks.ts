import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useIsHydrated, usePageData } from "~hooks";
import { GALLERY_QUERY_KEYS, getGalleryData } from "~services";
import { createPageLoader } from "~utils";

import { CATEGORY_PARAM } from "./GalleryPage.constants";
import { getGalleryView, getNeighbourIndex } from "./GalleryPage.utils";

export const loadGalleryPage = createPageLoader(getGalleryData);

export const useGalleryPage = () => {
  const isHydrated = useIsHydrated();
  const [searchParams, setSearchParams] = useSearchParams();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const data = usePageData({ queryKey: GALLERY_QUERY_KEYS.all, queryFn: getGalleryData });

  // The built page is always unfiltered.
  const requestedCategoryId = isHydrated ? searchParams.get(CATEGORY_PARAM) : null;
  const view = useMemo(
    () => getGalleryView({ photos: data?.photos ?? [], categories: data?.categories ?? [], requestedCategoryId }),
    [data, requestedCategoryId],
  );
  const photoCount = view.photos.length;

  const onSelectCategoryHandler = useCallback(
    (categoryId: string | null) => {
      setOpenIndex(null);
      setSearchParams(categoryId ? { [CATEGORY_PARAM]: categoryId } : {}, { replace: true });
    },
    [setSearchParams],
  );

  const onOpenPhotoHandler = useCallback((index: number) => setOpenIndex(index), []);
  const onCloseLightboxHandler = useCallback(() => setOpenIndex(null), []);
  const onStepLightboxHandler = useCallback(
    (step: number) => setOpenIndex((index) => (index === null ? null : getNeighbourIndex({ index, step, count: photoCount }))),
    [photoCount],
  );

  return {
    ...view,
    openIndex,
    onSelectCategoryHandler,
    onOpenPhotoHandler,
    onCloseLightboxHandler,
    onStepLightboxHandler,
  };
};
