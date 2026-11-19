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

  if (isLoading || entry === null) return <AnnouncementEditPlaceholder isLoading={isLoading} />;

  const { announcement, status, isNew } = entry;

  return (
    <EditPage
      title={announcement.title || ANNOUNCEMENT_EDIT_PAGE_COPY.newTitle}
      statusBadge={<AnnouncementStatusBadge status={status} />}
      visibilityText={visibilitySentence}
      actions={<AnnouncementActions announcement={announcement} isNew={isNew} />}
    >
      <AnnouncementCard announcement={announcement} otherSlugs={otherSlugs} />
      <ScheduleCard announcement={announcement} hasOtherLivePinned={hasOtherLivePinned} />
      <ExtrasCard announcement={announcement} />
      <ShareCard slug={announcement.slug} status={status} />
    </EditPage>
  );
};
