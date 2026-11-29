import { useCurrentSchool } from "~hooks";
import {
  ACADEMICS_QUERY_KEYS,
  COURSE_CELLS_TABLE,
  COURSE_LEVELS_TABLE,
  COURSE_SUBJECTS_TABLE,
  TIMETABLE_SCHEDULES_TABLE,
  TIMETABLE_SLOTS_TABLE,
  getCourseCells,
  getCourseLevels,
  getCourseSubjects,
  getTimetableSchedules,
  getTimetableSlots,
} from "~services";

import {
  countUnconfirmed,
  normalizeCourseCell,
  normalizeCourseLevel,
  normalizeCourseSubject,
  normalizeTimetableSchedule,
  normalizeTimetableSlot,
  prepareOrderedRows,
} from "../AcademicsPage.utils";
import { useAcademicsTable } from "./useAcademicsTable";

// The grid and the timetable behind the website's Academics page, plus the counts the topbar shows.
export const useAcademicsPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const levels = useAcademicsTable({
    tableName: COURSE_LEVELS_TABLE,
    schoolId,
    queryKey: ACADEMICS_QUERY_KEYS.levels(schoolId),
    queryFn: () => getCourseLevels(schoolId),
    normalize: normalizeCourseLevel,
    prepare: prepareOrderedRows,
  });
  const subjects = useAcademicsTable({
    tableName: COURSE_SUBJECTS_TABLE,
    schoolId,
    queryKey: ACADEMICS_QUERY_KEYS.subjects(schoolId),
    queryFn: () => getCourseSubjects(schoolId),
    normalize: normalizeCourseSubject,
    prepare: prepareOrderedRows,
  });
  const cells = useAcademicsTable({
    tableName: COURSE_CELLS_TABLE,
    schoolId,
    queryKey: ACADEMICS_QUERY_KEYS.cells(schoolId),
    queryFn: () => getCourseCells(schoolId),
    normalize: normalizeCourseCell,
  });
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

  const unconfirmedCount = countUnconfirmed({
    levels: levels.rows,
    subjects: subjects.rows,
    cells: cells.rows,
    schedules: schedules.rows,
    slots: slots.rows,
  });

  return {
    isLoading: levels.isLoading || subjects.isLoading || cells.isLoading || schedules.isLoading || slots.isLoading,
    levels,
    subjects,
    cells,
    schedules,
    slots,
    unconfirmedCount,
  };
};
