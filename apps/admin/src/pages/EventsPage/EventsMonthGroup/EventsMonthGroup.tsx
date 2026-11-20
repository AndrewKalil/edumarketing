import { EventRow } from "../EventRow";
import { EVENTS_PAGE_COPY } from "../EventsPage.constants";
import type { EventsMonthGroupProps } from "./EventsMonthGroup.types";

// One month: a heading and the events of that month as a table.
export const EventsMonthGroup = (props: EventsMonthGroupProps) => {
  const { group, timezone } = props;
  const headingId = `events-month-${group.key}`;

  return (
    <section aria-labelledby={headingId} className="mb-6">
      <h2 id={headingId} className="mb-2 text-lg font-semibold">
        {group.label}
      </h2>
      <table className="admin-table admin-table--clickable">
        <thead>
          <tr>
            <th scope="col">{EVENTS_PAGE_COPY.columns.date}</th>
            <th scope="col">{EVENTS_PAGE_COPY.columns.title}</th>
            <th scope="col">{EVENTS_PAGE_COPY.columns.time}</th>
            <th scope="col">{EVENTS_PAGE_COPY.columns.category}</th>
            <th scope="col">{EVENTS_PAGE_COPY.columns.status}</th>
            <th scope="col" aria-label="Open" />
          </tr>
        </thead>
        <tbody>
          {group.events.map((entry) => (
            <EventRow key={entry.event.id} entry={entry} timezone={timezone} />
          ))}
        </tbody>
      </table>
    </section>
  );
};
