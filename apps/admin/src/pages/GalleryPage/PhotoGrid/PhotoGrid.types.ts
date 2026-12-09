import type { PhotoEntry } from "../GalleryPage.types";

export interface PhotoGridProps {
  entries: PhotoEntry[];
  isPinLimitReached: boolean;
  onOpen: (photoId: string) => void;
  onTogglePin: (photoId: string) => void;
  onArchive: (photoId: string) => void;
}
