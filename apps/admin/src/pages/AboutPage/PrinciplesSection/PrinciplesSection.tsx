import { createElement, useMemo } from "react";

import { AddButton, BoardPage, PageLoader, RepeaterCard } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";
import { PRINCIPLES_TABLE } from "~services";

import { AboutBadges } from "../AboutBadges";
import { AboutInfoStrip } from "../AboutInfoStrip";
import { ABOUT_PAGE_COPY, PRINCIPLE_COLUMNS, PRINCIPLES_COPY } from "../AboutPage.constants";
import { getPrincipleName, getNewPrincipleValues, getPrincipleValues } from "../AboutPage.utils";
import { usePrinciplesSection } from "../hooks";

// Principles. Everything autosaves into my draft. The topbar plus adds a row.
export const PrinciplesSection = () => {
  useSetPageTitle("Principles");
  const { isLoading, list, itemCount, unconfirmedCount, onAddHandler } = usePrinciplesSection();

  const titleBadge = useMemo(
    () => createElement(AboutBadges, { itemCount, unconfirmedCount }),
    [itemCount, unconfirmedCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={ABOUT_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={PRINCIPLES_COPY.addLabel} onClick={onAddHandler} />}>
      <div className="flex min-w-0 flex-col gap-5">
        <AboutInfoStrip />
        <RepeaterCard
          title={ABOUT_PAGE_COPY.principlesTitle}
          description={ABOUT_PAGE_COPY.principlesDescription}
          footer={
            <p className="m-0 text-sm text-[color:var(--color-muted)]">{ABOUT_PAGE_COPY.principlesNote}</p>
          }
          tableName={PRINCIPLES_TABLE}
          rows={list.rows}
          newRowIds={list.newRowIds}
          columns={PRINCIPLE_COLUMNS}
          copy={PRINCIPLES_COPY}
          getRowName={getPrincipleName}
          getInitialValues={getNewPrincipleValues}
          getRowValues={getPrincipleValues}
        />
      </div>
    </BoardPage>
  );
};
