import type { AboutText, HistoryItem, Person } from "~services";

export interface AboutData {
  reasons: AboutText[];
  people: Person[];
  history: HistoryItem[];
  principles: AboutText[];
}

export interface AboutView {
  reasons: AboutText[];
  staff: Person[];
  history: HistoryItem[];
  principles: AboutText[];
}
