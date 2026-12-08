import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { TIMETABLE_SCHEDULES_TABLE, TIMETABLE_SLOTS_TABLE } from "./academics.constants";
import type { TimetableSchedule, TimetableSlot } from "./academics.types";

// Every live row of the school, archived included. The page hides the archived ones.
export const getTimetableSchedules = (schoolId: string): Promise<TimetableSchedule[]> =>
  executeQuery<TimetableSchedule[]>(
    supabase
      .from(TIMETABLE_SCHEDULES_TABLE)
      .select("*")
      .eq("school_id", schoolId)
      .order("sort_order", { ascending: true }),
  );

export const getTimetableSlots = (schoolId: string): Promise<TimetableSlot[]> =>
  executeQuery<TimetableSlot[]>(
    supabase
      .from(TIMETABLE_SLOTS_TABLE)
      .select("*")
      .eq("school_id", schoolId)
      .order("sort_order", { ascending: true }),
  );
