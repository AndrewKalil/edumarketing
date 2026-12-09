import type { PhotoEntry } from "../GalleryPage.types";

export interface PinnedPhotoRowProps {
  entry: PhotoEntry;
  onOpen: (photoId: string) => void;
  onUnpin: (photoId: string) => void;
}
