import type { Announcement } from "~services";

export interface ComposerAddBarProps {
  announcement: Announcement;
  isLinkOpen: boolean;
  isDocumentOpen: boolean;
  onToggleLink: () => void;
  onToggleDocument: () => void;
}
