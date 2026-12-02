import cn from "classnames";

import ui from "~styles/ui.module.scss";

import { EventRow } from "../EventRow";
import styles from "./MonthBlock.module.scss";
import type { MonthBlockProps } from "./MonthBlock.types";

export const MonthBlock = (props: MonthBlockProps) => {
  const { month } = props;
  const { label, events, hasPassed } = month;

  return (
    <div>
      <h3 className={cn(styles.heading, hasPassed && styles.past)}>{label}</h3>
      <ul className={ui.rows}>
        {events.map((event) => (
          <EventRow event={event} key={event.id} />
        ))}
      </ul>
    </div>
  );
};
