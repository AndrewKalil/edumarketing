import { Spin } from "antd";

import { BoardPage } from "~components";
import { useSetPageTitle } from "~hooks";

import { ACADEMICS_PAGE_COPY, TIMETABLE_COPY_TEXT } from "../AcademicsPage.constants";
import { useSchoolDay } from "../hooks";
import { TimetableSchedules } from "../TimetableSchedules";

// The school day timetable, unchanged from the old Academics page. Everything autosaves into my draft.
export const SchoolDaySection = () => {
  useSetPageTitle(TIMETABLE_COPY_TEXT.title);
  const { isLoading, schedules, slots } = useSchoolDay();

  if (isLoading) return <Spin aria-label={ACADEMICS_PAGE_COPY.loading} />;

  return (
    <BoardPage>
      <TimetableSchedules
        schedules={schedules.rows}
        slots={slots.rows}
        newScheduleIds={schedules.newRowIds}
        newSlotIds={slots.newRowIds}
      />
    </BoardPage>
  );
};
