import { useCallback } from "react";

import { countNeedingConfirmation, getNextSortOrder } from "~components";
import { useAutosaveRow, useCurrentSchool, useSchoolDetails } from "~hooks";
import {
  ADMISSIONS_QUERY_KEYS,
  ADMISSION_STEPS_TABLE,
  REQUIRED_DOCUMENTS_TABLE,
  getAdmissionSteps,
  getRequiredDocuments,
} from "~services";

import { BRING_COLUMNS, STEP_COLUMNS } from "../AdmissionsPage.constants";
import { getNewStepValues, normalizeAdmissionStep, normalizeRequiredDocument } from "../AdmissionsPage.utils";
import { useAdmissionTable } from "./useAdmissionTable";

// How to apply: the steps, what to bring, and the counts the topbar shows. The topbar plus adds a step.
export const useApplySection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();
  const { createRow } = useAutosaveRow();

  const steps = useAdmissionTable({
    tableName: ADMISSION_STEPS_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.steps(schoolId),
    queryFn: () => getAdmissionSteps(schoolId),
    normalize: normalizeAdmissionStep,
  });
  const bring = useAdmissionTable({
    tableName: REQUIRED_DOCUMENTS_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.requiredDocuments(schoolId),
    queryFn: () => getRequiredDocuments(schoolId),
    normalize: normalizeRequiredDocument,
  });

  const onAddHandler = useCallback(
    () => createRow({ tableName: ADMISSION_STEPS_TABLE, initialValues: getNewStepValues(getNextSortOrder(steps.rows)) }),
    [createRow, steps.rows],
  );

  return {
    isLoading: steps.isLoading || bring.isLoading,
    steps,
    bring,
    itemCount: steps.rows.length + bring.rows.length,
    unconfirmedCount:
      countNeedingConfirmation({ rows: steps.rows, columns: STEP_COLUMNS, details }) +
      countNeedingConfirmation({ rows: bring.rows, columns: BRING_COLUMNS, details }),
    onAddHandler,
  };
};
