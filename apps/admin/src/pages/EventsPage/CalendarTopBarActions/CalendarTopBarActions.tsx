import { Button, Select } from "antd";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { AddButton, FilterChip } from "~components";

import {
  CALENDAR_VIEW_OPTIONS,
  EVENT_CATEGORY_OPTIONS,
  EVENTS_PAGE_COPY,
} from "../EventsPage.constants";
import type { CalendarViewType } from "../CalendarView";
import type { CalendarTopBarActionsProps } from "./CalendarTopBarActions.types";

const ICON_SIZE = 14;

export const CalendarTopBarActions = (props: CalendarTopBarActionsProps) => {
  const {
    calendarView,
    currentLabel,
    categoryFilter,
    onPrev,
    onNext,
    onToday,
    onViewSelect,
    onCategorySelect,
    onCreate,
  } = props;

  return (
    <div className="flex items-center gap-2">
      <Button size="small" onClick={onToday}>Today</Button>
      <Button size="small" icon={<ChevronLeft size={ICON_SIZE} />} onClick={onPrev} aria-label="Previous" />
      <Button size="small" icon={<ChevronRight size={ICON_SIZE} />} onClick={onNext} aria-label="Next" />
      <span className="min-w-36 text-sm max-md:hidden font-medium text-[color:var(--color-ink)]">
        {currentLabel}
      </span>
      <div className="max-md:hidden">
        <FilterChip
          label={EVENTS_PAGE_COPY.categoryFilterLabel}
          allLabel={EVENTS_PAGE_COPY.allCategories}
          options={EVENT_CATEGORY_OPTIONS}
          value={categoryFilter}
          onChange={onCategorySelect}
        />
      </div>
      <Select<CalendarViewType>
        value={calendarView}
        options={CALENDAR_VIEW_OPTIONS}
        onChange={onViewSelect}
        size="small"
        className="max-md:!hidden"
        style={{ width: 100 }}
      />
      <AddButton label={EVENTS_PAGE_COPY.create} onClick={onCreate} />
    </div>
  );
};
