import { useCallback, useMemo } from "react";
import { GALLERY_HOME_PIN_LIMIT, getResponsiveVariantPath, nextPinOrder } from "@edumarketing/domain";

import {
  useAutosaveList,
  useAutosaveRow,
  useCurrentSchool,
  useGalleryCategories,
  useGalleryPhotos,
} from "~hooks";
import { GALLERY_TABLE, GalleryPhotoField, getMediaPublicUrl } from "~services";

import { GALLERY_THUMBNAIL_WIDTH } from "../GalleryPage.constants";
import { filterGalleryPhotos } from "../GalleryPage.utils";
import { useGalleryBulkUpload } from "./useGalleryBulkUpload";
import { useGalleryMedia } from "./useGalleryMedia";
import { useGalleryParams } from "./useGalleryParams";
import { useGallerySchoolYears } from "./useGallerySchoolYears";
import type { PhotoEntry } from "../GalleryPage.types";

// Photos and categories as I see them (live plus my draft), the filters, and every draft change the page makes.
export const useGalleryPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { photos, newRowIds, isLoading: isLoadingPhotos } = useGalleryPhotos();
  const { categories, newRowIds: newCategoryIds, isLoading: isLoadingCategories } = useGalleryCategories();
  const { years, currentYear } = useGallerySchoolYears();
  const params = useGalleryParams();
  const { archiveRow, deleteRow } = useAutosaveRow();
  const { commitAll } = useAutosaveList();

  const mediaIds = useMemo(() => photos.map((photo) => photo.imageMediaId).filter((id) => id !== ""), [photos]);
  const mediaById = useGalleryMedia(mediaIds);

  // An archived category is gone from the site, so its photos read as uncategorised.
  const categoryIds = useMemo(() => new Set(categories.map((category) => category.id)), [categories]);

  const entries = useMemo<PhotoEntry[]>(
    () =>
      photos.map((photo) => {
        const media = mediaById.get(photo.imageMediaId) ?? null;
        return {
          ...photo,
          categoryId: photo.categoryId !== null && categoryIds.has(photo.categoryId) ? photo.categoryId : null,
          media,
          thumbnailUrl:
            media === null
              ? null
              : getMediaPublicUrl(media.bucket, getResponsiveVariantPath(media.path, GALLERY_THUMBNAIL_WIDTH)),
          needsDescription: media !== null && media.altPending && !media.isDecorative && (media.altText ?? "") === "",
          isPinned: photo.homeSortOrder !== null,
        };
      }),
    [photos, mediaById, categoryIds],
  );

  const pinnedEntries = useMemo(
    () =>
      entries
        .filter((entry) => entry.isPinned)
        .sort((first, second) => (first.homeSortOrder ?? 0) - (second.homeSortOrder ?? 0)),
    [entries],
  );
  const isPinLimitReached = pinnedEntries.length >= GALLERY_HOME_PIN_LIMIT;
  const needsDescriptionCount = useMemo(() => entries.filter((entry) => entry.needsDescription).length, [entries]);
  const currentYearId = currentYear?.id ?? null;

  const visibleEntries = useMemo(
    () =>
      filterGalleryPhotos(entries, {
        categoryId: params.categoryId,
        year: params.year,
        needsDescription: params.needsDescription,
        currentYearId,
      }),
    [entries, params.categoryId, params.year, params.needsDescription, currentYearId],
  );
  const editEntry = useMemo(() => entries.find((entry) => entry.id === params.editId) ?? null, [entries, params.editId]);

  const nextSortOrder = useMemo(() => entries.reduce((next, entry) => Math.max(next, entry.sortOrder + 1), 0), [entries]);
  const bulkUpload = useGalleryBulkUpload({
    schoolId,
    currentYearId,
    categoryId: params.categoryId,
    firstSortOrder: nextSortOrder,
  });

  const onTogglePinHandler = useCallback(
    (photoId: string) => {
      const entry = entries.find((candidate) => candidate.id === photoId);
      if (!entry) return;
      if (entry.isPinned) {
        commitAll([
          {
            tableName: GALLERY_TABLE,
            rowId: photoId,
            field: GalleryPhotoField.HomeSortOrder,
            value: null,
            effectiveValue: entry.homeSortOrder,
          },
        ]);
        return;
      }
      if (isPinLimitReached) return;
      commitAll([
        {
          tableName: GALLERY_TABLE,
          rowId: photoId,
          field: GalleryPhotoField.HomeSortOrder,
          value: nextPinOrder(pinnedEntries),
          effectiveValue: null,
        },
      ]);
    },
    [entries, pinnedEntries, isPinLimitReached, commitAll],
  );

  // One atomic batch: the pin order is unique per school, so the positions are swapped together.
  const onReorderPinsHandler = useCallback(
    (ordered: PhotoEntry[]) =>
      commitAll(
        ordered.map((entry, position) => ({
          tableName: GALLERY_TABLE,
          rowId: entry.id,
          field: GalleryPhotoField.HomeSortOrder,
          value: position,
          effectiveValue: entry.homeSortOrder,
        })),
      ),
    [commitAll],
  );

  // A photo made in this draft is deleted; a live one is archived. A pinned one is unpinned first so its place is free.
  const onArchivePhotoHandler = useCallback(
    (photoId: string) => {
      const entry = entries.find((candidate) => candidate.id === photoId);
      if (entry?.isPinned) {
        commitAll([
          {
            tableName: GALLERY_TABLE,
            rowId: photoId,
            field: GalleryPhotoField.HomeSortOrder,
            value: null,
            effectiveValue: entry.homeSortOrder,
          },
        ]);
      }
      const target = { tableName: GALLERY_TABLE, rowId: photoId };
      if (newRowIds.has(photoId)) deleteRow(target);
      else archiveRow(target);
    },
    [entries, newRowIds, commitAll, archiveRow, deleteRow],
  );

  return {
    isLoading: isLoadingPhotos || isLoadingCategories,
    entries,
    visibleEntries,
    pinnedEntries,
    categories,
    newCategoryIds,
    years,
    currentYearId,
    editEntry,
    isPinLimitReached,
    needsDescriptionCount,
    params,
    bulkUpload,
    onTogglePinHandler,
    onReorderPinsHandler,
    onArchivePhotoHandler,
  };
};
