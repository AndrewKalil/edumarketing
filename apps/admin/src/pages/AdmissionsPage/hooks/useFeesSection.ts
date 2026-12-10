import { useCallback } from "react";

import { countNeedingConfirmation, getNextSortOrder } from "~components";
import { useAutosaveRow, useCurrentSchool, useSchoolDetails } from "~hooks";
import {
  ADMISSIONS_QUERY_KEYS,
  FEES_TABLE,
  PAYMENT_METHODS_TABLE,
  getFees,
  getPaymentMethods,
} from "~services";

import { FEE_COLUMNS, PAYMENT_COLUMNS } from "../AdmissionsPage.constants";
import { getNewFeeValues, normalizeFee, normalizePaymentMethod } from "../AdmissionsPage.utils";
import { useAdmissionTable } from "./useAdmissionTable";

// Fees and how to pay, and the counts the topbar shows. The topbar plus adds a fee.
export const useFeesSection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();
  const { createRow } = useAutosaveRow();

  const fees = useAdmissionTable({
    tableName: FEES_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.fees(schoolId),
    queryFn: () => getFees(schoolId),
    normalize: normalizeFee,
  });
  const payments = useAdmissionTable({
    tableName: PAYMENT_METHODS_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.paymentMethods(schoolId),
    queryFn: () => getPaymentMethods(schoolId),
    normalize: normalizePaymentMethod,
  });

  const onAddHandler = useCallback(
    () => createRow({ tableName: FEES_TABLE, initialValues: getNewFeeValues(getNextSortOrder(fees.rows)) }),
    [createRow, fees.rows],
  );

  return {
    isLoading: fees.isLoading || payments.isLoading,
    fees,
    payments,
    itemCount: fees.rows.length + payments.rows.length,
    unconfirmedCount:
      countNeedingConfirmation({ rows: fees.rows, columns: FEE_COLUMNS, details }) +
      countNeedingConfirmation({ rows: payments.rows, columns: PAYMENT_COLUMNS, details }),
    onAddHandler,
  };
};
