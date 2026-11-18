import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { SCHOOLS_TABLE } from "./schools.constants";
import type { School, SchoolSummary } from "./schools.types";

const SCHOOL_SUMMARY_COLUMNS = "id, slug, name, short_name, is_active";

const SCHOOL_COLUMNS = `${SCHOOL_SUMMARY_COLUMNS}, plan, timezone, school_branding(brand_primary, brand_accent, theme_tokens, wordmark_line1, wordmark_line2)`;

// Platform admins only get a full list back; for everyone else RLS limits it to their schools.
export const getAllSchools = (): Promise<SchoolSummary[]> =>
  executeQuery<SchoolSummary[]>(
    supabase.from(SCHOOLS_TABLE).select(SCHOOL_SUMMARY_COLUMNS).order("name"),
  );

export const getSchoolBySlug = (schoolSlug: string): Promise<School | null> =>
  executeQuery<School | null>(
    supabase
      .from(SCHOOLS_TABLE)
      .select(SCHOOL_COLUMNS)
      .eq("slug", schoolSlug)
      .maybeSingle(),
  );
