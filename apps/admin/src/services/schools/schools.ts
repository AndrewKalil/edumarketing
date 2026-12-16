import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { SCHOOLS_TABLE } from "./schools.constants";
import { toSchool } from "./schools.utils";
import type { School, SchoolRow, SchoolSummary } from "./schools.types";

const SCHOOL_SUMMARY_COLUMNS = "id, slug, name, short_name, is_active";

const SCHOOL_COLUMNS = `${SCHOOL_SUMMARY_COLUMNS}, plan, timezone, school_branding(brand_primary, brand_accent, theme_tokens, theme_overrides, wordmark_line1, wordmark_line2, crest:media!crest_media_id(path)), school_domains(hostname, is_primary)`;

// Platform admins only get a full list back; for everyone else RLS limits it to their schools.
export const getAllSchools = (): Promise<SchoolSummary[]> =>
  executeQuery<SchoolSummary[]>(
    supabase.from(SCHOOLS_TABLE).select(SCHOOL_SUMMARY_COLUMNS).order("name"),
  );

// Not camelized by executeQuery: that is deep and would rename the "--color-*" keys of the theme columns.
export const getSchoolBySlug = async (schoolSlug: string): Promise<School | null> => {
  const row = await executeQuery<SchoolRow | null>(
    supabase
      .from(SCHOOLS_TABLE)
      .select(SCHOOL_COLUMNS)
      .eq("slug", schoolSlug)
      .maybeSingle(),
    { camelize: false },
  );
  return row ? toSchool(row) : null;
};
