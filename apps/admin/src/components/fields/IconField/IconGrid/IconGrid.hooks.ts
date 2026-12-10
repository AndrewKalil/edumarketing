import { useCallback, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";

import { ICON_FIELD_COLUMNS } from "../IconField.constants";
import { ICON_GRID_STEP_BY_KEY } from "./IconGrid.constants";
import type { IconGridProps } from "./IconGrid.types";

export const useIconGrid = (props: IconGridProps) => {
  const { onPick } = props;
  const gridRef = useRef<HTMLDivElement>(null);

  // Every cell shares this handler; the icon name travels on the button's value.
  const onCellClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => onPick(event.currentTarget.value),
    [onPick],
  );

  const onGridKeyDownHandler = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    const stepFactor = ICON_GRID_STEP_BY_KEY[event.key];
    if (stepFactor === undefined) {
      return;
    }
    const cells = Array.from(gridRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const current = cells.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) {
      return;
    }
    event.preventDefault();
    const step = stepFactor.isRow ? stepFactor.direction * ICON_FIELD_COLUMNS : stepFactor.direction;
    const next = Math.min(Math.max(current + step, 0), cells.length - 1);
    cells[next]?.focus();
  }, []);

  return { gridRef, onCellClickHandler, onGridKeyDownHandler };
};
