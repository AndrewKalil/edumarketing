import type { PublicGalleryPhoto } from "./gallery.types";

// Sort order first, then the newest photo; a photo with no date goes last.
export const compareGalleryPhotos = (left: PublicGalleryPhoto, right: PublicGalleryPhoto): number => {
  if (left.sortOrder !== right.sortOrder) return left.sortOrder - right.sortOrder;
  if (left.takenOn === right.takenOn) return 0;
  if (left.takenOn === null) return 1;
  if (right.takenOn === null) return -1;
  return left.takenOn < right.takenOn ? 1 : -1;
};
