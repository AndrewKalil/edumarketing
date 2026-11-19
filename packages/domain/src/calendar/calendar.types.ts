import type { VisibilityContext } from "../visibility";

export interface EventTimeFields {
  startsAt: string | Date;
  endsAt?: string | Date | null;
  isAllDay?: boolean;
}

export interface EventVisibilityFields extends EventTimeFields {
  isHidden?: boolean;
  archivedAt?: string | Date | null;
}

// Time and zone are always passed in; nothing here reads the clock.
export interface EventContext extends VisibilityContext {
  timezone: string;
}

export interface EventStartField {
  startsAt: string | Date;
}

export interface EventMonthGroup<TEvent extends EventStartField> {
  // "2026-11", sortable.
  key: string;
  // "November 2026"
  label: string;
  events: TEvent[];
}

export interface TermDateFields {
  id: string;
  // YYYY-MM-DD; both null while the dates are to be confirmed.
  startsOn: string | null;
  endsOn: string | null;
}

export interface TermOverlap {
  firstId: string;
  secondId: string;
}
