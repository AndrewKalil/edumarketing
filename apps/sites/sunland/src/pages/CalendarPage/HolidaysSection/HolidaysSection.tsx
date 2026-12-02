import { toSchoolDateString } from "@edumarketing/domain";
import cn from "classnames";

import { EmptyNote, Section } from "~components";
import { HOLIDAYS_COPY } from "~constants/copy/calendar";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";
import { formatCalendarDay } from "~utils";

import { CalendarSectionId } from "../CalendarPage.constants";
import type { HolidaysSectionProps } from "./HolidaysSection.types";

export const HolidaysSection = (props: HolidaysSectionProps) => {
  const { holidays } = props;
  const { timezone } = useSchool();

  return (
    <Section className={ui.split48} id={CalendarSectionId.Holidays}>
      <div>
        <h2 className={ui.h2}>{HOLIDAYS_COPY.heading}</h2>
        {holidays.length > 0 && <p className={ui.muted}>{HOLIDAYS_COPY.note}</p>}
      </div>
      {holidays.length > 0 ? (
        <ul className={cn(ui.rows, ui.rowsTwo)}>
          {holidays.map((holiday) => (
            <li key={holiday.id}>
              <b>{formatCalendarDay(toSchoolDateString(holiday.startsAt, timezone))}</b>
              <span>{holiday.title}</span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyNote text={HOLIDAYS_COPY.emptyText} title={HOLIDAYS_COPY.emptyTitle} />
      )}
    </Section>
  );
};
