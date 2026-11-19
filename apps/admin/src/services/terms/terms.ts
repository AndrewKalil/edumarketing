import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { TERMS_TABLE } from "./terms.constants";
import type { Term } from "./terms.types";

// Every live term of the school, all years and archived included. The page filters by year.
export const getTerms = (schoolId: string): Promise<Term[]> =>
  executeQuery<Term[]>(
    supabase.from(TERMS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
