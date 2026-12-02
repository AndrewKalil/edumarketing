import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { PEOPLE_VIEW } from "./people.constants";
import type { Person } from "./people.types";

export const getPeople = (): Promise<Person[]> =>
  executeQuery<Person[]>(
    supabase.from(PEOPLE_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order").order("full_name"),
  );
