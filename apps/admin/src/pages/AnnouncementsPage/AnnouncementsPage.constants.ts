import { AnnouncementDisplayStatus } from "~services";

export enum AnnouncementFilter {
  Current = "current",
  Expired = "expired",
  Archived = "archived",
}

export const ANNOUNCEMENT_FILTER_PARAM = "filter";
export const DEFAULT_ANNOUNCEMENT_FILTER = AnnouncementFilter.Current;

export const ANNOUNCEMENT_FILTER_OPTIONS = [
  { value: AnnouncementFilter.Current, label: "Current" },
  { value: AnnouncementFilter.Expired, label: "Expired" },
  { value: AnnouncementFilter.Archived, label: "Archived" },
];

export const ANNOUNCEMENT_FILTER_STATUSES: Record<AnnouncementFilter, AnnouncementDisplayStatus[]> = {
  [AnnouncementFilter.Current]: [
    AnnouncementDisplayStatus.Draft,
    AnnouncementDisplayStatus.Live,
    AnnouncementDisplayStatus.Scheduled,
  ],
  [AnnouncementFilter.Expired]: [AnnouncementDisplayStatus.Expired],
  [AnnouncementFilter.Archived]: [AnnouncementDisplayStatus.Archived],
};

export const ANNOUNCEMENTS_PAGE_COPY = {
  title: "Announcements",
  create: "Post an announcement",
  loading: "Loading announcements",
  untitled: "Untitled announcement",
  pinned: "Pinned",
  changed: "Changed",
  columns: { title: "Title", status: "Status", visible: "Visible from to", updated: "Updated" },
  emptyByFilter: {
    [AnnouncementFilter.Current]: "No current announcements. Post one to get started.",
    [AnnouncementFilter.Expired]: "No expired announcements.",
    [AnnouncementFilter.Archived]: "No archived announcements.",
  },
};
