import type { CourseGrid, PersonDivision, PersonRole } from "@edumarketing/domain";

import type {
  Person,
  PublicCourseCell,
  PublicCourseLevel,
  PublicCourseSubject,
  PublicSchedule,
  PublicSlot,
} from "~services";

export interface AcademicsData {
  people: Person[];
  levels: PublicCourseLevel[];
  subjects: PublicCourseSubject[];
  cells: PublicCourseCell[];
  schedules: PublicSchedule[];
  slots: PublicSlot[];
}

export interface DivisionGroup {
  label: string;
  // "Lead teacher: Mrs. A. Name", or null when nobody holds it.
  lead: string | null;
}

export interface Division {
  heading: string;
  subline: string;
  body: string;
  groups: DivisionGroup[];
}

export interface DivisionCopy {
  heading: string;
  range: string;
  body: string;
  groups: string[];
}

export type PublicCourseGrid = CourseGrid<PublicCourseLevel, PublicCourseSubject>;

export interface DayTimetable extends PublicSchedule {
  slots: PublicSlot[];
}

export interface AcademicsView {
  elementary: Division;
  high: Division;
  grid: PublicCourseGrid;
  timetables: DayTimetable[];
}

export interface DivisionParams {
  copy: DivisionCopy;
  division: PersonDivision;
  people: Person[];
}

export interface StaffParams {
  people: Person[];
  division: PersonDivision;
  role: PersonRole;
}
