import type { PublicGalleryCategory, PublicGalleryPhoto } from "~services";

export interface GalleryView {
  // Categories that have at least one visible photo.
  categories: PublicGalleryCategory[];
  // Photos of the chosen category, or all of them.
  photos: PublicGalleryPhoto[];
  activeCategoryId: string | null;
  hasAnyPhotos: boolean;
}

export interface GalleryViewOptions {
  photos: PublicGalleryPhoto[];
  categories: PublicGalleryCategory[];
  requestedCategoryId: string | null;
}

export interface NeighbourIndexOptions {
  index: number;
  step: number;
  count: number;
}
