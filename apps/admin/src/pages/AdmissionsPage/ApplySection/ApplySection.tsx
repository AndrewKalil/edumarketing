import { createElement, useMemo } from "react";

import { AddButton, BoardPage, PageLoader, RepeaterCard } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { ADMISSION_STEPS_TABLE, REQUIRED_DOCUMENTS_TABLE } from "~services";

import { AdmissionsBadges } from "../AdmissionsBadges";
import { AdmissionsInfoStrip } from "../AdmissionsInfoStrip";
import { ADMISSIONS_PAGE_COPY, BRING_COLUMNS, BRING_COPY, STEP_COLUMNS, STEPS_COPY } from "../AdmissionsPage.constants";
import { getNewRequiredDocumentValues, getNewStepValues, getRequiredDocumentName, getRequiredDocumentValues, getStepName, getStepValues } from "../AdmissionsPage.utils";
import { ApplicationFormCard } from "../ApplicationFormCard";
import { useApplySection } from "../hooks";

// The steps, what to bring and the application form. Everything autosaves into my draft. The topbar plus adds a step.
export const ApplySection = () => {
  useSetPageTitle("How to apply");
  const { isLoading, steps, bring, itemCount, unconfirmedCount, onAddHandler } = useApplySection();

  const titleBadge = useMemo(
    () => createElement(AdmissionsBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={ADMISSIONS_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={STEPS_COPY.addLabel} onClick={onAddHandler} />}>
      <div className="flex min-w-0 flex-col gap-5">
        <AdmissionsInfoStrip />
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
        <ApplicationFormCard />
      </div>
    </BoardPage>
  );
};
