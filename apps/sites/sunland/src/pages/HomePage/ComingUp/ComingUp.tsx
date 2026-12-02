import cn from "classnames";
import { Link } from "react-router-dom";

import { EventCard } from "~components";
import { COMING_UP_COPY } from "~constants/copy/home";
import ui from "~styles/ui.module.scss";

import styles from "./ComingUp.module.scss";
import type { ComingUpProps } from "./ComingUp.types";

export const ComingUp = (props: ComingUpProps) => {
  const { events } = props;

  return (
    <div>
      <h2 className={ui.h3Large}>{COMING_UP_COPY.heading}</h2>
      {events.length > 0 ? (
        <ul className={cn(ui.rows, ui.rowsTwo)}>
          {events.map((event) => (
            <EventCard event={event} key={event.id} />
          ))}
        </ul>
      ) : (
        <p className={ui.muted}>{COMING_UP_COPY.empty}</p>
      )}
      <p className={styles.link}>
        <Link className={ui.more} to={COMING_UP_COPY.link.to}>
          {COMING_UP_COPY.link.label}
        </Link>
      </p>
    </div>
  );
};
