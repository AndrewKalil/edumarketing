import cn from "classnames";

import { EVENTS_COPY } from "~constants/copy/calendar";
import ui from "~styles/ui.module.scss";

import { EventRow } from "../EventRow";
import styles from "./MonthBlock.module.scss";
import type { MonthBlockProps } from "./MonthBlock.types";

export const MonthBlock = (props: MonthBlockProps) => {
  const { month } = props;
  const { label, events, hasPassed, isCurrent } = month;

  return (
    <div>
      <h3 className={cn(styles.heading, hasPassed && styles.past)}>
        {label}
        {isCurrent && <span className={styles.badge}>{EVENTS_COPY.thisMonth}</span>}
      </h3>
      <ul className={cn(ui.rows, isCurrent && styles.currentRule)}>
        {events.map((event) => (
          <EventRow event={event} key={event.id} />
        ))}
      </ul>
      {events.length === 0 && <p className={cn(ui.muted, styles.empty)}>{EVENTS_COPY.emptyMonth}</p>}
    </div>
  );
};
