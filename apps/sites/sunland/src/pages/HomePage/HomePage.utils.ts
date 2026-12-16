import { getHeroAnnouncements, getWelcomeAnnouncement, isEventPast, pickMosaicPhotos } from "@edumarketing/domain";
import type { EventContext } from "@edumarketing/domain";

import { getAnnouncements, getDivisions, getGalleryPhotos, getPeople, getUpcomingEvents } from "~services";
import { getLeadershipRows, getStudentLeaders } from "~utils";
import type { PublicDivision } from "~services";
import type { LeadershipRow } from "~utils";

import { MAX_SCHOOL_LEADER_BRANCHES, MAX_SCHOOL_LEADER_TEAM, UPCOMING_EVENTS_LIMIT } from "./HomePage.constants";
import type { HomeData, HomeView } from "./HomePage.types";
import type { SchoolLeaderGroup } from "./SchoolLeadership";

export const getHomeData = async (): Promise<HomeData> => {
  const [announcements, events, people, divisions, photos] = await Promise.all([
    getAnnouncements(),
    getUpcomingEvents(UPCOMING_EVENTS_LIMIT),
    getPeople(),
    getDivisions(),
    getGalleryPhotos(),
  ]);
  return { announcements, events, people, divisions, photos };
};

// The divisions chart as a tree: the principal on top, a branch for each division under them (with that division's
// leader first, then the leaders below), each level in chart order. Capped so a large chart cannot stretch the section.
export const getSchoolLeaderGroups = (divisions: PublicDivision[]): SchoolLeaderGroup[] => {
  const rows = getLeadershipRows(divisions);
  const childrenOf = (row: LeadershipRow): LeadershipRow[] =>
    rows.filter((candidate) => candidate.parentDivisionId === row.divisionId);
  const descendantsOf = (row: LeadershipRow): LeadershipRow[] =>
    childrenOf(row).flatMap((child) => [child, ...descendantsOf(child)]);
  return rows
    .filter((row) => row.parentDivisionId === null)
    .map((root) => ({
      leader: root.leader,
      branches: childrenOf(root)
        .slice(0, MAX_SCHOOL_LEADER_BRANCHES)
        .map((branch) => ({
          leader: branch.leader,
          team: descendantsOf(branch)
            .slice(0, MAX_SCHOOL_LEADER_TEAM)
            .map((member) => member.leader),
        })),
    }));
};

// Time-based states are worked out again here: built pages can be hours old.
export const getHomeView = (data: HomeData | undefined, context: EventContext): HomeView => {
  const announcements = data?.announcements ?? [];
  return {
    heroAnnouncements: getHeroAnnouncements(announcements, context),
    events: (data?.events ?? []).filter((event) => !isEventPast(event, context)),
    mosaicPhotos: pickMosaicPhotos(data?.photos ?? []),
    schoolLeaders: getSchoolLeaderGroups(data?.divisions ?? []),
    students: getStudentLeaders(data?.people ?? []),
    welcome: getWelcomeAnnouncement(announcements, context),
  };
};
