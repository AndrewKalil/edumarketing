import { AnnouncementDisplayStatus } from "~services";

export enum AnnouncementFilter {
  All = "all",
  Live = "live",
  Scheduled = "scheduled",
  Expired = "expired",
  Archived = "archived",
}

export const ANNOUNCEMENT_FILTER_PARAM = "filter";
export const DEFAULT_ANNOUNCEMENT_FILTER = AnnouncementFilter.All;

export const ANNOUNCEMENT_FILTER_OPTIONS = [
  { value: AnnouncementFilter.All, label: "All" },
  { value: AnnouncementFilter.Live, label: "Live" },
  { value: AnnouncementFilter.Scheduled, label: "Scheduled" },
  { value: AnnouncementFilter.Expired, label: "Expired" },
  { value: AnnouncementFilter.Archived, label: "Archived" },
];

// All covers everything that is not archived, including posts that only exist in my draft.
export const ANNOUNCEMENT_FILTER_STATUSES: Record<AnnouncementFilter, AnnouncementDisplayStatus[]> = {
  [AnnouncementFilter.All]: [
    AnnouncementDisplayStatus.Draft,
    AnnouncementDisplayStatus.Live,
    AnnouncementDisplayStatus.Scheduled,
    AnnouncementDisplayStatus.Expired,
  ],
  [AnnouncementFilter.Live]: [AnnouncementDisplayStatus.Live],
  [AnnouncementFilter.Scheduled]: [AnnouncementDisplayStatus.Scheduled],
  [AnnouncementFilter.Expired]: [AnnouncementDisplayStatus.Expired],
  [AnnouncementFilter.Archived]: [AnnouncementDisplayStatus.Archived],
};

export const ANNOUNCEMENTS_PAGE_COPY = {
  title: "Announcements",
  create: "Post an announcement",
  loading: "Loading announcements",
  filterLabel: "Filter announcements",
  emptyByFilter: {
    [AnnouncementFilter.All]: "No announcements yet. Write the first one above.",
    [AnnouncementFilter.Live]: "No live announcements.",
    [AnnouncementFilter.Scheduled]: "No scheduled announcements.",
    [AnnouncementFilter.Expired]: "No expired announcements.",
    [AnnouncementFilter.Archived]: "No archived announcements.",
  },
};

export const POST_COLUMN_CLASS = "mx-auto flex w-full max-w-[680px] flex-col gap-4";

export const COUNT_BADGE_CLASS =
  "inline-flex items-center rounded-full bg-[color:var(--color-tint-1)] px-2 py-0.5 text-xs font-semibold text-[color:var(--color-primary)]";
