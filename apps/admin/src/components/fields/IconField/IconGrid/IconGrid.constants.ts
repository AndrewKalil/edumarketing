import type { IconGridStep } from "./IconGrid.types";

export const ICON_GRID_STEP_BY_KEY: Record<string, IconGridStep | undefined> = {
  ArrowLeft: { isRow: false, direction: -1 },
  ArrowRight: { isRow: false, direction: 1 },
  ArrowUp: { isRow: true, direction: -1 },
  ArrowDown: { isRow: true, direction: 1 },
};
