import { useCallback } from "react";

import type { GradeRowProps } from "./GradeRow.types";

export const useGradeRow = (props: GradeRowProps) => {
  const { entry, onEdit, onArchive } = props;
  const gradeId = entry.id;

  const onEditHandler = useCallback(() => onEdit(gradeId), [onEdit, gradeId]);
  const onArchiveHandler = useCallback(() => onArchive(gradeId), [onArchive, gradeId]);

  return { onEditHandler, onArchiveHandler };
};
