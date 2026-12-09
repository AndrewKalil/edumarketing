import { useCallback, useEffect, useRef, useState } from "react";
import { isAnnouncementVisible, sortAnnouncements } from "@edumarketing/domain";

import { useIsHydrated, useNow, usePageData } from "~hooks";
import { ANNOUNCEMENT_QUERY_KEYS, getAnnouncements } from "~services";
import { createPageLoader } from "~utils";

import { POSTS_PER_BATCH, SENTINEL_MARGIN } from "./AnnouncementsPage.constants";

export const loadAnnouncementsPage = createPageLoader(getAnnouncements);

// Everything is already loaded; showing more only raises how many posts are rendered.
export const useAnnouncementsPage = () => {
  const now = useNow();
  const isHydrated = useIsHydrated();
  const data = usePageData({ queryKey: ANNOUNCEMENT_QUERY_KEYS.all, queryFn: getAnnouncements });
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_BATCH);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const live = (data ?? []).filter((item) => isAnnouncementVisible(item, { now })).sort(sortAnnouncements);
  const hasMore = live.length > visibleCount;

  const onShowMoreHandler = useCallback(() => setVisibleCount((count) => count + POSTS_PER_BATCH), []);

  // Only after hydration, so the built page is always the first batch.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!isHydrated || !hasMore || !sentinel) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onShowMoreHandler();
      },
      { rootMargin: SENTINEL_MARGIN },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, isHydrated, onShowMoreHandler, visibleCount]);

  return { items: live.slice(0, visibleCount), hasMore, sentinelRef, onShowMoreHandler };
};
