import { createElement, useMemo } from "react";

import { AddButton, BoardPage, PageLoader, RepeaterCard } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { ABOUT_REASONS_TABLE } from "~services";

import { AboutBadges } from "../AboutBadges";
import { AboutInfoStrip } from "../AboutInfoStrip";
import { ABOUT_PAGE_COPY, REASON_COLUMNS, REASONS_COPY } from "../AboutPage.constants";
import { getReasonName, getNewReasonValues, getReasonValues } from "../AboutPage.utils";
import { useWhyUsSection } from "../hooks";

// Why us?. Everything autosaves into my draft. The topbar plus adds a row.
export const WhyUsSection = () => {
  useSetPageTitle("Why us?");
  const { isLoading, list, itemCount, unconfirmedCount, onAddHandler } = useWhyUsSection();

  const titleBadge = useMemo(
    () => createElement(AboutBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={ABOUT_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={REASONS_COPY.addLabel} onClick={onAddHandler} />}>
      <div className="flex min-w-0 flex-col gap-5">
        <AboutInfoStrip />
        <RepeaterCard
          title={ABOUT_PAGE_COPY.reasonsTitle}
          description={ABOUT_PAGE_COPY.reasonsDescription}
          tableName={ABOUT_REASONS_TABLE}
          rows={list.rows}
          newRowIds={list.newRowIds}
          columns={REASON_COLUMNS}
          copy={REASONS_COPY}
          getRowName={getReasonName}
          getInitialValues={getNewReasonValues}
          getRowValues={getReasonValues}
        />
      </div>
    </BoardPage>
  );
};
