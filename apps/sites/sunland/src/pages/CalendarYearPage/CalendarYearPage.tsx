import { PageHead, Section } from "~components";
import { AppRoute } from "~constants";
import { CALENDAR_COPY, CALENDAR_YEAR_COPY } from "~constants/copy/calendar";
import { useSchool } from "~providers";

import { CalendarActions } from "../CalendarPage";
import { MONTH_ANCHOR_PREFIX } from "./CalendarYearPage.constants";
import { useCalendarYearPage } from "./CalendarYearPage.hooks";
import { JumpBar } from "./JumpBar";
import { MonthList } from "./MonthList";
import { MonthTable } from "./MonthTable";

export const CalendarYearPage = () => {
  const { schoolYearLabel } = useSchool();
  const months = useCalendarYearPage();

  return (
    <>
      <PageHead
        aside={<CalendarActions />}
        current={CALENDAR_YEAR_COPY.crumb}
        lede={CALENDAR_YEAR_COPY.lede}
        parents={[{ label: CALENDAR_COPY.title, to: AppRoute.Calendar }]}
        title={schoolYearLabel ? `${CALENDAR_COPY.title} ${schoolYearLabel}` : CALENDAR_COPY.title}
      />
      <JumpBar months={months} />
      <Section isAfterHead>
        <div className="flex flex-col gap-14 narrow:gap-9">
          {months.map((month) => (
            <div className="scroll-mt-[168px] narrow:scroll-mt-[140px]" id={`${MONTH_ANCHOR_PREFIX}${month.key}`} key={month.key}>
              <MonthTable month={month} />
              <MonthList month={month} />
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};
