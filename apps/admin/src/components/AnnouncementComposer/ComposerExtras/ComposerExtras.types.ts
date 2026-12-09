import type { Announcement } from "~services";

export interface ComposerExtrasProps {
  announcement: Announcement;
  isLinkOpen: boolean;
  isDocumentOpen: boolean;
}
