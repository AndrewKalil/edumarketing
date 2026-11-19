import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { EVENTS_TABLE } from "./events.constants";
import type { CalendarEvent } from "./events.types";

// Every live row of the school, archived included. RLS limits it to members; the list filters.
export const getEvents = (schoolId: string): Promise<CalendarEvent[]> =>
  executeQuery<CalendarEvent[]>(
    supabase.from(EVENTS_TABLE).select("*").eq("school_id", schoolId).order("starts_at", { ascending: true }),
  );
