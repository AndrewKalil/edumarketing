import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { ACHIEVEMENTS_VIEW } from "./achievements.constants";
import type { PublicAchievement } from "./achievements.types";

// The view returns only live achievements of this school; the page orders and groups them.
export const getAchievements = (): Promise<PublicAchievement[]> =>
  executeQuery<PublicAchievement[]>(
    supabase.from(ACHIEVEMENTS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order"),
  );
