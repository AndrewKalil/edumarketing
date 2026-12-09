import { useCallback } from "react";

import { GRADES_COPY } from "../GradesSection.constants";
import type { GradeEntry } from "../GradesSection.types";
import type { GradeGroupProps } from "./GradeGroup.types";

export const useGradeGroup = (props: GradeGroupProps) => {
  const { group, onAdd } = props;
  const divisionId = group.division.id;

  const onAddHandler = useCallback(() => onAdd(divisionId), [onAdd, divisionId]);
  const getHandleLabel = useCallback((entry: GradeEntry) => GRADES_COPY.reorder(entry.grade.title), []);

  return { onAddHandler, getHandleLabel };
};
