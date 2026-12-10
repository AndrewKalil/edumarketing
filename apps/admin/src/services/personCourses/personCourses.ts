import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { PERSON_COURSES_TABLE } from "./personCourses.constants";
import type { PersonCourse } from "./personCourses.types";

// Every live link of the school between a person and a course they teach. Screens overlay my draft.
export const getPersonCourses = (schoolId: string): Promise<PersonCourse[]> =>
  executeQuery<PersonCourse[]>(supabase.from(PERSON_COURSES_TABLE).select("*").eq("school_id", schoolId));
