import type { AboutText, HistoryItem, Person, PublicDivision } from "~services";
import type { LeadershipPerson, LeadershipRow } from "~utils";

export interface AboutData {
  reasons: AboutText[];
  divisions: PublicDivision[];
  people: Person[];
  history: HistoryItem[];
  principles: AboutText[];
}

export interface AboutView {
  reasons: AboutText[];
  ministry: LeadershipPerson[];
  leadership: LeadershipRow[];
  history: HistoryItem[];
  principles: AboutText[];
}
