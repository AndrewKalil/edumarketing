import type { WelcomeAnnouncementRef } from "~hooks";
import type { Announcement } from "~services";

export interface ComposerAddBarProps {
  announcement: Announcement;
  isLinkOpen: boolean;
  isDocumentOpen: boolean;
  currentWelcome: WelcomeAnnouncementRef | null;
  onToggleLink: () => void;
  onToggleDocument: () => void;
}
