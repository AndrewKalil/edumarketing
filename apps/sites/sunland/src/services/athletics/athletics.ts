import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { HONOURS_VIEW, TEAMS_VIEW } from "./athletics.constants";
import type { AthleticsViewName, PublicHonour, PublicTeam } from "./athletics.types";

const getList = <TRow>(view: AthleticsViewName): Promise<TRow[]> =>
  executeQuery<TRow[]>(supabase.from(view).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order"));

export const getTeams = (): Promise<PublicTeam[]> => getList<PublicTeam>(TEAMS_VIEW);

export const getHonours = (): Promise<PublicHonour[]> => getList<PublicHonour>(HONOURS_VIEW);
