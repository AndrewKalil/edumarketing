import type { GalleryCategory } from "~services";

export type NormalizeGalleryCategoryInput = Pick<GalleryCategory, "id"> & Partial<GalleryCategory>;
