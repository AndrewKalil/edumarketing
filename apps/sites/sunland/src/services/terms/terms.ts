import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { TERMS_VIEW } from "./terms.constants";
import type { Term } from "./terms.types";

export const getCurrentYearTerms = (): Promise<Term[]> =>
  executeQuery<Term[]>(
    supabase.from(TERMS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).eq("is_current_year", true).order("sort_order"),
  );
