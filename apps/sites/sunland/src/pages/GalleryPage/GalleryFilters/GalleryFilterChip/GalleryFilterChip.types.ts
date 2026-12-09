export interface GalleryFilterChipProps {
  // Null is the "All" chip.
  categoryId: string | null;
  label: string;
  isActive: boolean;
  onSelect: (categoryId: string | null) => void;
}
