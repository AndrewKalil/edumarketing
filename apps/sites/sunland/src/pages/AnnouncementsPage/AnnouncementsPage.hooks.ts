import { isAnnouncementVisible } from "@edumarketing/domain";
import { useSearchParams } from "react-router-dom";

import { useIsHydrated, useNow, usePageData } from "~hooks";
import { ANNOUNCEMENT_QUERY_KEYS, getAnnouncements } from "~services";
import { createPageLoader } from "~utils";

import { PAGE_PARAM } from "./AnnouncementsPage.constants";
import { getAnnouncementsSlice } from "./AnnouncementsPage.utils";

export const loadAnnouncementsPage = createPageLoader(getAnnouncements);

export const useAnnouncementsPage = () => {
  const now = useNow();
  const isHydrated = useIsHydrated();
  const [searchParams] = useSearchParams();
  const data = usePageData({ queryKey: ANNOUNCEMENT_QUERY_KEYS.all, queryFn: getAnnouncements });
  const live = (data ?? []).filter((item) => isAnnouncementVisible(item, { now }));
  // The built page is always the first one.
  return getAnnouncementsSlice(live, isHydrated ? searchParams.get(PAGE_PARAM) : null);
};
