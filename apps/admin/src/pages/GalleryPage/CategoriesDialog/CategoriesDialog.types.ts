import type { GalleryCategory } from "~services";

export interface CategoriesDialogProps {
  isOpen: boolean;
  categories: GalleryCategory[];
  newCategoryIds: Set<string>;
  onClose: () => void;
}
