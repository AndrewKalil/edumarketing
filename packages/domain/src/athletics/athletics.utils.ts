import { EventCategory } from "../enums";
import { getPersonDisplayName } from "../people";
import { ATHLETICS_PATH, HONOURS_FEATURED_MAX, NUMERIC_YEAR_PATTERN, PLACEHOLDER_PATTERN, TEAM_ANCHOR_PREFIX } from "./athletics.constants";
import type {
  EventTeamLink,
  EventTeamSource,
  Honour,
  HonourOrderSource,
  HonourYearGroup,
  Team,
  TeamCoachPerson,
  TeamCoachSource,
} from "./athletics.types";

export const hasPlaceholderText = (text: string | null | undefined): boolean =>
  text !== null && text !== undefined && PLACEHOLDER_PATTERN.test(text);

// Numeric years first, newest first; any other label (a placeholder) after them, alphabetically.
const compareYearLabels = (first: string, second: string): number => {
  const isFirstNumeric = NUMERIC_YEAR_PATTERN.test(first);
  const isSecondNumeric = NUMERIC_YEAR_PATTERN.test(second);
  if (isFirstNumeric && isSecondNumeric) return Number(second) - Number(first);
  if (isFirstNumeric) return -1;
  if (isSecondNumeric) return 1;
  return first.localeCompare(second);
};

export const groupHonoursByYear = <THonour extends HonourOrderSource>(honours: THonour[]): HonourYearGroup<THonour>[] => {
  const groups = new Map<string, THonour[]>();
  for (const honour of honours) {
    const group = groups.get(honour.yearLabel);
    if (group) group.push(honour);
    else groups.set(honour.yearLabel, [honour]);
  }
  return [...groups.entries()]
    .sort(([first], [second]) => compareYearLabels(first, second))
    .map(([yearLabel, groupHonours]) => ({
      yearLabel,
      honours: [...groupHonours].sort((first, second) => first.sortOrder - second.sortOrder),
    }));
};

export const getTeamCoachName = (team: TeamCoachSource, people: TeamCoachPerson[]): string | null => {
  if (team.coachPersonId) {
    const coach = people.find((person) => person.id === team.coachPersonId);
    if (coach) return getPersonDisplayName(coach);
  }
  const typedName = team.coachName?.trim();
  return typedName ? typedName : null;
};

// The element id of a team's box on the public Athletics page. The admin and the website both build links from it.
export const getTeamAnchorId = (teamId: string): string => `${TEAM_ANCHOR_PREFIX}${teamId}`;

// Where an athletics event's "Team info" link goes, or null when there is nothing valid to link to.
export const getEventTeamLink = (
  event: EventTeamSource,
  teams: Pick<Team, "id" | "name" | "archivedAt">[],
): EventTeamLink | null => {
  if (event.category !== EventCategory.Athletics || event.teamId === null) return null;
  const team = teams.find((candidate) => candidate.id === event.teamId);
  if (!team || team.archivedAt !== null) return null;
  return { teamName: team.name, path: `${ATHLETICS_PATH}#${getTeamAnchorId(team.id)}` };
};

// An honour with no photo. The admin shows "Needs a photo" for it.
export const honourNeedsPhoto = (honour: Pick<Honour, "imageMediaId">): boolean => honour.imageMediaId === null;

export const isHonoursFeaturedLimitReached = (honours: Pick<Honour, "isFeatured" | "archivedAt">[]): boolean =>
  honours.filter((honour) => honour.isFeatured && honour.archivedAt === null).length >= HONOURS_FEATURED_MAX;
