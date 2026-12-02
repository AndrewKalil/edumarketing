import { isSameSchoolDay } from "@edumarketing/domain";

import { COMING_UP_COPY } from "~constants/copy/home";
import { useNow } from "~hooks";
import { useSchool } from "~providers";

import { EventLinks } from "../EventLinks";
import styles from "./EventCard.module.scss";
import { getEventLabels } from "./EventCard.utils";
import type { EventCardProps } from "./EventCard.types";

// One row of a dates list.
export const EventCard = (props: EventCardProps) => {
  const { event } = props;
  const { timezone } = useSchool();
  const now = useNow();
  const { date, time } = getEventLabels(event, timezone);

  return (
    <li>
      <b className={styles.date}>
        {isSameSchoolDay({ first: event.startsAt, second: now }, timezone) && (
          <span className={styles.today}>{COMING_UP_COPY.today}</span>
        )}
        {date}
      </b>
      <span>
        {time ? `${event.title}, ${time}` : event.title}
        <EventLinks event={event} />
      </span>
    </li>
  );
};
