import { PageHead } from "~components";
import { CALENDAR_COPY } from "~constants/copy/calendar";
import { useSchool } from "~providers";

import { CalendarActions } from "./CalendarActions";
import { useCalendarPage } from "./CalendarPage.hooks";
import { EventsSection } from "./EventsSection";
import { HolidaysSection } from "./HolidaysSection";
import { TermsSection } from "./TermsSection";

export const CalendarPage = () => {
  const { schoolYearLabel } = useSchool();
  const { terms, months, hasUpcoming, holidays } = useCalendarPage();

  return (
    <>
      <PageHead
        aside={<CalendarActions />}
        current={CALENDAR_COPY.title}
        lede={CALENDAR_COPY.lede}
        title={schoolYearLabel ? `${CALENDAR_COPY.title} ${schoolYearLabel}` : CALENDAR_COPY.title}
      />
      <TermsSection terms={terms} />
      <EventsSection hasUpcoming={hasUpcoming} months={months} />
      <HolidaysSection holidays={holidays} />
    </>
  );
};
