import { EVENT_CATEGORY_LABELS } from "@edumarketing/domain";
import type { View } from "react-big-calendar";

import type { CalendarViewType } from "./CalendarView";

export const EVENT_CATEGORY_PARAM = "category";
export const EVENT_VIEW_PARAM = "view";

export const ALL_CATEGORIES = "all";
export const DEFAULT_CALENDAR_VIEW: CalendarViewType = "month";

export const CALENDAR_VIEW_OPTIONS: { value: CalendarViewType; label: string }[] = [
  { value: "year", label: "Year" },
  { value: "month", label: "Month" },
  { value: "week", label: "Week" },
  { value: "day", label: "Day" },
  { value: "agenda", label: "Agenda" },
];

export const RBC_VIEWS: View[] = ["month", "week", "day", "agenda"];

export const EVENT_CATEGORY_OPTIONS = [
  { value: ALL_CATEGORIES, label: "All categories" },
  ...Object.entries(EVENT_CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
];

export const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

export const EVENTS_PAGE_COPY = {
  title: "Events",
  create: "Add an event",
  loading: "Loading events",
  categoryFilterLabel: "Category",
};
