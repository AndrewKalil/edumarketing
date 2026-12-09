import type { PublicGalleryPhoto } from "~services";

export interface GalleryGridProps {
  photos: PublicGalleryPhoto[];
  onOpen: (index: number) => void;
}
