import type { GalleryCategory } from "~services";

export interface CategoryRowProps {
  category: GalleryCategory;
  onArchive: (categoryId: string) => void;
}
