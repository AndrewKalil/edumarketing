import type { GalleryCategory, SchoolYear } from "~services";

export interface GalleryFiltersProps {
  categories: GalleryCategory[];
  years: SchoolYear[];
  currentYearId: string | null;
  categoryId: string | null;
  year: string | null;
  needsDescription: boolean;
  needsDescriptionCount: number;
  onCategoryChange: (categoryId: string | null) => void;
  onYearChange: (year: string | null) => void;
  onToggleNeedsDescription: () => void;
}
