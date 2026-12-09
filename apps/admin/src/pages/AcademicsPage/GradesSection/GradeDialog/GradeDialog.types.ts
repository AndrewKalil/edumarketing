import type { DivisionOption } from "~hooks";
import type { Grade } from "~services";

import type { GradeEntry } from "../GradesSection.types";

export interface GradeDialogProps {
  // The grade to edit; null keeps the modal closed.
  entry: GradeEntry | null;
  grades: Grade[];
  divisionOptions: DivisionOption[];
  isReadOnly: boolean;
  onClose: () => void;
  onArchive: (gradeId: string) => void;
  onDelete: (gradeId: string) => void;
}
