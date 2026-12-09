import type { PublicGalleryCategory } from "~services";

export interface GalleryFiltersProps {
  categories: PublicGalleryCategory[];
  activeCategoryId: string | null;
  onSelect: (categoryId: string | null) => void;
}
