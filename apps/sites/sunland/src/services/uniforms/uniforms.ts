import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { UNIFORM_GROUPS_VIEW, UNIFORM_OPTIONS_VIEW } from "./uniforms.constants";
import type { UniformGroup, UniformGroupRow, UniformOption } from "./uniforms.types";

export const getUniformGroups = async (): Promise<UniformGroup[]> => {
  const [groups, options] = await Promise.all([
    executeQuery<UniformGroupRow[]>(
      supabase.from(UNIFORM_GROUPS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order"),
    ),
    executeQuery<UniformOption[]>(
      supabase.from(UNIFORM_OPTIONS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order"),
    ),
  ]);
  return groups.map((group) => ({ ...group, options: options.filter((option) => option.groupId === group.id) }));
};
