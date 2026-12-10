import { createElement, useMemo } from "react";
import { Tag } from "antd";

import { AddButton, BoardPage, PageLoader } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { ATHLETICS_PAGE_COPY } from "../AthleticsPage.constants";
import { HonoursCard } from "../HonoursCard";
import { useAthleticsHonours } from "../hooks";

// The honours behind the website's Athletics page, listed by year, newest first. Everything autosaves into my draft.
// The topbar's plus adds an honour.
export const HonoursSection = () => {
  useSetPageTitle(ATHLETICS_PAGE_COPY.honoursTitle);
  const { isLoading, honourGroups, honourCount, onAddHonourHandler, onReorderHonoursHandler, onArchiveHonourHandler } =
    useAthleticsHonours();

  const countBadge = useMemo(() => createElement(Tag, null, honourCount), [honourCount]);
  useSetTitleBadge(countBadge);

  if (isLoading) return <PageLoader label={ATHLETICS_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={ATHLETICS_PAGE_COPY.addHonour} onClick={onAddHonourHandler} />}>
      <HonoursCard
        groups={honourGroups}
        onAdd={onAddHonourHandler}
        onReorder={onReorderHonoursHandler}
        onArchive={onArchiveHonourHandler}
      />
    </BoardPage>
  );
};
