import { EVENT_CATEGORY_LABELS } from "@edumarketing/domain";

export enum EventTab {
  Upcoming = "upcoming",
  Past = "past",
  All = "all",
}

export const EVENT_TAB_PARAM = "tab";
export const EVENT_CATEGORY_PARAM = "category";
export const DEFAULT_EVENT_TAB = EventTab.Upcoming;
// The value of the category filter that shows every category.
export const ALL_CATEGORIES = "all";

export const EVENT_TAB_OPTIONS = [
  { value: EventTab.Upcoming, label: "Upcoming" },
  { value: EventTab.Past, label: "Past this year" },
  { value: EventTab.All, label: "All" },
];

export const EVENT_CATEGORY_OPTIONS = [
  { value: ALL_CATEGORIES, label: "All categories" },
  ...Object.entries(EVENT_CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
];

export const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

export const EVENTS_PAGE_COPY = {
  title: "Events",
  create: "Add an event",
  loading: "Loading events",
  untitled: "Untitled event",
  changed: "Changed",
  allDay: "All day",
  categoryFilterLabel: "Filter by category",
  tabsLabel: "Filter events",
  columns: { date: "Date", title: "Event", time: "Time", category: "Category", status: "Status" },
  emptyByTab: {
    [EventTab.Upcoming]: "No upcoming events. Add one to get started.",
    [EventTab.Past]: "No events have ended yet this school year.",
    [EventTab.All]: "No events yet. Add one to get started.",
  },
  emptyForCategory: "No events in this category.",
};
