import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { DOCUMENTS_VIEW } from "./documents.constants";
import type { SchoolDocument } from "./documents.types";

export const getDocuments = (): Promise<SchoolDocument[]> =>
  executeQuery<SchoolDocument[]>(
    supabase.from(DOCUMENTS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order").order("name"),
  );
