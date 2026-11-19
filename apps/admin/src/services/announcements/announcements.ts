import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { ANNOUNCEMENTS_TABLE } from "./announcements.constants";
import type { Announcement } from "./announcements.types";

// Every live row of the school, archived included. RLS limits it to members; the list filters.
export const getAnnouncements = (schoolId: string): Promise<Announcement[]> =>
  executeQuery<Announcement[]>(
    supabase.from(ANNOUNCEMENTS_TABLE).select("*").eq("school_id", schoolId).order("publish_at", { ascending: false }),
  );
