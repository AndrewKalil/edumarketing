import { hasPlaceholderText } from "@edumarketing/domain";
import type { Honour, Team } from "@edumarketing/domain";

import { AthleticsStatus, TEAM_ISSUE_COPY, TeamFocusField, TeamIssueKind } from "./AthleticsPage.constants";
import type {
  GetAthleticsStatusOptions,
  NormalizeHonourInput,
  NormalizeTeamInput,
  TeamIssue,
} from "./AthleticsPage.types";

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
export const normalizeTeam = (row: NormalizeTeamInput): Team => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  name: row.name ?? "",
  groupsText: row.groupsText ?? null,
  coachPersonId: row.coachPersonId ?? null,
  coachName: row.coachName ?? null,
  imageMediaId: row.imageMediaId ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeHonour = (row: NormalizeHonourInput): Honour => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  yearLabel: row.yearLabel ?? "",
  title: row.title ?? "",
  description: row.description ?? null,
  imageMediaId: row.imageMediaId ?? null,
  isFeatured: row.isFeatured ?? false,
  teamId: row.teamId ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const getAthleticsStatus = (options: GetAthleticsStatusOptions): AthleticsStatus => {
  const { isNew, hasPendingChanges, archivedAt } = options;
  if (archivedAt !== null) return AthleticsStatus.Archived;
  if (isNew) return AthleticsStatus.Draft;
  return hasPendingChanges ? AthleticsStatus.Changed : AthleticsStatus.Published;
};

export const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

// Unique per row, so the labels of one modal or list never point at another row's input.
export const getTeamInputId = (teamId: string, field: string): string => `team-${teamId}-${field}`;

// The wrapper a chip or link focuses; kept apart from the input ids so "name" never means two elements.
export const getTeamFocusId = (teamId: string, focus: TeamFocusField): string => `team-${teamId}-focus-${focus}`;

export const getHonourInputId =(honourId: string, field: string): string => `honour-${honourId}-${field}`;

// The field to open first when text still holds a [placeholder] the school must confirm.
const getPlaceholderFocus = (team: Team): TeamFocusField | null => {
  if (hasPlaceholderText(team.name)) return TeamFocusField.Name;
  if (hasPlaceholderText(team.groupsText)) return TeamFocusField.Groups;
  if (hasPlaceholderText(team.coachName)) return TeamFocusField.Coach;
  return null;
};

// What stops a team from looking right on the website, in the order staff should fix it.
export const getTeamIssues = (team: Team): TeamIssue[] => {
  const placeholderFocus = getPlaceholderFocus(team);
  const issues: Array<{ kind: TeamIssueKind; focus: TeamFocusField }> = [
    ...(team.imageMediaId === null ? [{ kind: TeamIssueKind.NoPhoto, focus: TeamFocusField.Photo }] : []),
    ...(team.coachPersonId === null && team.coachName === null
      ? [{ kind: TeamIssueKind.NoCoach, focus: TeamFocusField.Coach }]
      : []),
    ...(placeholderFocus ? [{ kind: TeamIssueKind.NeedsConfirming, focus: placeholderFocus }] : []),
  ];
  return issues.map(({ kind, focus }) => ({ kind, label: TEAM_ISSUE_COPY[kind], focus }));
};

export const honourNeedsConfirming = (honour: Honour): boolean =>
  hasPlaceholderText(honour.yearLabel) || hasPlaceholderText(honour.title);
