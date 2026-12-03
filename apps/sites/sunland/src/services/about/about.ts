import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { ABOUT_REASONS_VIEW, HISTORY_ITEMS_VIEW, PRINCIPLES_VIEW } from "./about.constants";
import type { AboutText, AboutListView, HistoryItem } from "./about.types";

const getList = <TRow>(view: AboutListView): Promise<TRow[]> =>
  executeQuery<TRow[]>(supabase.from(view).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order"));

export const getAboutReasons = (): Promise<AboutText[]> => getList<AboutText>(ABOUT_REASONS_VIEW);

export const getHistoryItems = (): Promise<HistoryItem[]> => getList<HistoryItem>(HISTORY_ITEMS_VIEW);

export const getPrinciples = (): Promise<AboutText[]> => getList<AboutText>(PRINCIPLES_VIEW);
