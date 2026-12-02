export const EVENTS_VIEW = "events";
export const UPCOMING_EVENTS_RPC = "get_upcoming_events";

export const EVENT_QUERY_KEYS = {
  upcoming: (limit: number) => ["events", "upcoming", limit],
};
