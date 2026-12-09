import type { PhotoEntry } from "../GalleryPage.types";

export interface HomePinsStripProps {
  entries: PhotoEntry[];
  onReorder: (entries: PhotoEntry[]) => void;
  onOpen: (photoId: string) => void;
  onUnpin: (photoId: string) => void;
}
