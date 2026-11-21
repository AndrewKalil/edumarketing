import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { UNIFORM_GROUPS_TABLE, UNIFORM_OPTIONS_TABLE } from "./uniforms.constants";
import type { UniformGroup, UniformOption } from "./uniforms.types";

// Every live group of the school, archived included. The page hides the archived ones.
export const getUniformGroups = (schoolId: string): Promise<UniformGroup[]> =>
  executeQuery<UniformGroup[]>(
    supabase.from(UNIFORM_GROUPS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getUniformOptions = (schoolId: string): Promise<UniformOption[]> =>
  executeQuery<UniformOption[]>(
    supabase.from(UNIFORM_OPTIONS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
