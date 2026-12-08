import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { DIVISIONS_TABLE } from "./divisions.constants";
import type { Division } from "./divisions.types";

// Every live division of the school, archived included. Screens overlay my draft and hide the archived ones.
export const getDivisions = (schoolId: string): Promise<Division[]> =>
  executeQuery<Division[]>(
    supabase.from(DIVISIONS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
