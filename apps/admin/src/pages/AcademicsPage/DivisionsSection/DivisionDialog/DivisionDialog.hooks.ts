import { useCallback } from "react";

import type { DivisionDialogProps } from "./DivisionDialog.types";

export const useDivisionDialog = (props: DivisionDialogProps) => {
  const { view, onArchive, onDelete } = props;
  const divisionId = view?.division.id ?? "";

  const onArchiveHandler = useCallback(() => onArchive(divisionId), [onArchive, divisionId]);
  const onDeleteHandler = useCallback(() => onDelete(divisionId), [onDelete, divisionId]);

  return { onArchiveHandler, onDeleteHandler };
};
