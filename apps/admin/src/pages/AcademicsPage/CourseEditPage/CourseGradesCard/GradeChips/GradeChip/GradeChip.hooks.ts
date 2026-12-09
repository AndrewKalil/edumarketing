import { useCallback } from "react";

import type { GradeChipProps } from "./GradeChip.types";

export const useGradeChip = (props: GradeChipProps) => {
  const { grade, onToggle } = props;
  const gradeId = grade.id;

  const onToggleHandler = useCallback(() => onToggle(gradeId), [onToggle, gradeId]);

  return { onToggleHandler };
};
