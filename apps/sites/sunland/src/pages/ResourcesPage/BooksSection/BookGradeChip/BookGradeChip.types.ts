export interface BookGradeChipProps {
  // Null is the "All grades" chip.
  gradeId: string | null;
  label: string;
  isActive: boolean;
  onSelect: (gradeId: string | null) => void;
}
