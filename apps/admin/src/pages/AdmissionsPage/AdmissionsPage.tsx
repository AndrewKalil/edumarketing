import { createElement, useMemo } from "react";
import { Spin } from "antd";

import { BoardPage, RepeaterCard } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { ADMISSION_DATES_TABLE, ADMISSION_STEPS_TABLE, FEES_TABLE, REQUIRED_DOCUMENTS_TABLE } from "~services";

import { AdmissionsBadges } from "./AdmissionsBadges";
import { AdmissionsInfoStrip } from "./AdmissionsInfoStrip";
import {
  ADMISSIONS_PAGE_COPY,
  BRING_COLUMNS,
  BRING_COPY,
  DATES_COPY,
  DATE_COLUMNS,
  FEES_COPY,
  FEE_COLUMNS,
  STEPS_COPY,
  STEP_COLUMNS,
} from "./AdmissionsPage.constants";
import {
  getDateName,
  getDateValues,
  getFeeName,
  getFeeValues,
  getNewDateValues,
  getNewFeeValues,
  getNewRequiredDocumentValues,
  getNewStepValues,
  getRequiredDocumentName,
  getRequiredDocumentValues,
  getStepName,
  getStepValues,
} from "./AdmissionsPage.utils";
import { ApplicationFormCard } from "./ApplicationFormCard";
import { useAdmissionsPage } from "./hooks";

// The four lists and the application form behind the website's Admissions page. Everything autosaves into my draft.
export const AdmissionsPage = () => {
  useSetPageTitle(ADMISSIONS_PAGE_COPY.title);
  const { isLoading, steps, dates, fees, bring, itemCount, unconfirmedCount } = useAdmissionsPage();

  const titleBadge = useMemo(
    () => createElement(AdmissionsBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <Spin aria-label={ADMISSIONS_PAGE_COPY.loading} />;

  return (
    <BoardPage description={ADMISSIONS_PAGE_COPY.description}>
      <div className="flex flex-col gap-5">
        <AdmissionsInfoStrip />
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex min-w-0 flex-col gap-5">
            <RepeaterCard
              title={ADMISSIONS_PAGE_COPY.stepsTitle}
              description={ADMISSIONS_PAGE_COPY.stepsDescription}
              tableName={ADMISSION_STEPS_TABLE}
              rows={steps.rows}
              newRowIds={steps.newRowIds}
              columns={STEP_COLUMNS}
              copy={STEPS_COPY}
              isNumbered
              getRowName={getStepName}
              getInitialValues={getNewStepValues}
              getRowValues={getStepValues}
            />
            <RepeaterCard
              title={ADMISSIONS_PAGE_COPY.bringTitle}
              description={ADMISSIONS_PAGE_COPY.bringDescription}
              tableName={REQUIRED_DOCUMENTS_TABLE}
              rows={bring.rows}
              newRowIds={bring.newRowIds}
              columns={BRING_COLUMNS}
              copy={BRING_COPY}
              getRowName={getRequiredDocumentName}
              getInitialValues={getNewRequiredDocumentValues}
              getRowValues={getRequiredDocumentValues}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-5">
            <ApplicationFormCard />
            <RepeaterCard
              title={ADMISSIONS_PAGE_COPY.datesTitle}
              description={ADMISSIONS_PAGE_COPY.datesDescription}
              tableName={ADMISSION_DATES_TABLE}
              rows={dates.rows}
              newRowIds={dates.newRowIds}
              columns={DATE_COLUMNS}
              copy={DATES_COPY}
              getRowName={getDateName}
              getInitialValues={getNewDateValues}
              getRowValues={getDateValues}
            />
            <RepeaterCard
              title={ADMISSIONS_PAGE_COPY.feesTitle}
              description={ADMISSIONS_PAGE_COPY.feesDescription}
              tableName={FEES_TABLE}
              rows={fees.rows}
              newRowIds={fees.newRowIds}
              columns={FEE_COLUMNS}
              copy={FEES_COPY}
              getRowName={getFeeName}
              getInitialValues={getNewFeeValues}
              getRowValues={getFeeValues}
            />
          </div>
        </div>
      </div>
    </BoardPage>
  );
};
