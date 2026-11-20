import { LUNCH_ITEM_DRAWER_COPY, LUNCH_ITEM_DRAWER_TITLE_SEPARATOR } from "./LunchItemDrawer.constants";
import type { GetLunchItemDrawerTitleOptions } from "./LunchItemDrawer.types";

// "New item · Mon 16 Nov" / "Edit item · Mon 16 Nov".
export const getLunchItemDrawerTitle = (options: GetLunchItemDrawerTitleOptions): string => {
  const { isNew, dayLabel } = options;
  const base = isNew ? LUNCH_ITEM_DRAWER_COPY.newTitle : LUNCH_ITEM_DRAWER_COPY.editTitle;
  return dayLabel === null ? base : `${base}${LUNCH_ITEM_DRAWER_TITLE_SEPARATOR}${dayLabel}`;
};
