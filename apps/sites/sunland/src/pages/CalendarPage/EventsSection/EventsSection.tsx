import { EmptyNote, Section } from "~components";
import { EVENTS_COPY } from "~constants/copy/calendar";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { CalendarSectionId } from "../CalendarPage.constants";
import { MonthBlock } from "../MonthBlock";
import styles from "./EventsSection.module.scss";
import type { EventsSectionProps } from "./EventsSection.types";

export const EventsSection = (props: EventsSectionProps) => {
  const { months, hasUpcoming } = props;

  return (
    <Section band={Band.Grey} id={CalendarSectionId.Events}>
      <h2 className={ui.h2}>{EVENTS_COPY.heading}</h2>
      {months.length === 0 && <EmptyNote isOnTint text={EVENTS_COPY.emptyText} title={EVENTS_COPY.emptyTitle} />}
      {months.length > 0 && !hasUpcoming && <p className={ui.muted}>{EVENTS_COPY.noUpcoming}</p>}
      <div className={styles.months}>
        {months.map((month) => (
          <MonthBlock key={month.key} month={month} />
        ))}
      </div>
    </Section>
  );
};
