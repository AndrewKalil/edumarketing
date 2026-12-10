import { createElement, useMemo } from "react";

import { AddButton, BoardPage, PageLoader, RepeaterCard } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { FEES_TABLE, PAYMENT_METHODS_TABLE } from "~services";

import { AdmissionsBadges } from "../AdmissionsBadges";
import { AdmissionsInfoStrip } from "../AdmissionsInfoStrip";
import { ADMISSIONS_PAGE_COPY, FEE_COLUMNS, FEES_COPY, PAYMENT_COLUMNS, PAYMENTS_COPY } from "../AdmissionsPage.constants";
import { getFeeName, getFeeValues, getNewFeeValues, getNewPaymentMethodValues, getPaymentMethodName, getPaymentMethodValues } from "../AdmissionsPage.utils";
import { useFeesSection } from "../hooks";

// The fees and how to pay. Everything autosaves into my draft. The topbar plus adds a fee.
export const FeesSection = () => {
  useSetPageTitle("Fees & payment");
  const { isLoading, fees, payments, itemCount, unconfirmedCount, onAddHandler } = useFeesSection();

  const titleBadge = useMemo(
    () => createElement(AdmissionsBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={ADMISSIONS_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={FEES_COPY.addLabel} onClick={onAddHandler} />}>
      <div className="flex min-w-0 flex-col gap-5">
        <AdmissionsInfoStrip />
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
        <RepeaterCard
          title={ADMISSIONS_PAGE_COPY.paymentsTitle}
          description={ADMISSIONS_PAGE_COPY.paymentsDescription}
          tableName={PAYMENT_METHODS_TABLE}
          rows={payments.rows}
          newRowIds={payments.newRowIds}
          columns={PAYMENT_COLUMNS}
          copy={PAYMENTS_COPY}
          getRowName={getPaymentMethodName}
          getInitialValues={getNewPaymentMethodValues}
          getRowValues={getPaymentMethodValues}
        />
      </div>
    </BoardPage>
  );
};
