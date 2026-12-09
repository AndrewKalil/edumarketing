import type { GradeGroup } from "../../CourseEditPage.types";

export interface GradeChipsProps {
  groups: GradeGroup[];
  taughtGradeIds: Set<string>;
  isReadOnly: boolean;
  onToggle: (gradeId: string) => void;
}
