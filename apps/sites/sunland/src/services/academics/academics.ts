import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import {
  COURSE_CATEGORIES_VIEW,
  COURSE_GRADES_VIEW,
  COURSES_VIEW,
  DIVISIONS_VIEW,
  GRADES_VIEW,
  TIMETABLE_SCHEDULES_VIEW,
  TIMETABLE_SLOTS_VIEW,
} from "./academics.constants";
import type {
  AcademicsViewName,
  PublicCourse,
  PublicCourseCategory,
  PublicCourseGrade,
  PublicDivision,
  PublicGrade,
  PublicSchedule,
  PublicSlot,
} from "./academics.types";

const getRows = <TRow>(view: AcademicsViewName): Promise<TRow[]> =>
  executeQuery<TRow[]>(supabase.from(view).select("*").eq("school_slug", SCHOOL_SLUG));

export const getDivisions = (): Promise<PublicDivision[]> => getRows<PublicDivision>(DIVISIONS_VIEW);

export const getGrades = (): Promise<PublicGrade[]> => getRows<PublicGrade>(GRADES_VIEW);

export const getCourseCategories = (): Promise<PublicCourseCategory[]> =>
  getRows<PublicCourseCategory>(COURSE_CATEGORIES_VIEW);

export const getCourses = (): Promise<PublicCourse[]> => getRows<PublicCourse>(COURSES_VIEW);

export const getCourseGrades = (): Promise<PublicCourseGrade[]> => getRows<PublicCourseGrade>(COURSE_GRADES_VIEW);

// Null when no visible course has this address.
export const getCourseBySlug = (slug: string): Promise<PublicCourse | null> =>
  executeQuery<PublicCourse | null>(
    supabase.from(COURSES_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).eq("slug", slug).maybeSingle(),
  );

export const getSchedules = (): Promise<PublicSchedule[]> => getRows<PublicSchedule>(TIMETABLE_SCHEDULES_VIEW);

export const getSlots = (): Promise<PublicSlot[]> => getRows<PublicSlot>(TIMETABLE_SLOTS_VIEW);
