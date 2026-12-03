import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import {
  ADMISSION_DATES_TABLE,
  ADMISSION_STEPS_TABLE,
  FEES_TABLE,
  PAYMENT_METHODS_TABLE,
  REQUIRED_DOCUMENTS_TABLE,
} from "./admissions.constants";
import type { AdmissionDate, AdmissionStep, Fee, PaymentMethod, RequiredDocument } from "./admissions.types";

// Every live row of the school, archived included. The page hides the archived ones.
export const getAdmissionSteps = (schoolId: string): Promise<AdmissionStep[]> =>
  executeQuery<AdmissionStep[]>(
    supabase.from(ADMISSION_STEPS_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getAdmissionDates = (schoolId: string): Promise<AdmissionDate[]> =>
  executeQuery<AdmissionDate[]>(
    supabase.from(ADMISSION_DATES_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getFees = (schoolId: string): Promise<Fee[]> =>
  executeQuery<Fee[]>(
    supabase.from(FEES_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getRequiredDocuments = (schoolId: string): Promise<RequiredDocument[]> =>
  executeQuery<RequiredDocument[]>(
    supabase
      .from(REQUIRED_DOCUMENTS_TABLE)
      .select("*")
      .eq("school_id", schoolId)
      .order("sort_order", { ascending: true }),
  );

export const getPaymentMethods = (schoolId: string): Promise<PaymentMethod[]> =>
  executeQuery<PaymentMethod[]>(
    supabase
      .from(PAYMENT_METHODS_TABLE)
      .select("*")
      .eq("school_id", schoolId)
      .order("sort_order", { ascending: true }),
  );
