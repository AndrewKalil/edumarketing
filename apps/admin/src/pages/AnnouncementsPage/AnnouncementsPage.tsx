import { createElement, useMemo } from "react";

import { AddButton, AnnouncementComposer, PageLoader } from "~components";
import { useSetPageTitle, useSetTitleBadge, useSetTopBarActions } from "~hooks";

import {
  ANNOUNCEMENT_FILTER_OPTIONS,
  ANNOUNCEMENTS_PAGE_COPY,
  COUNT_BADGE_CLASS,
  POST_COLUMN_CLASS,
} from "./AnnouncementsPage.constants";
import { useAnnouncementsPage } from "./AnnouncementsPage.hooks";
import { PostCard } from "./PostCard";
import { PostFilters } from "./PostFilters";
import { PostPrompt } from "./PostPrompt";

// Announcements as posts, the way families see them: a prompt bar, filter chips, then one centred column of cards.
export const AnnouncementsPage = () => {
  useSetPageTitle(ANNOUNCEMENTS_PAGE_COPY.title);
  const {
    filter,
    filteredEntries,
    allCount,
    documentNames,
    currentWelcome,
    isLoading,
    timezone,
    composerId,
    onFilterChangeHandler,
    onCreateHandler,
    onOpenHandler,
    onComposerCloseHandler,
  } = useAnnouncementsPage();

  // createElement (not JSX) so the count badge can be built in a memo; the count is a primitive dependency.
  const countBadge = useMemo(() => createElement("span", { className: COUNT_BADGE_CLASS }, allCount), [allCount]);
  const primaryAction = useMemo(
    () => createElement(AddButton, { label: ANNOUNCEMENTS_PAGE_COPY.create, onClick: onCreateHandler }),
    [onCreateHandler],
  );
  useSetTitleBadge(countBadge);
  useSetTopBarActions(primaryAction);

  if (isLoading) return <PageLoader label={ANNOUNCEMENTS_PAGE_COPY.loading} />;

  return (
    <div className="rounded-[var(--radius-sheet)] bg-[color:var(--color-white)] px-4 py-6 md:px-6">
      <div className={POST_COLUMN_CLASS}>
        <PostPrompt onOpen={onCreateHandler} />
        <PostFilters options={ANNOUNCEMENT_FILTER_OPTIONS} value={filter} onChange={onFilterChangeHandler} />
        {filteredEntries.length === 0 && (
          <p className="m-0 py-8 text-center text-sm text-[color:var(--color-muted)]">
            {ANNOUNCEMENTS_PAGE_COPY.emptyByFilter[filter]}
          </p>
        )}
        {filteredEntries.map((entry) => (
          <PostCard
            key={entry.announcement.id}
            entry={entry}
            timezone={timezone}
            currentWelcome={currentWelcome}
            documentName={documentNames.get(entry.announcement.documentId ?? "") ?? null}
            onOpen={onOpenHandler}
          />
        ))}
      </div>
      <AnnouncementComposer announcementId={composerId} onClose={onComposerCloseHandler} />
    </div>
  );
};
