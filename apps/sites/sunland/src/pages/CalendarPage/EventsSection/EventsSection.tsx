import cn from "classnames";
import { Link } from "react-router-dom";

import { EmptyNote, Section } from "~components";
import { AppRoute } from "~constants";
import { EVENTS_COPY } from "~constants/copy/calendar";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { CalendarSectionId } from "../CalendarPage.constants";
import { MonthBlock } from "../MonthBlock";
import styles from "./EventsSection.module.scss";
import type { EventsSectionProps } from "./EventsSection.types";

export const EventsSection = (props: EventsSectionProps) => {
  const { months, hasEvents } = props;

  return (
    <Section band={Band.Grey} id={CalendarSectionId.Events}>
      <div className={styles.head}>
        <h2 className={ui.h2}>{EVENTS_COPY.heading}</h2>
        <Link className={cn(ui.button, ui.buttonLine)} to={AppRoute.CalendarYear}>
          {EVENTS_COPY.viewYear}
        </Link>
      </div>
      {!hasEvents && <EmptyNote isOnTint text={EVENTS_COPY.emptyText} title={EVENTS_COPY.emptyTitle} />}
      {hasEvents && (
        <div className={styles.months}>
          {months.map((month) => (
            <MonthBlock key={month.key} month={month} />
          ))}
        </div>
      )}
    </Section>
  );
};
