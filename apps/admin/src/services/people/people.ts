import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { PEOPLE_TABLE } from "./people.constants";
import type { Person } from "./people.types";

// Every live person of the school, archived included. The page hides the archived ones.
export const getPeople = (schoolId: string): Promise<Person[]> =>
  executeQuery<Person[]>(
    supabase.from(PEOPLE_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
