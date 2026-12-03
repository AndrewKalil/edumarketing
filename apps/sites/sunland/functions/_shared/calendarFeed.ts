import { buildCalendarEntries, buildIcsCalendar, getYearRange, toCalendarDate, zonedDateToUtc } from "@edumarketing/domain";
import { createClient } from "@supabase/supabase-js";
import { camelizeKeys } from "humps";
import type { Database } from "@edumarketing/backend/types";
import type { CalendarExportEvent, CalendarExportTerm } from "@edumarketing/domain";

import { SCHOOL_SLUG } from "../../src/constants/school";
import type { FeedInput, FeedSchool } from "./calendarFeed.types";

// Reads the same published views as the website, so drafts and hidden rows cannot appear. Throws on any failure.
export const getCalendarFeed = async (input: FeedInput): Promise<string> => {
  const { env, requestUrl, now } = input;
  const client = createClient<Database, "public_api">(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
    db: { schema: "public_api" },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const schoolResult = await client
    .from("schools")
    .select("name, timezone, school_year_starts_on, school_year_ends_on")
    .eq("school_slug", SCHOOL_SLUG)
    .single();
  if (schoolResult.error) throw new Error(schoolResult.error.message);
  const school = camelizeKeys(schoolResult.data) as unknown as FeedSchool;

  const context = {
    now,
    timezone: school.timezone,
    yearStartsOn: school.schoolYearStartsOn,
    yearEndsOn: school.schoolYearEndsOn,
  };
  const yearStart = zonedDateToUtc(toCalendarDate(getYearRange(context).from), school.timezone).toISOString();

  const [termsResult, eventsResult] = await Promise.all([
    client.from("terms").select("*").eq("school_slug", SCHOOL_SLUG).eq("is_current_year", true).order("sort_order"),
    // Older rows are left in the database, so the feed stays well under the API's row limit.
    client
      .from("events")
      .select("*")
      .eq("school_slug", SCHOOL_SLUG)
      .or(`starts_at.gte.${yearStart},is_past.eq.false`)
      .order("starts_at"),
  ]);
  if (termsResult.error) throw new Error(termsResult.error.message);
  if (eventsResult.error) throw new Error(eventsResult.error.message);

  return buildIcsCalendar({
    name: school.name,
    hostname: new URL(env.VITE_SITE_URL || requestUrl).hostname,
    timezone: school.timezone,
    entries: buildCalendarEntries({
      terms: camelizeKeys(termsResult.data) as unknown as CalendarExportTerm[],
      events: camelizeKeys(eventsResult.data) as unknown as CalendarExportEvent[],
      context,
    }),
    now,
  });
};
