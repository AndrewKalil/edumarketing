import { useCallback, useMemo, useState } from "react";
import { getResponsiveVariantPath } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import {
  GALLERY_QUERY_KEYS,
  MEDIA_QUERY_KEYS,
  getGalleryCategories,
  getGalleryPhotos,
  getMediaByIds,
  getMediaPublicUrl,
} from "~services";

import { GALLERY_STEP_THUMBNAIL_WIDTH } from "../GalleryStep/GalleryStep.constants";
import { buildGalleryRolloverOption, resolveGalleryChoices } from "../GalleryStep/GalleryStep.utils";
import type { GalleryCarryChoice } from "../GalleryStep/GalleryStep.constants";
import type { GalleryChoices, RolloverGalleryPhoto } from "../GalleryStep/GalleryStep.types";
import type { UseRolloverGalleryOptions } from "../YearRolloverPage.types";

const NO_PHOTOS: RolloverGalleryPhoto[] = [];

// The closing year's photos as they are live (the rollover runs on live rows) and the choice for each.
export const useRolloverGallery = (options: UseRolloverGalleryOptions) => {
  const { schoolId, currentYearId } = options;
  const [overrides, setOverrides] = useState<GalleryChoices>({});

  const { data: allPhotos } = useQuery({
    queryKey: GALLERY_QUERY_KEYS.photos(schoolId),
    queryFn: () => getGalleryPhotos(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const { data: categories } = useQuery({
    queryKey: GALLERY_QUERY_KEYS.categories(schoolId),
    queryFn: () => getGalleryCategories(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  // Evergreen photos already carry; archived ones are gone.
  const yearPhotos = useMemo(
    () =>
      currentYearId === null
        ? []
        : (allPhotos ?? []).filter((photo) => photo.schoolYearId === currentYearId && !photo.archivedAt),
    [allPhotos, currentYearId],
  );
  const mediaIds = useMemo(() => yearPhotos.map((photo) => photo.imageMediaId), [yearPhotos]);
  const { data: media } = useQuery({
    queryKey: [...MEDIA_QUERY_KEYS.all, "rollover-gallery", mediaIds.join(",")],
    queryFn: () => getMediaByIds(mediaIds),
    enabled: mediaIds.length > 0,
    refetchOnWindowFocus: false,
  });

  const photos = useMemo<RolloverGalleryPhoto[]>(() => {
    if (yearPhotos.length === 0) return NO_PHOTOS;
    const mediaById = new Map((media ?? []).map((row) => [row.id, row]));
    const categoryNames = new Map((categories ?? []).map((category) => [category.id, category.name]));
    return yearPhotos.map((photo) => {
      const row = mediaById.get(photo.imageMediaId);
      return {
        id: photo.id,
        name: photo.title,
        categoryName: photo.categoryId === null ? null : (categoryNames.get(photo.categoryId) ?? null),
        thumbnailUrl: row ? getMediaPublicUrl(row.bucket, getResponsiveVariantPath(row.path, GALLERY_STEP_THUMBNAIL_WIDTH)) : null,
        isPinned: photo.homeSortOrder !== null,
      };
    });
  }, [yearPhotos, media, categories]);

  const choices = useMemo(() => resolveGalleryChoices(photos, overrides), [photos, overrides]);
  const option = useMemo(() => buildGalleryRolloverOption(choices), [choices]);

  const onChoiceChange = useCallback(
    (photoId: string, choice: GalleryCarryChoice) => setOverrides((current) => ({ ...current, [photoId]: choice })),
    [],
  );
  const onSetAll = useCallback(
    (choice: GalleryCarryChoice) => setOverrides(Object.fromEntries(photos.map((photo) => [photo.id, choice]))),
    [photos],
  );

  return { photos, choices, option, hasPhotos: photos.length > 0, onChoiceChange, onSetAll };
};
