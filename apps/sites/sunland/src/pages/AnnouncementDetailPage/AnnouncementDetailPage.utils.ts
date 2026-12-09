import { isAnnouncementVisible } from "@edumarketing/domain";
import type { VisibilityContext } from "@edumarketing/domain";

import type { Announcement } from "~services";

import { AnnouncementState } from "./AnnouncementDetailPage.constants";
import type { AnnouncementStateInput } from "./AnnouncementDetailPage.types";

// A built page can outlive its announcement, so visibility is checked again.
export const getAnnouncementState = (input: AnnouncementStateInput, context: VisibilityContext): AnnouncementState => {
  const { announcement, isError } = input;
  if (announcement === undefined) return isError ? AnnouncementState.Error : AnnouncementState.Loading;
  if (announcement === null || !isAnnouncementVisible(announcement, context)) return AnnouncementState.NotFound;
  return AnnouncementState.Found;
};

export const getAnnouncementTitle = (data: unknown): string | undefined =>
  (data as { data: Announcement | null } | null | undefined)?.data?.title ?? undefined;
