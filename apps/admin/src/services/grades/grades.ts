import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { GRADES_TABLE } from "./grades.constants";
import type { Grade } from "./grades.types";

// Every live grade of the school, archived included. Screens overlay my draft and hide the archived ones.
export const getGrades = (schoolId: string): Promise<Grade[]> =>
  executeQuery<Grade[]>(
    supabase.from(GRADES_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
