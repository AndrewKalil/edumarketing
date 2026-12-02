import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { CURRENT_LUNCH_WEEK_RPC } from "./lunch.constants";
import type { CurrentLunchWeek } from "./lunch.types";

// The database decides which week counts as current, in the school's timezone.
export const getCurrentLunchWeek = (): Promise<CurrentLunchWeek | null> =>
  executeQuery<CurrentLunchWeek | null>(supabase.rpc(CURRENT_LUNCH_WEEK_RPC, { p_school_slug: SCHOOL_SLUG }));
