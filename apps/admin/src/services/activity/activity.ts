import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import {
  ACTIVITY_MEMBERS_TABLE,
  ACTIVITY_PAGE_SIZE,
  ACTIVITY_PROFILES_TABLE,
  ACTIVITY_TABLE,
  ACTIVITY_TITLE_COLUMNS,
} from "./activity.constants";
import { getActivityRangeBounds } from "./activity.utils";
import type {
  ActivityEntry,
  ActivityFeedEntry,
  ActivityPage,
  ActivityPerson,
  GetActivityPageOptions,
} from "./activity.types";

const FEED_COLUMNS = "id, user_id, section, action, summary, table_name, row_id, created_at";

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

const getProfileNames = async (userIds: string[]): Promise<Record<string, string>> => {
  if (userIds.length === 0) return {};
  const rows = await executeQuery<{ userId: string; fullName: string | null; email: string }[]>(
    supabase.from(ACTIVITY_PROFILES_TABLE).select("user_id, full_name, email").in("user_id", userIds),
  );
  return Object.fromEntries(rows.map((row) => [row.userId, row.fullName?.trim() || row.email]));
};

type TitleTable = keyof typeof ACTIVITY_TITLE_COLUMNS;

const isTitleTable = (tableName: string): tableName is TitleTable => tableName in ACTIVITY_TITLE_COLUMNS;

const getTitlesForTable = async (options: { tableName: TitleTable; rowIds: string[] }): Promise<[string, string][]> => {
  const { tableName, rowIds } = options;
  const column = ACTIVITY_TITLE_COLUMNS[tableName];
  const { data, error } = await supabase.from(tableName).select(`id, ${column}`).in("id", rowIds);
  if (error) throw new Error(error.message);
  // Rows come back as { id, <column> }; a deleted row simply is not returned and gets the fallback wording.
  const rows = data as unknown as Record<string, string | null>[];
  return rows.flatMap((row) => {
    const title = row[column]?.trim();
    return title ? [[`${tableName}:${row.id}`, title] as [string, string]] : [];
  });
};

// One batched query per table for the rows on this page.
const getRowTitles = async (entries: ActivityFeedEntry[]): Promise<Record<string, string>> => {
  const idsByTable = new Map<TitleTable, Set<string>>();
  entries.forEach((entry) => {
    if (!entry.rowId || !isTitleTable(entry.tableName)) return;
    idsByTable.set(entry.tableName, (idsByTable.get(entry.tableName) ?? new Set<string>()).add(entry.rowId));
  });
  const pairs = await Promise.all(
    [...idsByTable].map(([tableName, rowIds]) => getTitlesForTable({ tableName, rowIds: [...rowIds] })),
  );
  return Object.fromEntries(pairs.flat());
};

// Newest first, keyset-paged by id. RLS already limits which sections the viewer sees.
export const getActivityPage = async (options: GetActivityPageOptions): Promise<ActivityPage> => {
  const { schoolId, timezone, filters, cursor } = options;
  const { section, userId } = filters;
  const { from, to } = getActivityRangeBounds({ filters, timezone });

  let query = supabase.from(ACTIVITY_TABLE).select(FEED_COLUMNS).eq("school_id", schoolId);
  if (section) query = query.eq("section", section);
  if (userId) query = query.eq("user_id", userId);
  if (from) query = query.gte("created_at", from);
  if (to) query = query.lt("created_at", to);
  if (cursor !== null) query = query.lt("id", cursor);

  const rows = await executeQuery<ActivityFeedEntry[]>(
    query.order("id", { ascending: false }).limit(ACTIVITY_PAGE_SIZE + 1),
  );
  const hasMore = rows.length > ACTIVITY_PAGE_SIZE;
  const entries = hasMore ? rows.slice(0, ACTIVITY_PAGE_SIZE) : rows;
  const userIds = [...new Set(entries.flatMap((entry) => (entry.userId ? [entry.userId] : [])))];
  const [actorNames, titles] = await Promise.all([getProfileNames(userIds), getRowTitles(entries)]);

  return {
    entries,
    actorNames,
    titles,
    nextCursor: hasMore ? (entries[entries.length - 1]?.id ?? null) : null,
  };
};

// Everyone who has been a member of the school: the options of the Person filter.
export const getActivityPeople = async (schoolId: string): Promise<ActivityPerson[]> => {
  const members = await executeQuery<{ userId: string }[]>(
    supabase.from(ACTIVITY_MEMBERS_TABLE).select("user_id").eq("school_id", schoolId),
  );
  const names = await getProfileNames(members.map((member) => member.userId));
  return Object.entries(names)
    .map(([userId, name]) => ({ userId, name }))
    .sort((first, second) => first.name.localeCompare(second.name));
};
