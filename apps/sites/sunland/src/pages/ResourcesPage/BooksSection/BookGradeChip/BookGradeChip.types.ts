export interface BookGradeChipProps {
  gradeId: string;
  label: string;
  isActive: boolean;
  onSelect: (gradeId: string) => void;
}
