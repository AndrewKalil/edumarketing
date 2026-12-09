import type { GalleryPhoto, Media } from "~services";

export interface GetPhotosNeedingDescriptionOptions {
  photos: GalleryPhoto[];
  media: Media[];
}
