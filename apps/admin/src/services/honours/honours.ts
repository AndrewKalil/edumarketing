import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { HONOURS_TABLE } from "./honours.constants";
import type { Honour } from "./honours.types";

// Every live honour of the school, archived included. The page hides the archived ones.
export const getHonours = (schoolId: string): Promise<Honour[]> =>
  executeQuery<Honour[]>(
    supabase.from(HONOURS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
