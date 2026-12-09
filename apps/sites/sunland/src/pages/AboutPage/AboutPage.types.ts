import type { AboutText, HistoryItem, PublicDivision } from "~services";

import type { LeadershipRow } from "./LeadershipSection";

export interface AboutData {
  reasons: AboutText[];
  divisions: PublicDivision[];
  history: HistoryItem[];
  principles: AboutText[];
}

export interface AboutView {
  reasons: AboutText[];
  leadership: LeadershipRow[];
  history: HistoryItem[];
  principles: AboutText[];
}
