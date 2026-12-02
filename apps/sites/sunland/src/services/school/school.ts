import { executeQuery } from "@kalortech/shared-logic";
import { camelizeKeys } from "humps";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { SCHOOLS_VIEW } from "./school.constants";
import type { School, SchoolRow } from "./school.types";

// The theme maps are taken out before camelizing, so their CSS variable keys are not rewritten.
export const getSchool = async (): Promise<School> => {
  const row = await executeQuery<SchoolRow | null>(
    supabase.from(SCHOOLS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).maybeSingle(),
    { camelize: false },
  );
  if (!row) throw new Error(`No active school with the slug "${SCHOOL_SLUG}" in public_api.schools.`);
  const { theme_tokens: themeTokens, theme_overrides: themeOverrides, ...columns } = row;
  return {
    ...(camelizeKeys(columns) as unknown as School),
    themeTokens: themeTokens ?? {},
    themeOverrides: themeOverrides ?? {},
  };
};
