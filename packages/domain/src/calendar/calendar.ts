import { toSchoolDateString } from "../dates/dates";
import { MONTH_NAMES_LONG } from "../dates/dates.constants";
import { toDate } from "../dates/dates.utils";
import { EVENT_MONTH_KEY_LENGTH } from "./calendar.constants";
import type {
  EventContext,
  EventMonthGroup,
  EventStartField,
  EventTimeFields,
  EventVisibilityFields,
  TermDateFields,
  TermOverlap,
} from "./calendar.types";

// Mirrors SQL event_is_past(): all-day events last through the end of their last day in the school's timezone.
export const isEventPast = (event: EventTimeFields, context: EventContext): boolean => {
  const { startsAt, endsAt, isAllDay } = event;
  const { now, timezone } = context;
  const last = endsAt ?? startsAt;
  if (isAllDay) return toSchoolDateString(last, timezone) < toSchoolDateString(now, timezone);
  return toDate(last).getTime() < now.getTime();
};

export const isEventUpcoming = (event: EventVisibilityFields, context: EventContext): boolean =>
  !event.isHidden && !event.archivedAt && !isEventPast(event, context);

// Soonest first.
export const sortEvents = (first: EventStartField, second: EventStartField): number =>
  toDate(first.startsAt).getTime() - toDate(second.startsAt).getTime();

// Consecutive events in the same month (school time) share a group; the input order is kept.
export const groupEventsByMonth = <TEvent extends EventStartField>(
  events: TEvent[],
  timezone: string,
): EventMonthGroup<TEvent>[] => {
  const groups: EventMonthGroup<TEvent>[] = [];
  events.forEach((event) => {
    const key = toSchoolDateString(event.startsAt, timezone).slice(0, EVENT_MONTH_KEY_LENGTH);
    const lastGroup = groups[groups.length - 1];
    if (lastGroup !== undefined && lastGroup.key === key) {
      lastGroup.events.push(event);
      return;
    }
    const [year, month] = key.split("-");
    groups.push({ key, label: `${MONTH_NAMES_LONG[Number(month) - 1]} ${year}`, events: [event] });
  });
  return groups;
};

// Terms that share at least one day. Terms with blank dates are skipped. A warning only, never an error.
export const getOverlappingTerms = (terms: TermDateFields[]): TermOverlap[] => {
  const dated = terms.filter(
    (term): term is TermDateFields & { startsOn: string; endsOn: string } =>
      term.startsOn !== null && term.endsOn !== null,
  );
  const overlaps: TermOverlap[] = [];
  dated.forEach((first, index) => {
    dated.slice(index + 1).forEach((second) => {
      if (first.startsOn <= second.endsOn && second.startsOn <= first.endsOn) {
        overlaps.push({ firstId: first.id, secondId: second.id });
      }
    });
  });
  return overlaps;
};
