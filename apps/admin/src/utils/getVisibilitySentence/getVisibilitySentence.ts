import { formatLongDate } from "@edumarketing/domain";

import { AnnouncementDisplayStatus } from "~services";

import type { VisibilitySentenceOptions } from "./getVisibilitySentence.types";

// One sentence under the page title saying who can see the announcement right now.
export const getVisibilitySentence = (options: VisibilitySentenceOptions): string => {
  const { status, publishAt, expiresAt, timezone } = options;
  switch (status) {
    case AnnouncementDisplayStatus.Draft:
      return "Not published yet. It goes on the website when you publish your changes.";
    case AnnouncementDisplayStatus.Archived:
      return "Archived. Not on the website.";
    case AnnouncementDisplayStatus.Scheduled:
      return `Will appear on the website on ${formatLongDate(publishAt, timezone)}.`;
    case AnnouncementDisplayStatus.Expired:
      return `Expired${expiresAt ? ` on ${formatLongDate(expiresAt, timezone)}` : ""}. No longer on the website.`;
    case AnnouncementDisplayStatus.Live:
      return expiresAt
        ? `On the website now. It is removed on ${formatLongDate(expiresAt, timezone)}.`
        : "On the website now.";
    default: {
      const exhaustive: never = status;
      throw new Error(`Unhandled status: ${String(exhaustive)}`);
    }
  }
};
