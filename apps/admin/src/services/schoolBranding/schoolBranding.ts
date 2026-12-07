import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { SCHOOL_BRANDING_TABLE } from "./schoolBranding.constants";
import type { SchoolBrandColours, SchoolBrandColoursRow } from "./schoolBranding.types";

// Not camelized by executeQuery: that is deep and would rename the "--color-*" keys of theme_overrides.
export const getSchoolBrandColours = async (schoolId: string): Promise<SchoolBrandColours | null> => {
  const row = await executeQuery<SchoolBrandColoursRow | null>(
    supabase
      .from(SCHOOL_BRANDING_TABLE)
      .select("school_id, brand_primary, brand_accent, theme_overrides, crest_media_id")
      .eq("school_id", schoolId)
      .maybeSingle(),
    { camelize: false },
  );
  if (!row) return null;
  return {
    schoolId: row.school_id,
    brandPrimary: row.brand_primary,
    brandAccent: row.brand_accent,
    themeOverrides: row.theme_overrides,
    crestMediaId: row.crest_media_id,
  };
};
