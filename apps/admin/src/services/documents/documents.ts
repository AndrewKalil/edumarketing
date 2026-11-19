import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { DOCUMENTS_TABLE } from "./documents.constants";
import type { SchoolDocument } from "./documents.types";

export const getDocuments = (schoolId: string): Promise<SchoolDocument[]> =>
  executeQuery<SchoolDocument[]>(
    supabase.from(DOCUMENTS_TABLE).select("*").eq("school_id", schoolId).order("name"),
  );
