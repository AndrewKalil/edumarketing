import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import {
  COURSE_CELLS_TABLE,
  COURSE_LEVELS_TABLE,
  COURSE_SUBJECTS_TABLE,
  TIMETABLE_SCHEDULES_TABLE,
  TIMETABLE_SLOTS_TABLE,
} from "./academics.constants";
import type { CourseCell, CourseLevel, CourseSubject, TimetableSchedule, TimetableSlot } from "./academics.types";

// Every live row of the school, archived included. The page hides the archived ones.
export const getCourseLevels = (schoolId: string): Promise<CourseLevel[]> =>
  executeQuery<CourseLevel[]>(
    supabase.from(COURSE_LEVELS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getCourseSubjects = (schoolId: string): Promise<CourseSubject[]> =>
  executeQuery<CourseSubject[]>(
    supabase.from(COURSE_SUBJECTS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getCourseCells = (schoolId: string): Promise<CourseCell[]> =>
  executeQuery<CourseCell[]>(supabase.from(COURSE_CELLS_TABLE).select("*").eq("school_id", schoolId));

export const getTimetableSchedules = (schoolId: string): Promise<TimetableSchedule[]> =>
  executeQuery<TimetableSchedule[]>(
    supabase
      .from(TIMETABLE_SCHEDULES_TABLE)
      .select("*")
      .eq("school_id", schoolId)
      .order("sort_order", { ascending: true }),
  );

export const getTimetableSlots =(schoolId: string): Promise<TimetableSlot[]> =>
  executeQuery<TimetableSlot[]>(
    supabase
      .from(TIMETABLE_SLOTS_TABLE)
      .select("*")
      .eq("school_id", schoolId)
      .order("sort_order", { ascending: true }),
  );
