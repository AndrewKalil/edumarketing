import type { AnnouncementSortFields, AnnouncementVisibilityFields } from "../visibility";

export enum AnnouncementPostKind {
  PhotoOnly = "photo-only",
  TextOnly = "text-only",
  TextAndPhoto = "text-and-photo",
}

export interface AnnouncementPostFields {
  title?: string | null;
  bodyMd?: string | null;
}

export interface WelcomeAnnouncementFields extends AnnouncementVisibilityFields {
  isWelcome: boolean;
}

export interface HeroAnnouncementFields
  extends AnnouncementVisibilityFields,
    AnnouncementSortFields,
    WelcomeAnnouncementFields {}
