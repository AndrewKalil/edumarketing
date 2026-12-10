import { createElement, useMemo } from "react";

import { AddButton, BoardPage, PageLoader, RepeaterCard } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { HISTORY_ITEMS_TABLE } from "~services";

import { AboutBadges } from "../AboutBadges";
import { AboutInfoStrip } from "../AboutInfoStrip";
import { ABOUT_PAGE_COPY, HISTORY_COLUMNS, HISTORY_COPY } from "../AboutPage.constants";
import { getHistoryItemName, getNewHistoryItemValues, getHistoryItemValues } from "../AboutPage.utils";
import { useHistorySection } from "../hooks";

// History. Everything autosaves into my draft. The topbar plus adds a row.
export const HistorySection = () => {
  useSetPageTitle("History");
  const { isLoading, list, itemCount, unconfirmedCount, onAddHandler } = useHistorySection();

  const titleBadge = useMemo(
    () => createElement(AboutBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={ABOUT_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={HISTORY_COPY.addLabel} onClick={onAddHandler} />}>
      <div className="flex min-w-0 flex-col gap-5">
        <AboutInfoStrip />
        <RepeaterCard
          title={ABOUT_PAGE_COPY.historyTitle}
          description={ABOUT_PAGE_COPY.historyDescription}
          tableName={HISTORY_ITEMS_TABLE}
          rows={list.rows}
          newRowIds={list.newRowIds}
          columns={HISTORY_COLUMNS}
          copy={HISTORY_COPY}
          getRowName={getHistoryItemName}
          getInitialValues={getNewHistoryItemValues}
          getRowValues={getHistoryItemValues}
        />
      </div>
    </BoardPage>
  );
};
