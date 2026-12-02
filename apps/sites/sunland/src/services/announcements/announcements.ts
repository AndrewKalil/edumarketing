import { sortAnnouncements } from "@edumarketing/domain";
import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { ANNOUNCEMENTS_VIEW } from "./announcements.constants";
import type { Announcement } from "./announcements.types";

// The view returns only live announcements; this only orders them (pinned first, then newest).
export const getAnnouncements = async (): Promise<Announcement[]> => {
  const announcements = await executeQuery<Announcement[]>(
    supabase.from(ANNOUNCEMENTS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG),
  );
  return [...announcements].sort(sortAnnouncements);
};
