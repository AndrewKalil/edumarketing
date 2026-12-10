import { Button } from "antd";

import { useYearSuggestionChip } from "./YearSuggestionChip.hooks";
import type { YearSuggestionChipProps } from "./YearSuggestionChip.types";

export const YearSuggestionChip = (props: YearSuggestionChipProps) => {
  const { label, isSelected } = props;
  const { onClickHandler } = useYearSuggestionChip(props);

  return (
    <Button size="small" type={isSelected ? "primary" : "default"} aria-pressed={isSelected} onClick={onClickHandler}>
      {label}
    </Button>
  );
};
