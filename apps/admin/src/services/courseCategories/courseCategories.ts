import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { COURSE_CATEGORIES_TABLE } from "./courseCategories.constants";
import type { CourseCategory } from "./courseCategories.types";

// Every live course category of the school, archived included. Screens overlay my draft and hide the archived ones.
export const getCourseCategories = (schoolId: string): Promise<CourseCategory[]> =>
  executeQuery<CourseCategory[]>(
    supabase
      .from(COURSE_CATEGORIES_TABLE)
      .select("*")
      .eq("school_id", schoolId)
      .order("sort_order", { ascending: true }),
  );
