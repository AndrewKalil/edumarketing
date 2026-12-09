import type { PhotoEntry } from "../GalleryPage.types";

export interface PhotoTileProps {
  entry: PhotoEntry;
  isPinLimitReached: boolean;
  onOpen: (photoId: string) => void;
  onTogglePin: (photoId: string) => void;
  onArchive: (photoId: string) => void;
}
