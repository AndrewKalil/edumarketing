import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import {
  ADMISSION_DATES_VIEW,
  ADMISSION_STEPS_VIEW,
  FEES_VIEW,
  PAYMENT_METHODS_VIEW,
  REQUIRED_DOCUMENTS_VIEW,
} from "./admissions.constants";
import type {
  AdmissionDate,
  AdmissionStep,
  AdmissionsViewName,
  Fee,
  PaymentMethod,
  RequiredDocument,
} from "./admissions.types";

const getList = <TRow>(view: AdmissionsViewName): Promise<TRow[]> =>
  executeQuery<TRow[]>(supabase.from(view).select("*").eq("school_slug", SCHOOL_SLUG).order("sort_order"));

export const getAdmissionSteps = (): Promise<AdmissionStep[]> => getList<AdmissionStep>(ADMISSION_STEPS_VIEW);

export const getAdmissionDates = (): Promise<AdmissionDate[]> => getList<AdmissionDate>(ADMISSION_DATES_VIEW);

export const getFees = (): Promise<Fee[]> => getList<Fee>(FEES_VIEW);

export const getRequiredDocuments = (): Promise<RequiredDocument[]> => getList<RequiredDocument>(REQUIRED_DOCUMENTS_VIEW);

export const getPaymentMethods = (): Promise<PaymentMethod[]> => getList<PaymentMethod>(PAYMENT_METHODS_VIEW);
