import { EmptyNote, Section } from "~components";
import { SCHOOL_DAY_COPY } from "~constants/copy/academics";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { AcademicsSectionId } from "../AcademicsPage.constants";
import { Timetable } from "../Timetable";
import styles from "./SchoolDaySection.module.scss";
import type { SchoolDaySectionProps } from "./SchoolDaySection.types";

export const SchoolDaySection = (props: SchoolDaySectionProps) => {
  const { timetables } = props;

  return (
    <Section band={Band.Grey} className={ui.split48} id={AcademicsSectionId.Day}>
      <div>
        <h2 className={ui.h2}>{SCHOOL_DAY_COPY.heading}</h2>
        {timetables.length > 0 && <p className={ui.muted}>{SCHOOL_DAY_COPY.note}</p>}
      </div>
      <div>
        {timetables.length > 0 ? (
          <div className={styles.timetables}>
            {timetables.map((timetable) => (
              <Timetable key={timetable.id} timetable={timetable} />
            ))}
          </div>
        ) : (
          <EmptyNote isOnTint text={SCHOOL_DAY_COPY.emptyText} title={SCHOOL_DAY_COPY.emptyTitle} />
        )}
        <div className={styles.notes}>
          {SCHOOL_DAY_COPY.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </div>
    </Section>
  );
};
