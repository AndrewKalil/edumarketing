import { GALLERY_MOSAIC_TILE_COUNT } from "./gallery.constants";
import type { GalleryYearVisibilitySource, MosaicPhotoInput, PinOrderSource } from "./gallery.types";

const compareNewestFirst = (left: MosaicPhotoInput, right: MosaicPhotoInput): number => {
  if (left.takenOn !== right.takenOn) {
    if (left.takenOn === null) return 1;
    if (right.takenOn === null) return -1;
    return left.takenOn < right.takenOn ? 1 : -1;
  }
  return left.sortOrder - right.sortOrder;
};

// Pinned photos in pin order, then the newest unpinned ones, up to `limit`.
export const pickMosaicPhotos = <TPhoto extends MosaicPhotoInput>(
  photos: TPhoto[],
  limit: number = GALLERY_MOSAIC_TILE_COUNT,
): TPhoto[] => {
  const pinned = photos
    .filter((photo) => photo.homeSortOrder !== null)
    .sort((left, right) => (left.homeSortOrder ?? 0) - (right.homeSortOrder ?? 0));
  const unpinned = photos.filter((photo) => photo.homeSortOrder === null).sort(compareNewestFirst);
  return [...pinned, ...unpinned].slice(0, limit);
};

export const isGalleryPhotoYearVisible = (photo: GalleryYearVisibilitySource, currentYearId: string | null): boolean =>
  photo.schoolYearId === null || photo.schoolYearId === currentYearId;

export const nextPinOrder = (photos: PinOrderSource[]): number =>
  photos.reduce((next, photo) => (photo.homeSortOrder === null ? next : Math.max(next, photo.homeSortOrder + 1)), 0);
