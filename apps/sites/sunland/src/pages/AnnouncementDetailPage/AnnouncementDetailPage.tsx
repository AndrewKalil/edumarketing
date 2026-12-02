import { AnnouncementArticle } from "./AnnouncementArticle";
import { AnnouncementState } from "./AnnouncementDetailPage.constants";
import { useAnnouncement } from "./AnnouncementDetailPage.hooks";
import { AnnouncementFallback } from "./AnnouncementFallback";

export const AnnouncementDetailPage = () => {
  const { announcement, state, onRetryHandler } = useAnnouncement();

  if (state !== AnnouncementState.Found || !announcement) {
    return <AnnouncementFallback onRetry={onRetryHandler} state={state} />;
  }
  return <AnnouncementArticle announcement={announcement} />;
};
