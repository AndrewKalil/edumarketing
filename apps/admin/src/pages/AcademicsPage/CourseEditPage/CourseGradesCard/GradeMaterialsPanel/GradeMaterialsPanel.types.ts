import type { TaughtGrade } from "../../CourseEditPage.types";

export interface GradeMaterialsPanelProps {
  taughtGrade: TaughtGrade;
  canCopy: boolean;
  onCopy: () => void;
}
