import type { OverlayTableRow } from "./useOverlayTable.types";

export const bySortOrder = (first: OverlayTableRow, second: OverlayTableRow): number =>
  first.sortOrder - second.sortOrder;
