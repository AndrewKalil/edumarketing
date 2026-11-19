import { EVENT_CATEGORY_LABELS, formatShortDate } from "@edumarketing/domain";
import { Tag } from "antd";
import { Link } from "react-router-dom";

import { EventStatusBadge } from "~components";

import { EVENTS_PAGE_COPY } from "../EventsPage.constants";
import { getEventTimeLabel } from "./EventRow.utils";
import type { EventRowProps } from "./EventRow.types";

// One event: date block, title (with a Changed marker), time, category and status.
export const EventRow = (props: EventRowProps) => {
  const { entry, timezone } = props;
  const { event, status, hasPendingChanges } = entry;
  const { id, title, startsAt, endsAt, isAllDay, category } = event;
  const [weekday, day, month] = formatShortDate(startsAt, timezone).split(" ");

  return (
    <tr>
      <td>
        <span className="inline-flex flex-col items-center leading-tight">
          <span className="text-xs">{weekday}</span>
          <span className="text-lg font-semibold">{day}</span>
          <span className="text-xs">{month}</span>
        </span>
      </td>
      <td>
        <Link to={id}>{title || EVENTS_PAGE_COPY.untitled}</Link>
        {hasPendingChanges && <Tag color="gold">{EVENTS_PAGE_COPY.changed}</Tag>}
      </td>
      <td>{getEventTimeLabel({ startsAt, endsAt, isAllDay, timezone })}</td>
      <td>
        <Tag>{EVENT_CATEGORY_LABELS[category]}</Tag>
      </td>
      <td>
        <EventStatusBadge status={status} />
      </td>
    </tr>
  );
};
