// Cloudflare Pages serves this file as /calendar.ics.
import { getCalendarFeed } from "./_shared/calendarFeed";
import { FEED_ERROR_BODY, FEED_ERROR_HEADERS, FEED_ERROR_STATUS, FEED_HEADERS } from "./_shared/calendarFeed.constants";
import type { EdgeCacheStorage, FeedContext } from "./_shared/calendarFeed.types";

export const onRequestGet = async (context: FeedContext): Promise<Response> => {
  const { request, env, waitUntil } = context;
  const cache = (caches as unknown as EdgeCacheStorage).default;
  // Query strings are dropped so they cannot be used to skip the cache.
  const cacheKey = new Request(new URL(new URL(request.url).pathname, request.url).href);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  try {
    const body = await getCalendarFeed({ env, requestUrl: request.url, now: new Date() });
    const response = new Response(body, { headers: FEED_HEADERS });
    waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (error) {
     
    console.error("calendar feed failed", error);
    return new Response(FEED_ERROR_BODY, { status: FEED_ERROR_STATUS, headers: FEED_ERROR_HEADERS });
  }
};

export const onRequestHead = async (context: FeedContext): Promise<Response> => {
  const response = await onRequestGet(context);
  return new Response(null, { status: response.status, headers: response.headers });
};
