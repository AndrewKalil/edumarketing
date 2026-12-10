import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { ACHIEVEMENTS_TABLE } from "./achievements.constants";
import type { Achievement } from "./achievements.types";

// Every live achievement of the school, archived included. The page hides the archived ones unless asked.
export const getAchievements = (schoolId: string): Promise<Achievement[]> =>
  executeQuery<Achievement[]>(
    supabase.from(ACHIEVEMENTS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
