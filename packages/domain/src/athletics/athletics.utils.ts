import { getPersonDisplayName } from "../people";
import { NUMERIC_YEAR_PATTERN, PLACEHOLDER_PATTERN } from "./athletics.constants";
import type { Honour, HonourYearGroup, TeamCoachPerson, TeamCoachSource } from "./athletics.types";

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

export const groupHonoursByYear = <THonour extends Honour>(honours: THonour[]): HonourYearGroup<THonour>[] => {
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
