import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { UPCOMING_EVENTS_RPC } from "./events.constants";
import type { SchoolEvent } from "./events.types";

export const getUpcomingEvents = (limit: number): Promise<SchoolEvent[]> =>
  executeQuery<SchoolEvent[]>(supabase.rpc(UPCOMING_EVENTS_RPC, { p_school_slug: SCHOOL_SLUG, p_limit: limit }));
