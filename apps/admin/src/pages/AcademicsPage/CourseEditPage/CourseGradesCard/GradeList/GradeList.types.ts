import type { TaughtGrade } from "../../CourseEditPage.types";

export interface GradeListProps {
  taughtGrades: TaughtGrade[];
  selectedRowId: string;
  onSelect: (rowId: string) => void;
}
