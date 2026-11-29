import type { HistoryItem, Principle, Reason } from "@edumarketing/domain";

// A row created in my draft only carries the fields I set; the rest default as the database would.
export interface NormalizeReasonInput extends Partial<Reason> {
  id: string;
}

export interface NormalizeHistoryItemInput extends Partial<HistoryItem> {
  id: string;
}

export interface NormalizePrincipleInput extends Partial<Principle> {
  id: string;
}

export interface AboutBadgesProps {
  itemCount: number;
  unconfirmedCount: number;
}
