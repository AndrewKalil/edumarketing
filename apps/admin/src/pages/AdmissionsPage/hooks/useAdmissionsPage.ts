import { countNeedingConfirmation } from "~components";
import { useCurrentSchool, useSchoolDetails } from "~hooks";
import {
  ADMISSIONS_QUERY_KEYS,
  ADMISSION_DATES_TABLE,
  ADMISSION_STEPS_TABLE,
  FEES_TABLE,
  PAYMENT_METHODS_TABLE,
  REQUIRED_DOCUMENTS_TABLE,
  getAdmissionDates,
  getAdmissionSteps,
  getFees,
  getPaymentMethods,
  getRequiredDocuments,
} from "~services";

import { BRING_COLUMNS, DATE_COLUMNS, FEE_COLUMNS, PAYMENT_COLUMNS, STEP_COLUMNS } from "../AdmissionsPage.constants";
import {
  normalizeAdmissionDate,
  normalizeAdmissionStep,
  normalizeFee,
  normalizePaymentMethod,
  normalizeRequiredDocument,
} from "../AdmissionsPage.utils";
import { useAdmissionTable } from "./useAdmissionTable";

// The five lists edited on the Admissions page, plus the counts the topbar shows.
export const useAdmissionsPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();

  const steps = useAdmissionTable({
    tableName: ADMISSION_STEPS_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.steps(schoolId),
    queryFn: () => getAdmissionSteps(schoolId),
    normalize: normalizeAdmissionStep,
  });
  const dates = useAdmissionTable({
    tableName: ADMISSION_DATES_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.dates(schoolId),
    queryFn: () => getAdmissionDates(schoolId),
    normalize: normalizeAdmissionDate,
  });
  const fees = useAdmissionTable({
    tableName: FEES_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.fees(schoolId),
    queryFn: () => getFees(schoolId),
    normalize: normalizeFee,
  });
  const bring = useAdmissionTable({
    tableName: REQUIRED_DOCUMENTS_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.requiredDocuments(schoolId),
    queryFn: () => getRequiredDocuments(schoolId),
    normalize: normalizeRequiredDocument,
  });
  const payments = useAdmissionTable({
    tableName: PAYMENT_METHODS_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.paymentMethods(schoolId),
    queryFn: () => getPaymentMethods(schoolId),
    normalize: normalizePaymentMethod,
  });

  const itemCount =
    steps.rows.length + dates.rows.length + fees.rows.length + bring.rows.length + payments.rows.length;
  const unconfirmedCount =
    countNeedingConfirmation({ rows: steps.rows, columns: STEP_COLUMNS, details }) +
    countNeedingConfirmation({ rows: dates.rows, columns: DATE_COLUMNS, details }) +
    countNeedingConfirmation({ rows: fees.rows, columns: FEE_COLUMNS, details }) +
    countNeedingConfirmation({ rows: bring.rows, columns: BRING_COLUMNS, details }) +
    countNeedingConfirmation({ rows: payments.rows, columns: PAYMENT_COLUMNS, details });

  return {
    isLoading: steps.isLoading || dates.isLoading || fees.isLoading || bring.isLoading || payments.isLoading,
    steps,
    dates,
    fees,
    bring,
    payments,
    itemCount,
    unconfirmedCount,
  };
};
