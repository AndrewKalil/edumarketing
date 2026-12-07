import type { Message } from "~services";

import { MESSAGE_PREVIEW_MAX_LENGTH } from "./MessagesPage.constants";
import type { BuildReplyMailtoOptions } from "./MessagesPage.types";

const ELLIPSIS = "…";
const MAILTO_PREFIX = "mailto:";

// Unread first, then newest first inside each group.
export const sortMessagesUnreadFirst = (messages: Message[]): Message[] =>
  [...messages].sort((first, second) => {
    const firstUnread = first.readAt === null ? 0 : 1;
    const secondUnread = second.readAt === null ? 0 : 1;
    if (firstUnread !== secondUnread) return firstUnread - secondUnread;
    return second.createdAt.localeCompare(first.createdAt);
  });

// First non-empty line, shortened. Plain text only: nothing here is rendered as HTML.
export const getMessagePreview = (body: string): string => {
  const firstLine = body.split(/\r?\n/).find((line) => line.trim() !== "")?.trim() ?? "";
  return firstLine.length > MESSAGE_PREVIEW_MAX_LENGTH
    ? `${firstLine.slice(0, MESSAGE_PREVIEW_MAX_LENGTH).trimEnd()}${ELLIPSIS}`
    : firstLine;
};

export const buildReplyMailto = (options: BuildReplyMailtoOptions): string => {
  const { message, schoolName } = options;
  const subject = encodeURIComponent(`Re: your message to ${schoolName}`);
  const address = encodeURIComponent(message.email).replace("%40", "@");
  return `${MAILTO_PREFIX}${address}?subject=${subject}`;
};
