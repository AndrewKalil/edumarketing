import { useMemo } from "react";

import { useNow, usePageData } from "~hooks";
import { useSchool } from "~providers";
import { alternateBackgrounds, Band, createPageLoader } from "~utils";

import { HOME_QUERY_KEY, HomeSectionId } from "./HomePage.constants";
import { getHomeData, getHomeView } from "./HomePage.utils";

export const loadHomePage = createPageLoader(getHomeData);

export const useHomePage = () => {
  const { timezone } = useSchool();
  const now = useNow();
  const data = usePageData({ queryKey: HOME_QUERY_KEY, queryFn: getHomeData });
  const view = useMemo(() => getHomeView(data, { now, timezone }), [data, now, timezone]);

  const bands = alternateBackgrounds([
    { id: HomeSectionId.Intro, band: Band.White, isShown: true },
    { id: HomeSectionId.Leadership, band: Band.Tint, isShown: view.students.length > 0 },
    { id: HomeSectionId.Welcome, band: Band.White, isShown: view.principal !== null },
    { id: HomeSectionId.Life, band: Band.Grey, isShown: view.mosaicPhotos.length > 0 },
    { id: HomeSectionId.Announcements, band: Band.Tint, isShown: view.announcements.length > 0 },
    { id: HomeSectionId.Closing, band: Band.White, isShown: true },
  ]);

  return { ...view, bands };
};
