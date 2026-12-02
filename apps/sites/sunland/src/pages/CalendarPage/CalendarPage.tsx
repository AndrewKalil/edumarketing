import cn from "classnames";
import { Download } from "lucide-react";

import { PageHead } from "~components";
import { CALENDAR_COPY } from "~constants/copy/calendar";
import { useSchool } from "~providers";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { useCalendarPage } from "./CalendarPage.hooks";
import { EventsSection } from "./EventsSection";
import { HolidaysSection } from "./HolidaysSection";
import { TermsSection } from "./TermsSection";

export const CalendarPage = () => {
  const { schoolYearLabel } = useSchool();
  const { terms, months, hasUpcoming, holidays, calendarDocument } = useCalendarPage();

  return (
    <>
      <PageHead
        aside={
          calendarDocument && (
            <a
              className={cn(ui.button, ui.buttonFill)}
              href={getDocumentUrl(calendarDocument.filePath)}
              rel="noopener"
              target="_blank"
            >
              <Download aria-hidden="true" size={18} />
              {CALENDAR_COPY.download}
            </a>
          )
        }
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
