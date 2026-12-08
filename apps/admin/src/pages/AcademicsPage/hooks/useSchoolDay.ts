import { useCurrentSchool } from "~hooks";
import {
  ACADEMICS_QUERY_KEYS,
  TIMETABLE_SCHEDULES_TABLE,
  TIMETABLE_SLOTS_TABLE,
  getTimetableSchedules,
  getTimetableSlots,
} from "~services";

import { normalizeTimetableSchedule, normalizeTimetableSlot, prepareOrderedRows } from "../AcademicsPage.utils";
import { useAcademicsTable } from "./useAcademicsTable";

// The schedules of the school day and their times, live plus my draft.
export const useSchoolDay = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const schedules = useAcademicsTable({
    tableName: TIMETABLE_SCHEDULES_TABLE,
    schoolId,
    queryKey: ACADEMICS_QUERY_KEYS.schedules(schoolId),
    queryFn: () => getTimetableSchedules(schoolId),
    normalize: normalizeTimetableSchedule,
    prepare: prepareOrderedRows,
  });
  const slots = useAcademicsTable({
    tableName: TIMETABLE_SLOTS_TABLE,
    schoolId,
    queryKey: ACADEMICS_QUERY_KEYS.slots(schoolId),
    queryFn: () => getTimetableSlots(schoolId),
    normalize: normalizeTimetableSlot,
    prepare: prepareOrderedRows,
  });

  return { isLoading: schedules.isLoading || slots.isLoading, schedules, slots };
};
