import type { GalleryCategory, GalleryPhotoSource } from "@edumarketing/domain";

// What the public views return for one school.
export type PublicGalleryPhoto = GalleryPhotoSource;
export type PublicGalleryCategory = Pick<GalleryCategory, "id" | "name" | "sortOrder">;

export interface GalleryData {
  photos: PublicGalleryPhoto[];
  categories: PublicGalleryCategory[];
}
