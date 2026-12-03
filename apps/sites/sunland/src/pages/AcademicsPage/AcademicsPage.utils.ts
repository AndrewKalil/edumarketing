import { PersonDivision, buildCourseGrid } from "@edumarketing/domain";

import { ELEMENTARY_COPY, HIGH_COPY } from "~constants/copy/academics";
import { getCourseCells, getCourseLevels, getCourseSubjects, getPeople, getSchedules, getSlots } from "~services";

import { getDivision } from "./AcademicsPage.division.utils";
import type { AcademicsData, AcademicsView, DayTimetable } from "./AcademicsPage.types";

export const getAcademicsPageData = async (): Promise<AcademicsData> => {
  const [people, levels, subjects, cells, schedules, slots] = await Promise.all([
    getPeople(),
    getCourseLevels(),
    getCourseSubjects(),
    getCourseCells(),
    getSchedules(),
    getSlots(),
  ]);
  return { people, levels, subjects, cells, schedules, slots };
};

const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

// A schedule with no times yet is left out.
const getTimetables = (data: AcademicsData | undefined): DayTimetable[] =>
  [...(data?.schedules ?? [])]
    .sort(bySortOrder)
    .map((schedule) => ({
      ...schedule,
      slots: (data?.slots ?? []).filter((slot) => slot.scheduleId === schedule.id).sort(bySortOrder),
    }))
    .filter((timetable) => timetable.slots.length > 0);

export const getAcademicsView = (data: AcademicsData | undefined): AcademicsView => {
  const people = data?.people ?? [];
  return {
    elementary: getDivision({ copy: ELEMENTARY_COPY, division: PersonDivision.LowerSchool, people }),
    high: getDivision({ copy: HIGH_COPY, division: PersonDivision.HighSchool, people }),
    grid: buildCourseGrid({
      levels: data?.levels ?? [],
      subjects: data?.subjects ?? [],
      cells: data?.cells ?? [],
    }),
    timetables: getTimetables(data),
  };
};
