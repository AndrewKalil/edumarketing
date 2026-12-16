import type { AnnouncementDisplayStatus } from "~services";

export interface PostCardHeaderProps {
  publishAt: string;
  timezone: string;
  slug: string;
  status: AnnouncementDisplayStatus;
  isPinned: boolean;
  isWelcome: boolean;
  isNew: boolean;
  hasPendingChanges: boolean;
  needsPhotoDescription: boolean;
  // A photo-only post leaves out the crest and name, as on the site.
  showAuthor: boolean;
  isArchived: boolean;
  canDelete: boolean;
  onOpen: () => void;
  onArchiveToggle: () => void;
  onWelcomeToggle: () => void;
  onDelete: () => void;
}
