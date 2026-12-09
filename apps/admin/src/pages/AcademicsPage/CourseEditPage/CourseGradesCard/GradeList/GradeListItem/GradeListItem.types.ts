import type { TaughtGrade } from "../../../CourseEditPage.types";

export interface GradeListItemProps {
  taughtGrade: TaughtGrade;
  isSelected: boolean;
  onSelect: (rowId: string) => void;
}
