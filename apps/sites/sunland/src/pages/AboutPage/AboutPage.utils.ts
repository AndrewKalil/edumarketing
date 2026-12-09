import { getAboutReasons, getDivisions, getHistoryItems, getPrinciples } from "~services";

import { getLeadershipRows } from "./LeadershipSection";
import type { AboutData, AboutView } from "./AboutPage.types";

export const getAboutPageData = async (): Promise<AboutData> => {
  const [reasons, divisions, history, principles] = await Promise.all([
    getAboutReasons(),
    getDivisions(),
    getHistoryItems(),
    getPrinciples(),
  ]);
  return { reasons, divisions, history, principles };
};

export const getAboutView = (data: AboutData | undefined): AboutView => ({
  reasons: data?.reasons ?? [],
  leadership: getLeadershipRows(data?.divisions ?? []),
  history: data?.history ?? [],
  principles: data?.principles ?? [],
});
