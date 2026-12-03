import { FEED_PATH, GOOGLE_SUBSCRIBE_URL, OUTLOOK_SUBSCRIBE_URL, SUBSCRIBABLE_SITE_PATTERN } from "./CalendarActions.constants";
import type { SubscribeLinks, SubscribeLinksInput } from "./CalendarActions.types";

// Null when the site has no address a calendar app could keep reading.
export const getSubscribeLinks = (input: SubscribeLinksInput): SubscribeLinks | null => {
  const { siteUrl, calendarName } = input;
  if (!siteUrl || !SUBSCRIBABLE_SITE_PATTERN.test(siteUrl)) return null;
  const feed = `${siteUrl.replace(/\/+$/, "")}${FEED_PATH}`;
  const webcal = feed.replace(/^https?:/, "webcal:");
  return {
    feed,
    apple: webcal,
    google: `${GOOGLE_SUBSCRIBE_URL}?cid=${encodeURIComponent(webcal)}`,
    outlook: `${OUTLOOK_SUBSCRIBE_URL}?url=${encodeURIComponent(feed)}&name=${encodeURIComponent(calendarName)}`,
  };
};
