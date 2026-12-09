import type { GalleryCategory, SchoolYear } from "~services";

import type { PhotoEntry } from "../GalleryPage.types";

export interface PhotoDialogProps {
  entry: PhotoEntry | null;
  categories: GalleryCategory[];
  years: SchoolYear[];
  onClose: () => void;
}
