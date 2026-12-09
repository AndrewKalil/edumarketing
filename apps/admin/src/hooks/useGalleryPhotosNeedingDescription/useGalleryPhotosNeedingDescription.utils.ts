import { UNTITLED_PHOTO_LABEL } from "./useGalleryPhotosNeedingDescription.constants";
import type { GetPhotosNeedingDescriptionOptions } from "./useGalleryPhotosNeedingDescription.types";

export const getPhotosNeedingDescription = (options: GetPhotosNeedingDescriptionOptions): string[] => {
  const { photos, media } = options;
  const mediaById = new Map(media.map((row) => [row.id, row]));
  return photos
    .filter((photo) => {
      const row = mediaById.get(photo.imageMediaId);
      return row !== undefined && row.altPending && !row.isDecorative && (row.altText ?? "") === "";
    })
    .map((photo) => (photo.title ? photo.title : UNTITLED_PHOTO_LABEL));
};
