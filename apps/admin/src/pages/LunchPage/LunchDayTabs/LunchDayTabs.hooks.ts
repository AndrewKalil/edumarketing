import { useCallback, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";

import type { LunchDayTabsProps } from "./LunchDayTabs.types";

const ARROW_STEP_BY_KEY: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

export const useLunchDayTabs = (props: LunchDayTabsProps) => {
  const { columns, selectedWeekday, onSelect } = props;
  const tabRefs = useRef(new Map<number, HTMLButtonElement>());

  const registerTabHandler = useCallback(
    (weekday: number) => (element: HTMLButtonElement | null) => {
      if (element === null) tabRefs.current.delete(weekday);
      else tabRefs.current.set(weekday, element);
    },
    [],
  );

  const onTabClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => onSelect(Number(event.currentTarget.dataset.weekday)),
    [onSelect],
  );

  // Arrow keys move the selection and the focus together (roving tabindex).
  const onKeyDownHandler = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const step = ARROW_STEP_BY_KEY[event.key];
      if (step === undefined) return;
      const currentIndex = columns.findIndex((column) => column.weekday === selectedWeekday);
      const next = columns[currentIndex + step];
      if (next === undefined) return;
      event.preventDefault();
      onSelect(next.weekday);
      tabRefs.current.get(next.weekday)?.focus();
    },
    [columns, selectedWeekday, onSelect],
  );

  return { registerTabHandler, onTabClickHandler, onKeyDownHandler };
};
