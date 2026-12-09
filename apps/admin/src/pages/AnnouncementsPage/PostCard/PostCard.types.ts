import type { AnnouncementEntry, WelcomeAnnouncementRef } from "~hooks";

export interface PostCardProps {
  entry: AnnouncementEntry;
  timezone: string;
  // The announcement that is the home welcome now, so setting another one can clear it.
  currentWelcome: WelcomeAnnouncementRef | null;
  // Name of the attached document, when it is one of the school's documents.
  documentName: string | null;
  onOpen: (id: string) => void;
}

export interface PostPhoto {
  imageUrl: string | null;
  altText: string;
  isDecorative: boolean;
  focalPoint: string | null;
  // The photo still has no description (blocks publishing).
  needsDescription: boolean;
}
