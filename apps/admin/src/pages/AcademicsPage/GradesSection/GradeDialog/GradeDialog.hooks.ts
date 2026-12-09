import { useCallback } from "react";

import type { GradeDialogProps } from "./GradeDialog.types";

export const useGradeDialog = (props: GradeDialogProps) => {
  const { entry, onArchive, onDelete } = props;
  const gradeId = entry?.id ?? "";

  const onArchiveHandler = useCallback(() => onArchive(gradeId), [onArchive, gradeId]);
  const onDeleteHandler = useCallback(() => onDelete(gradeId), [onDelete, gradeId]);

  return { onArchiveHandler, onDeleteHandler };
};
