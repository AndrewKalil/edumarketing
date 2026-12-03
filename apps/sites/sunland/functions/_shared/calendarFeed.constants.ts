export const FEED_CACHE_SECONDS = 3600;

export const FEED_HEADERS = {
  "Content-Type": "text/calendar; charset=utf-8",
  "Content-Disposition": 'inline; filename="calendar.ics"',
  "Cache-Control": `public, max-age=${FEED_CACHE_SECONDS}`,
};

// Never cached, and never an empty calendar: a calendar app keeps what it has and tries again.
export const FEED_ERROR_STATUS = 503;
export const FEED_ERROR_BODY = "The calendar is not available right now.";
export const FEED_ERROR_HEADERS = { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" };
