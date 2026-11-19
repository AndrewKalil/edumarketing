import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { SCHOOL_YEARS_TABLE } from "./schoolYears.constants";
import type { SchoolYear } from "./schoolYears.types";

// Newest year first. RLS limits it to members; archived years are filtered by the caller.
export const getSchoolYears = (schoolId: string): Promise<SchoolYear[]> =>
  executeQuery<SchoolYear[]>(
    supabase.from(SCHOOL_YEARS_TABLE).select("*").eq("school_id", schoolId).order("starts_on", { ascending: false }),
  );
