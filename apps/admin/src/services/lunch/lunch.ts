import { executeQuery } from "@kalortech/shared-logic";
import type { LunchDay, LunchItem, LunchWeek } from "@edumarketing/domain";

import { supabase } from "~integrations/supabase";

import { toDraftRpcError } from "../drafts";
import { LUNCH_DAYS_TABLE, LUNCH_ITEMS_TABLE, LUNCH_WEEKS_TABLE, LunchRpc } from "./lunch.constants";
import { toRepeatLunchWeekResult } from "./lunch.utils";
import type { CopyLunchWeekOptions, RepeatLunchWeekOptions, RepeatLunchWeekResult } from "./lunch.types";

// Live rows of the whole school (RLS limits them to members). A year is a few hundred rows, so the page
// filters by week instead of asking the server for one week at a time.
export const getLunchWeeks = (schoolId: string): Promise<LunchWeek[]> =>
  executeQuery<LunchWeek[]>(
    supabase.from(LUNCH_WEEKS_TABLE).select("*").eq("school_id", schoolId).order("week_start", { ascending: true }),
  );

export const getLunchDays = (schoolId: string): Promise<LunchDay[]> =>
  executeQuery<LunchDay[]>(supabase.from(LUNCH_DAYS_TABLE).select("*").eq("school_id", schoolId));

export const getLunchItems = (schoolId: string): Promise<LunchItem[]> =>
  executeQuery<LunchItem[]>(
    supabase.from(LUNCH_ITEMS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

// Writes a copy of the week into my draft; resolves to the new week's id.
export const copyLunchWeek = async (options: CopyLunchWeekOptions): Promise<string> => {
  const { sourceWeekId, targetMonday } = options;
  const { data, error } = await supabase.rpc(LunchRpc.CopyWeek, {
    p_source: sourceWeekId,
    p_target_monday: targetMonday,
  });
  if (error) throw toDraftRpcError(error);
  return data;
};

// Copies the week into every following week up to the date; weeks that already have a menu are skipped.
export const repeatLunchWeek = async (options: RepeatLunchWeekOptions): Promise<RepeatLunchWeekResult> => {
  const { sourceWeekId, until } = options;
  const { data, error } = await supabase.rpc(LunchRpc.RepeatWeek, { p_source: sourceWeekId, p_until: until });
  if (error) throw toDraftRpcError(error);
  return toRepeatLunchWeekResult(data);
};
