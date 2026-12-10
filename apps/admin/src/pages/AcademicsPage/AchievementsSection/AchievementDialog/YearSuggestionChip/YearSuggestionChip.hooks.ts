import { useCallback } from "react";

import type { YearSuggestionChipProps } from "./YearSuggestionChip.types";

export const useYearSuggestionChip = (props: YearSuggestionChipProps) => {
  const { label, onPick } = props;

  const onClickHandler = useCallback(() => onPick(label), [onPick, label]);

  return { onClickHandler };
};
