import { createElement, useMemo } from "react";
import { Tabs } from "antd";

import { BoardPage, RepeaterCard, PageLoader } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { ABOUT_REASONS_TABLE, HISTORY_ITEMS_TABLE, PRINCIPLES_TABLE } from "~services";

import { AboutBadges } from "./AboutBadges";
import { AboutInfoStrip } from "./AboutInfoStrip";
import {
  ABOUT_PAGE_COPY,
  AboutTab,
  HISTORY_COLUMNS,
  HISTORY_COPY,
  PRINCIPLES_COPY,
  PRINCIPLE_COLUMNS,
  REASONS_COPY,
  REASON_COLUMNS,
} from "./AboutPage.constants";
import styles from "./AboutPage.module.scss";
import {
  getHistoryItemName,
  getHistoryItemValues,
  getNewHistoryItemValues,
  getNewPrincipleValues,
  getNewReasonValues,
  getPrincipleName,
  getPrincipleValues,
  getReasonName,
  getReasonValues,
} from "./AboutPage.utils";
import { AboutTabLabel } from "./AboutTabLabel";
import { useAboutPage, useAboutTab } from "./hooks";

// The three lists behind the website's About page, one tab each. Everything autosaves into my draft.
export const AboutPage = () => {
  useSetPageTitle(ABOUT_PAGE_COPY.title);
  const { isLoading, reasons, history, principles, itemCount, unconfirmedCount, unconfirmedByTab } = useAboutPage();
  const { activeTab, onTabChangeHandler } = useAboutTab();

  const titleBadge = useMemo(
    () => createElement(AboutBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={ABOUT_PAGE_COPY.loading} />;

  return (
    <BoardPage description={ABOUT_PAGE_COPY.description}>
      <div className="flex flex-col gap-5">
        <AboutInfoStrip />
        <Tabs
          className={styles.tabs}
          activeKey={activeTab}
          onChange={onTabChangeHandler}
          items={[
            {
              key: AboutTab.Reasons,
              label: (
                <AboutTabLabel
                  label={ABOUT_PAGE_COPY.tabReasons}
                  unconfirmedCount={unconfirmedByTab[AboutTab.Reasons]}
                />
              ),
              children: (
                <RepeaterCard
                  title={ABOUT_PAGE_COPY.reasonsTitle}
                  description={ABOUT_PAGE_COPY.reasonsDescription}
                  tableName={ABOUT_REASONS_TABLE}
                  rows={reasons.rows}
                  newRowIds={reasons.newRowIds}
                  columns={REASON_COLUMNS}
                  copy={REASONS_COPY}
                  getRowName={getReasonName}
                  getInitialValues={getNewReasonValues}
                  getRowValues={getReasonValues}
                />
              ),
            },
            {
              key: AboutTab.History,
              label: (
                <AboutTabLabel
                  label={ABOUT_PAGE_COPY.tabHistory}
                  unconfirmedCount={unconfirmedByTab[AboutTab.History]}
                />
              ),
              children: (
                <RepeaterCard
                  title={ABOUT_PAGE_COPY.historyTitle}
                  description={ABOUT_PAGE_COPY.historyDescription}
                  tableName={HISTORY_ITEMS_TABLE}
                  rows={history.rows}
                  newRowIds={history.newRowIds}
                  columns={HISTORY_COLUMNS}
                  copy={HISTORY_COPY}
                  getRowName={getHistoryItemName}
                  getInitialValues={getNewHistoryItemValues}
                  getRowValues={getHistoryItemValues}
                />
              ),
            },
            {
              key: AboutTab.Principles,
              label: (
                <AboutTabLabel
                  label={ABOUT_PAGE_COPY.tabPrinciples}
                  unconfirmedCount={unconfirmedByTab[AboutTab.Principles]}
                />
              ),
              children: (
                <RepeaterCard
                  title={ABOUT_PAGE_COPY.principlesTitle}
                  description={ABOUT_PAGE_COPY.principlesDescription}
                  footer={
                    <p className="m-0 text-sm text-[color:var(--color-muted)]">{ABOUT_PAGE_COPY.principlesNote}</p>
                  }
                  tableName={PRINCIPLES_TABLE}
                  rows={principles.rows}
                  newRowIds={principles.newRowIds}
                  columns={PRINCIPLE_COLUMNS}
                  copy={PRINCIPLES_COPY}
                  getRowName={getPrincipleName}
                  getInitialValues={getNewPrincipleValues}
                  getRowValues={getPrincipleValues}
                />
              ),
            },
          ]}
        />
      </div>
    </BoardPage>
  );
};
