import type { Grade } from "~services";

export interface GradeChipProps {
  grade: Grade;
  isTaught: boolean;
  isReadOnly: boolean;
  onToggle: (gradeId: string) => void;
}
