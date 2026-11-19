import { AnnouncementDisplayStatus } from "~services";

export const ANNOUNCEMENT_STATUS_BADGES: Record<AnnouncementDisplayStatus, { label: string; color: string }> = {
  [AnnouncementDisplayStatus.Draft]: { label: "Draft", color: "default" },
  [AnnouncementDisplayStatus.Live]: { label: "Live", color: "success" },
  [AnnouncementDisplayStatus.Scheduled]: { label: "Scheduled", color: "processing" },
  [AnnouncementDisplayStatus.Expired]: { label: "Expired", color: "warning" },
  [AnnouncementDisplayStatus.Archived]: { label: "Archived", color: "default" },
};
