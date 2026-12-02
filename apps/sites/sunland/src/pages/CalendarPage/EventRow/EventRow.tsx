import cn from "classnames";

import { EventLinks } from "~components";
import { EVENTS_COPY } from "~constants/copy/calendar";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import styles from "./EventRow.module.scss";
import { getEventRowLabels } from "./EventRow.utils";
import type { EventRowProps } from "./EventRow.types";

export const EventRow = (props: EventRowProps) => {
  const { event } = props;
  const { title, hasPassed } = event;
  const { timezone } = useSchool();
  const { dateTime, date, time } = getEventRowLabels(event, timezone);

  return (
    <li className={cn(styles.row, hasPassed && styles.past)}>
      <time className={styles.date} dateTime={dateTime}>
        {date}
      </time>{" "}
      {time ? `${title}, ${time}` : title}
      {hasPassed && <span className={ui.visuallyHidden}> {EVENTS_COPY.past}</span>}
      <EventLinks event={event} />
    </li>
  );
};
