import { createElement, useMemo } from "react";
import { Spin } from "antd";

import { BoardPage } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { AcademicsBadges } from "./AcademicsBadges";
import { AcademicsInfoStrip } from "./AcademicsInfoStrip";
import { ACADEMICS_PAGE_COPY } from "./AcademicsPage.constants";
import { CourseGrid } from "./CourseGrid";
import { useAcademicsPage } from "./hooks";
import { TimetableSchedules } from "./TimetableSchedules";

// The course grid and school day behind the website's Academics page. Everything autosaves into my draft.
export const AcademicsPage = () => {
  useSetPageTitle(ACADEMICS_PAGE_COPY.title);
  const { isLoading, levels, subjects, cells, schedules, slots, unconfirmedCount } = useAcademicsPage();
  const subjectCount = subjects.rows.length;
  const liveScheduleIds = new Set(schedules.rows.map((schedule) => schedule.id));
  const slotCount = slots.rows.filter((slot) => liveScheduleIds.has(slot.scheduleId)).length;

  const titleBadge = useMemo(
    () => createElement(AcademicsBadges, { subjectCount, slotCount, unconfirmedCount }),
    [subjectCount, slotCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <Spin aria-label={ACADEMICS_PAGE_COPY.loading} />;

  return (
    <BoardPage description={ACADEMICS_PAGE_COPY.description}>
      <div className="flex max-w-[1360px] flex-col gap-5">
        <AcademicsInfoStrip />
        <CourseGrid
          levels={levels.rows}
          subjects={subjects.rows}
          cells={cells.rows}
          newLevelIds={levels.newRowIds}
          newSubjectIds={subjects.newRowIds}
        />
        <TimetableSchedules
          schedules={schedules.rows}
          slots={slots.rows}
          newScheduleIds={schedules.newRowIds}
          newSlotIds={slots.newRowIds}
        />
      </div>
    </BoardPage>
  );
};
