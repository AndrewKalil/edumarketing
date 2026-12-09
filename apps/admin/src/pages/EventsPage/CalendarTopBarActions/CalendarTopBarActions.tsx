import { Button, Select } from "antd";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { AddButton } from "~components";

import {
  ALL_CATEGORIES,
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
      <Select
        value={categoryFilter ?? ALL_CATEGORIES}
        options={EVENT_CATEGORY_OPTIONS}
        onChange={onCategorySelect}
        size="small"
        className="max-md:!hidden"
        style={{ width: 160 }}
      />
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
