import { DocumentType, groupHonoursByYear } from "@edumarketing/domain";

import { ATHLETICS_FALLBACK_LABEL } from "~constants";
import { getDocuments, getHonours, getSchool, getTeams } from "~services";
import { findCurrentDocument } from "~utils";
import type { PageData } from "~utils";

import type { AthleticsData, AthleticsView } from "./AthleticsPage.types";

export const getAthleticsPageData = async (): Promise<AthleticsData> => {
  const [school, teams, honours, documents] = await Promise.all([getSchool(), getTeams(), getHonours(), getDocuments()]);
  return { school, teams, honours, documents };
};

export const getAthleticsView = (data: AthleticsData | undefined): AthleticsView => ({
  teams: data?.teams ?? [],
  years: groupHonoursByYear(data?.honours ?? []),
  permissionForm: findCurrentDocument(data?.documents ?? [], DocumentType.AthleticsForm),
});

export const getAthleticsLabel = (athleticsName: string | null | undefined): string =>
  athleticsName?.trim() || ATHLETICS_FALLBACK_LABEL;

export const getAthleticsTitle = (data: unknown): string | undefined => {
  const loaded = data as PageData<AthleticsData> | null | undefined;
  return loaded ? getAthleticsLabel(loaded.data.school.athleticsName) : undefined;
};
