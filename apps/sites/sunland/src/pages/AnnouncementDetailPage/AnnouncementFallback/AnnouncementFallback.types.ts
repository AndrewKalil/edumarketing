import type { AnnouncementState } from "../AnnouncementDetailPage.constants";

export interface AnnouncementFallbackProps {
  state: AnnouncementState;
  onRetry: () => void;
}
