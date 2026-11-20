import { useCallback, useMemo, useState } from "react";
import { EventCategory } from "@edumarketing/domain";
import dayjs from "dayjs";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useAutosaveRow, useCurrentSchool, useEventOverlay } from "~hooks";
import { EVENTS_TABLE } from "~services";
import type { EventEntry } from "~hooks";

import {
  ALL_CATEGORIES,
  DEFAULT_CALENDAR_VIEW,
  EVENT_CATEGORY_PARAM,
  MILLISECONDS_PER_HOUR,
} from "./EventsPage.constants";
import type { CalendarSlotInfo, CalendarViewType } from "./CalendarView";
import type { QuickAddSlot, QuickAddValues } from "./EventQuickAdd";

const parseCategory = (value: string | null): EventCategory | null =>
  Object.values(EventCategory).find((category) => category === value) ?? null;

const getNavUnit = (view: CalendarViewType): "year" | "month" | "week" | "day" => {
  if (view === "day") return "day";
  if (view === "week") return "week";
  if (view === "year") return "year";
  return "month";
};

const computeCurrentLabel = (view: CalendarViewType, date: Date): string => {
  const d = dayjs(date);
  if (view === "year") return String(d.year());
  if (view === "day") return d.format("dddd, MMMM D, YYYY");
  if (view === "week") {
    const start = d.startOf("week");
    const end = d.endOf("week");
    if (start.year() !== end.year()) {
      return `${start.format("MMM D, YYYY")} – ${end.format("MMM D, YYYY")}`;
    }
    if (start.month() !== end.month()) {
      return `${start.format("MMM D")} – ${end.format("MMM D, YYYY")}`;
    }
    return `${start.format("MMM D")} – ${end.format("D, YYYY")}`;
  }
  return d.format("MMMM YYYY");
};

export const useEventsPage = () => {
  const { entries, isLoading, timezone } = useEventOverlay();
  const { school } = useCurrentSchool();
  const { createRow } = useAutosaveRow();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [calendarView, setCalendarView] = useState<CalendarViewType>(DEFAULT_CALENDAR_VIEW);
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
  const [quickAddSlot, setQuickAddSlot] = useState<QuickAddSlot | null>(null);

  const categoryFilter = parseCategory(searchParams.get(EVENT_CATEGORY_PARAM));

  const filteredEntries = useMemo<EventEntry[]>(
    () =>
      categoryFilter === null
        ? entries
        : entries.filter((entry) => entry.event.category === categoryFilter),
    [entries, categoryFilter],
  );

  const currentYear = currentDate.getFullYear();

  const currentLabel = useMemo(
    () => computeCurrentLabel(calendarView, currentDate),
    [calendarView, currentDate],
  );

  const onViewChangeHandler = useCallback((view: CalendarViewType) => {
    setCalendarView(view);
  }, []);

  const onNavigateHandler = useCallback((date: Date) => {
    setCurrentDate(date);
  }, []);

  const onPrevHandler = useCallback(() => {
    setCurrentDate((prev) => dayjs(prev).subtract(1, getNavUnit(calendarView)).toDate());
  }, [calendarView]);

  const onNextHandler = useCallback(() => {
    setCurrentDate((prev) => dayjs(prev).add(1, getNavUnit(calendarView)).toDate());
  }, [calendarView]);

  const onTodayHandler = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const onCategorySelectHandler = useCallback(
    (value: string) => {
      const next = new URLSearchParams(searchParams);
      if (value === ALL_CATEGORIES) next.delete(EVENT_CATEGORY_PARAM);
      else next.set(EVENT_CATEGORY_PARAM, value);
      setSearchParams(next);
    },
    [searchParams, setSearchParams],
  );

  // Called by CalendarView after RBC slot selection
  const onSelectSlotHandler = useCallback((slot: CalendarSlotInfo) => {
    setQuickAddSlot(slot);
  }, []);

  // Called by CalendarView when an event chip is clicked → navigate to full edit page
  const onSelectEventHandler = useCallback(
    (entry: EventEntry) => {
      navigate(entry.event.id);
    },
    [navigate],
  );

  // Called by YearView when a month box is clicked → switch to month view at that month
  const onMonthSelectHandler = useCallback((year: number, month: number) => {
    setCurrentDate(new Date(year, month - 1, 1));
    setCalendarView("month");
  }, []);

  // + button in topbar → open quick-add anchored at the next full hour
  const onCreateHandler = useCallback(() => {
    const start = new Date(Math.ceil(Date.now() / MILLISECONDS_PER_HOUR) * MILLISECONDS_PER_HOUR);
    const end = new Date(start.getTime() + MILLISECONDS_PER_HOUR);
    setQuickAddSlot({ start, end, isAllDay: false });
  }, []);

  const onQuickAddCloseHandler = useCallback(() => {
    setQuickAddSlot(null);
  }, []);

  const onQuickAddSaveHandler = useCallback(
    (values: QuickAddValues): string =>
      createRow({
        tableName: EVENTS_TABLE,
        initialValues: {
          title: values.title,
          startsAt: values.startsAt,
          endsAt: values.endsAt,
          isAllDay: values.isAllDay,
          category: values.category,
          place: values.place,
          isHidden: false,
          schoolId: school?.id ?? "",
        },
      }),
    [createRow, school],
  );

  // Called by EventQuickAdd after onSave when "More options" is clicked → navigate to full edit page
  const onMoreOptionsHandler = useCallback(
    (rowId: string) => {
      navigate(rowId);
    },
    [navigate],
  );

  return {
    calendarView,
    currentDate,
    currentYear,
    currentLabel,
    categoryFilter,
    filteredEntries,
    isLoading,
    timezone,
    quickAddSlot,
    onViewChangeHandler,
    onNavigateHandler,
    onPrevHandler,
    onNextHandler,
    onTodayHandler,
    onCategorySelectHandler,
    onSelectSlotHandler,
    onSelectEventHandler,
    onMonthSelectHandler,
    onCreateHandler,
    onQuickAddCloseHandler,
    onQuickAddSaveHandler,
    onMoreOptionsHandler,
  };
};
