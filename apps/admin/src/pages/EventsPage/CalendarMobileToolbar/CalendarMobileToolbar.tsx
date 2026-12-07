import { Select } from "antd";

import { CALENDAR_VIEW_OPTIONS, EVENT_CATEGORY_OPTIONS } from "../EventsPage.constants";
import type { CalendarViewType } from "../CalendarView";
import type { CalendarMobileToolbarProps } from "./CalendarMobileToolbar.types";

// Phones: the topbar only has room for Today, previous, next and add, so the period label and the two
// selects sit above the calendar instead.
export const CalendarMobileToolbar = (props: CalendarMobileToolbarProps) => {
  const { calendarView, currentLabel, categoryFilter, onViewSelect, onCategorySelect } = props;

  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 md:hidden">
      <span className="mr-auto text-sm font-semibold text-[color:var(--color-ink)]">{currentLabel}</span>
      <Select
        value={categoryFilter}
        options={EVENT_CATEGORY_OPTIONS}
        onChange={onCategorySelect}
        size="small"
        className="min-w-32"
      />
      <Select<CalendarViewType>
        value={calendarView}
        options={CALENDAR_VIEW_OPTIONS}
        onChange={onViewSelect}
        size="small"
        className="min-w-24"
      />
    </div>
  );
};
