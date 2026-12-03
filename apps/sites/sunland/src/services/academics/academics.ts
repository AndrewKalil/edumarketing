import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import {
  COURSE_CELLS_VIEW,
  COURSE_LEVELS_VIEW,
  COURSE_SUBJECTS_VIEW,
  TIMETABLE_SCHEDULES_VIEW,
  TIMETABLE_SLOTS_VIEW,
} from "./academics.constants";
import type {
  AcademicsViewName,
  PublicCourseCell,
  PublicCourseLevel,
  PublicCourseSubject,
  PublicSchedule,
  PublicSlot,
} from "./academics.types";

const getRows = <TRow>(view: AcademicsViewName): Promise<TRow[]> =>
  executeQuery<TRow[]>(supabase.from(view).select("*").eq("school_slug", SCHOOL_SLUG));

export const getCourseLevels = (): Promise<PublicCourseLevel[]> => getRows<PublicCourseLevel>(COURSE_LEVELS_VIEW);

export const getCourseSubjects = (): Promise<PublicCourseSubject[]> =>
  getRows<PublicCourseSubject>(COURSE_SUBJECTS_VIEW);

export const getCourseCells = (): Promise<PublicCourseCell[]> => getRows<PublicCourseCell>(COURSE_CELLS_VIEW);

export const getSchedules = (): Promise<PublicSchedule[]> => getRows<PublicSchedule>(TIMETABLE_SCHEDULES_VIEW);

export const getSlots = (): Promise<PublicSlot[]> => getRows<PublicSlot>(TIMETABLE_SLOTS_VIEW);
