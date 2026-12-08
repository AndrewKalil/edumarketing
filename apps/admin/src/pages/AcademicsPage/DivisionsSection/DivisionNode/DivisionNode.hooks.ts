import { useCallback } from "react";
import type { MouseEvent } from "react";

import { DIVISION_ADD_BUTTONS } from "../DivisionsSection.constants";
import type { DivisionNodeProps } from "./DivisionNode.types";

export const useDivisionNode = (props: DivisionNodeProps) => {
  const { view, onSelect, onInsert } = props;
  const divisionId = view.division.id;

  const onSelectHandler = useCallback(() => onSelect(divisionId), [onSelect, divisionId]);

  // Each plus button names its position in data-position.
  const onAddClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const button = DIVISION_ADD_BUTTONS.find((item) => item.position === event.currentTarget.dataset.position);
      if (button) onInsert(divisionId, button.position);
    },
    [onInsert, divisionId],
  );

  return { onSelectHandler, onAddClickHandler };
};
