import { useCallback } from "react";

import { DivisionMoveDirection } from "../DivisionsSection.constants";
import type { DivisionDialogProps } from "./DivisionDialog.types";

export const useDivisionDialog = (props: DivisionDialogProps) => {
  const { view, onArchive, onDelete, onMove } = props;
  const divisionId = view?.division.id ?? "";

  const onArchiveHandler = useCallback(() => onArchive(divisionId), [onArchive, divisionId]);
  const onDeleteHandler = useCallback(() => onDelete(divisionId), [onDelete, divisionId]);

  const onMoveEarlierHandler = useCallback(
    () => onMove(divisionId, DivisionMoveDirection.Earlier),
    [onMove, divisionId],
  );
  const onMoveLaterHandler = useCallback(() => onMove(divisionId, DivisionMoveDirection.Later), [onMove, divisionId]);

  return { onArchiveHandler, onDeleteHandler, onMoveEarlierHandler, onMoveLaterHandler };
};
