import type { GradeEntry } from "../GradesSection.types";

export interface GradeRowProps {
  entry: GradeEntry;
  isReadOnly: boolean;
  // The group's hover-tool class, so Archive shows with the drag handle.
  toolClassName: string;
  onEdit: (gradeId: string) => void;
  onArchive: (gradeId: string) => void;
}
