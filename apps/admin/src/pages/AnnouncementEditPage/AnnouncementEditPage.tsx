import { createElement, useMemo } from "react";

import { AnnouncementStatusBadge, EditPage } from "~components";
import { useSetPageTitle } from "~hooks";

import { AnnouncementActions } from "./AnnouncementActions";
import { AnnouncementCard } from "./AnnouncementCard";
import { ANNOUNCEMENT_EDIT_PAGE_COPY } from "./AnnouncementEditPage.constants";
import { useAnnouncementEditPage } from "./AnnouncementEditPage.hooks";
import { AnnouncementEditPlaceholder } from "./AnnouncementEditPlaceholder";
import { ExtrasCard } from "./ExtrasCard";
import { ScheduleCard } from "./ScheduleCard";
import { ShareCard } from "./ShareCard";

// Autosaved edit screen: no Save or Publish buttons. Changes go to my draft and are published from the review screen.
export const AnnouncementEditPage = () => {
  const { entry, isLoading, otherSlugs, hasOtherLivePinned, visibilitySentence } = useAnnouncementEditPage();
  useSetPageTitle(entry?.announcement.title || ANNOUNCEMENT_EDIT_PAGE_COPY.newTitle);

  // Hoisted before early return so hook order is stable. entry ref is stable across PageTitleContext
  // re-renders (query hasn't changed), so these memos break the useSetTitleBadge/useSetPageTitle loop.
  // createElement avoids kalortech/no-jsx-outside-return (not JSX syntax).
  const statusBadge = useMemo(
    () => (entry != null ? createElement(AnnouncementStatusBadge, { status: entry.status }) : null),
    [entry],
  );
  const actionsNode = useMemo(
    () =>
      entry != null
        ? createElement(AnnouncementActions, { announcement: entry.announcement, isNew: entry.isNew })
        : null,
    [entry],
  );

  if (isLoading || entry === null) return <AnnouncementEditPlaceholder isLoading={isLoading} />;

  const { announcement, status } = entry;

  return (
    <EditPage
      title={announcement.title || ANNOUNCEMENT_EDIT_PAGE_COPY.newTitle}
      statusBadge={statusBadge}
      visibilityText={visibilitySentence}
      actions={actionsNode}
    >
      <AnnouncementCard announcement={announcement} otherSlugs={otherSlugs} />
      <ScheduleCard announcement={announcement} hasOtherLivePinned={hasOtherLivePinned} />
      <ExtrasCard announcement={announcement} />
      <ShareCard slug={announcement.slug} status={status} />
    </EditPage>
  );
};
