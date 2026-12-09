import type { GradeEntry } from "../../GradesSection.types";

export interface GradeDialogHeaderProps {
  entry: GradeEntry;
  isReadOnly: boolean;
  onArchive: () => void;
  onDelete: () => void;
}
