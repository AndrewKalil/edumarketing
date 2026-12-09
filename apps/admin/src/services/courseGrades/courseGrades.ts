import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { COURSE_GRADES_TABLE } from "./courseGrades.constants";
import type { CourseGrade } from "./courseGrades.types";

// Every live course-grade row of the school: which grades each course is taught in. Screens overlay my draft.
export const getCourseGrades = (schoolId: string): Promise<CourseGrade[]> =>
  executeQuery<CourseGrade[]>(supabase.from(COURSE_GRADES_TABLE).select("*").eq("school_id", schoolId));
