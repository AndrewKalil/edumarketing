import { getAboutReasons, getHistoryItems, getPeople, getPrinciples } from "~services";
import { getStaffLeaders } from "~utils";

import type { AboutData, AboutView } from "./AboutPage.types";

export const getAboutPageData = async (): Promise<AboutData> => {
  const [reasons, people, history, principles] = await Promise.all([
    getAboutReasons(),
    getPeople(),
    getHistoryItems(),
    getPrinciples(),
  ]);
  return { reasons, people, history, principles };
};

export const getAboutView = (data: AboutData | undefined): AboutView => ({
  reasons: data?.reasons ?? [],
  staff: getStaffLeaders(data?.people ?? []),
  history: data?.history ?? [],
  principles: data?.principles ?? [],
});
