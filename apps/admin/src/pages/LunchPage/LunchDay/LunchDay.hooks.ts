import { useCallback } from "react";
import { LunchDayStatus, getLunchDayStatus } from "@edumarketing/domain";
import type { LunchItem } from "@edumarketing/domain";

import type { LunchDayProps } from "./LunchDay.types";

export const useLunchDay = (props: LunchDayProps) => {
  const { column, onToggleNoLunch, onReorder, onOpenCreate } = props;
  const { weekday, day, items } = column;

  const status = getLunchDayStatus({ isNoLunch: day?.isNoLunch ?? false }, items.length);
  const isNoLunch = status === LunchDayStatus.NoLunch;

  const onToggleNoLunchHandler = useCallback(
    () => onToggleNoLunch({ weekday, isNoLunch: !isNoLunch }),
    [onToggleNoLunch, weekday, isNoLunch],
  );

  const onReorderHandler = useCallback((reordered: LunchItem[]) => onReorder({ items: reordered }), [onReorder]);

  const onAddHandler = useCallback(() => onOpenCreate(weekday), [onOpenCreate, weekday]);

  return {
    onAddHandler,
    status,
    isNoLunch,
    onToggleNoLunchHandler,
    onReorderHandler,
  };
};
