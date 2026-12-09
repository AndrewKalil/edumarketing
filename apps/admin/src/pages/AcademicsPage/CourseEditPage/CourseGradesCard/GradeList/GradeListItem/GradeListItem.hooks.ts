import { useCallback } from "react";

import type { GradeListItemProps } from "./GradeListItem.types";

export const useGradeListItem = (props: GradeListItemProps) => {
  const { taughtGrade, onSelect } = props;
  const rowId = taughtGrade.row.id;

  const onSelectHandler = useCallback(() => onSelect(rowId), [onSelect, rowId]);

  return { onSelectHandler };
};
