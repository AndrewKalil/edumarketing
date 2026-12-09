import type { GalleryPhoto } from "~services";

// A photo made in my draft only carries the fields I set.
export type NormalizeGalleryPhotoInput = Pick<GalleryPhoto, "id"> & Partial<GalleryPhoto>;
