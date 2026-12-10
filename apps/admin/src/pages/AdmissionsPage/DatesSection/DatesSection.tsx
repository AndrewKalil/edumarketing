import { createElement, useMemo } from "react";

import { AddButton, BoardPage, PageLoader, RepeaterCard } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { ADMISSION_DATES_TABLE } from "~services";

import { AdmissionsBadges } from "../AdmissionsBadges";
import { AdmissionsInfoStrip } from "../AdmissionsInfoStrip";
import { ADMISSIONS_PAGE_COPY, DATE_COLUMNS, DATES_COPY } from "../AdmissionsPage.constants";
import { getDateName, getDateValues, getNewDateValues } from "../AdmissionsPage.utils";
import { useDatesSection } from "../hooks";

// The key dates. Everything autosaves into my draft. The topbar plus adds a date.
export const DatesSection = () => {
  useSetPageTitle("Key dates");
  const { isLoading, dates, itemCount, unconfirmedCount, onAddHandler } = useDatesSection();

  const titleBadge = useMemo(
    () => createElement(AdmissionsBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={ADMISSIONS_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={DATES_COPY.addLabel} onClick={onAddHandler} />}>
      <div className="flex min-w-0 flex-col gap-5">
        <AdmissionsInfoStrip />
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
      </div>
    </BoardPage>
  );
};
