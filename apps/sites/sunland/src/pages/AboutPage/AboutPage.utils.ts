import { getPersonTitle, MINISTRY_ROLES } from "@edumarketing/domain";

import { getAboutReasons, getDivisions, getHistoryItems, getPeople, getPrinciples } from "~services";
import { getLeadershipRows } from "~utils";
import type { Person } from "~services";
import type { LeadershipPerson } from "~utils";

import type { AboutData, AboutView } from "./AboutPage.types";

export const getAboutPageData = async (): Promise<AboutData> => {
  const [reasons, divisions, people, history, principles] = await Promise.all([
    getAboutReasons(),
    getDivisions(),
    getPeople(),
    getHistoryItems(),
    getPrinciples(),
  ]);
  return { reasons, divisions, people, history, principles };
};

// Founders first, then the spiritual advisor, then the operations manager; within a role, the order the school set.
export const getMinistryTeam = (people: Person[]): LeadershipPerson[] =>
  people
    .filter((person) => MINISTRY_ROLES.includes(person.role))
    .sort(
      (first, second) =>
        MINISTRY_ROLES.indexOf(first.role) - MINISTRY_ROLES.indexOf(second.role) ||
        first.sortOrder - second.sortOrder ||
        first.fullName.localeCompare(second.fullName),
    )
    .map((person) => ({
      id: person.id,
      honorific: person.honorific,
      fullName: person.fullName,
      title: getPersonTitle(person),
      imagePath: person.imagePath,
      imageAlt: person.imageAlt,
      imagePosition: person.imagePosition,
    }));

export const getAboutView = (data: AboutData | undefined): AboutView => ({
  reasons: data?.reasons ?? [],
  ministry: getMinistryTeam(data?.people ?? []),
  leadership: getLeadershipRows(data?.divisions ?? []),
  history: data?.history ?? [],
  principles: data?.principles ?? [],
});
