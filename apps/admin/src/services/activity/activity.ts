import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { ACTIVITY_TABLE } from "./activity.constants";
import type { ActivityEntry } from "./activity.types";

export const getRecentActivity = (options: { schoolId: string; limit: number }): Promise<ActivityEntry[]> => {
  const { schoolId, limit } = options;
  return executeQuery<ActivityEntry[]>(
    supabase
      .from(ACTIVITY_TABLE)
      .select("id, user_id, section, action, summary, created_at")
      .eq("school_id", schoolId)
      .order("created_at", { ascending: false })
      .limit(limit),
  );
};
