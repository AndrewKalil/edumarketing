import type { GradeEntry, GradeGroupView } from "../GradesSection.types";

export interface GradeGroupProps {
  group: GradeGroupView;
  isReadOnly: boolean;
  onAdd: (divisionId: string) => void;
  onEdit: (gradeId: string) => void;
  onArchive: (gradeId: string) => void;
  onReorder: (entries: GradeEntry[]) => void;
}
