import type { PublicGalleryCategory, PublicGalleryPhoto } from "~services";

import type { GalleryView, GalleryViewOptions, NeighbourIndexOptions } from "./GalleryPage.types";

export const getCategoriesWithPhotos = (
  categories: PublicGalleryCategory[],
  photos: PublicGalleryPhoto[],
): PublicGalleryCategory[] => categories.filter((category) => photos.some((photo) => photo.categoryId === category.id));

// An unknown or empty category in the address shows every photo.
export const getGalleryView = (options: GalleryViewOptions): GalleryView => {
  const { photos, categories, requestedCategoryId } = options;
  const available = getCategoriesWithPhotos(categories, photos);
  const activeCategoryId = available.some((category) => category.id === requestedCategoryId) ? requestedCategoryId : null;
  return {
    categories: available,
    photos: activeCategoryId ? photos.filter((photo) => photo.categoryId === activeCategoryId) : photos,
    activeCategoryId,
    hasAnyPhotos: photos.length > 0,
  };
};

// Wraps around at both ends.
export const getNeighbourIndex = (options: NeighbourIndexOptions): number => {
  const { index, step, count } = options;
  return count === 0 ? 0 : (index + step + count) % count;
};
