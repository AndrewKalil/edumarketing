import { DocumentType } from "@edumarketing/domain";

import { ADMISSIONS_COPY } from "~constants/copy/admissions";
import { getAdmissionDates, getAdmissionSteps, getDocuments, getFees, getRequiredDocuments } from "~services";
import { findCurrentDocument } from "~utils";

import type { AdmissionsData, AdmissionsView } from "./AdmissionsPage.types";

export const getAdmissionsPageData = async (): Promise<AdmissionsData> => {
  const [steps, dates, fees, requiredDocuments, documents] = await Promise.all([
    getAdmissionSteps(),
    getAdmissionDates(),
    getFees(),
    getRequiredDocuments(),
    getDocuments(),
  ]);
  return { steps, dates, fees, requiredDocuments, documents };
};

export const getAdmissionsView = (data: AdmissionsData | undefined): AdmissionsView => ({
  steps: data?.steps ?? [],
  dates: data?.dates ?? [],
  fees: data?.fees ?? [],
  requiredDocuments: data?.requiredDocuments ?? [],
  applicationForm: findCurrentDocument(data?.documents ?? [], DocumentType.ApplicationForm),
});

export const getAdmissionsLede = (yearLabel: string | null): string =>
  yearLabel
    ? `${ADMISSIONS_COPY.lede} ${ADMISSIONS_COPY.opensPrefix} ${yearLabel} ${ADMISSIONS_COPY.opensSuffix}`
    : ADMISSIONS_COPY.lede;
