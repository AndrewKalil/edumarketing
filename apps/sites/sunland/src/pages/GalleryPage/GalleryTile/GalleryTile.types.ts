import type { PublicGalleryPhoto } from "~services";

export interface GalleryTileProps {
  photo: PublicGalleryPhoto;
  index: number;
  isPriority: boolean;
  onOpen: (index: number) => void;
}
