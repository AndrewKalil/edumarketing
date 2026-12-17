import { executeQuery } from "@kalortech/shared-logic";
import type { SchoolProfile } from "@edumarketing/domain";

import { supabase } from "~integrations/supabase";

import { SCHOOL_PROFILES_TABLE } from "./schoolProfile.constants";

export const getSchoolProfile = (schoolId: string): Promise<SchoolProfile | null> =>
  executeQuery<SchoolProfile | null>(
    supabase.from(SCHOOL_PROFILES_TABLE).select("school_id, admissions_year_label, phone, email, office_hours, address, bank_name, bank_code, bank_branch, bank_branch_code, bank_account_name, bank_account_number, business_office_hours, business_office_email, show_athletics_requirements, athletics_requirements_md, parent_portal_url, teacher_portal_url").eq("school_id", schoolId).maybeSingle(),
  );
