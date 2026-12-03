import type { ABOUT_REASONS_VIEW, HISTORY_ITEMS_VIEW, PRINCIPLES_VIEW } from "./about.constants";

export type AboutListView = typeof ABOUT_REASONS_VIEW | typeof HISTORY_ITEMS_VIEW | typeof PRINCIPLES_VIEW;

export interface AboutText {
  id: string;
  title: string;
  bodyMd: string | null;
}

export interface HistoryItem {
  id: string;
  // Written by the school: "1965", or a placeholder.
  yearLabel: string;
  bodyMd: string | null;
}
