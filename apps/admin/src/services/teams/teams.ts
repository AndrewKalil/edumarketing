import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { TEAMS_TABLE } from "./teams.constants";
import type { Team } from "./teams.types";

// Every live team of the school, archived included. The page hides the archived ones.
export const getTeams = (schoolId: string): Promise<Team[]> =>
  executeQuery<Team[]>(
    supabase.from(TEAMS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
