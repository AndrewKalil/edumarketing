import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { COURSES_TABLE } from "./courses.constants";
import type { Course } from "./courses.types";

// Every live course of the school, archived included (their slugs stay taken). Screens overlay my draft.
export const getCourses = (schoolId: string): Promise<Course[]> =>
  executeQuery<Course[]>(
    supabase.from(COURSES_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
