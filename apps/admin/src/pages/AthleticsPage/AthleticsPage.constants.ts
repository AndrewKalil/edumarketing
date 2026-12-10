import { SectionKey } from "@edumarketing/domain";
import { Trophy, Users } from "lucide-react";

import { AthleticsSection } from "~constants";
import type { SectionItem } from "~components";

export enum AthleticsStatus {
  Draft = "draft",
  Changed = "changed",
  Archived = "archived",
  Published = "published",
}

export enum TeamIssueKind {
  NoPhoto = "no-photo",
  NoCoach = "no-coach",
  NeedsConfirming = "needs-confirming",
}

// The field a chip or a Review link asks the modal to focus.
export enum TeamFocusField {
  Name = "name",
  Groups = "groups",
  Coach = "coach",
  Photo = "photo",
}

export const ATHLETICS_PARAMS = {
  edit: "edit",
  focus: "focus",
};

// The order of the section menu. Both sections need Athletics.
export const ATHLETICS_SECTIONS: SectionItem[] = [
  { section: AthleticsSection.Teams, label: "Teams", icon: Users, sectionKey: SectionKey.Athletics },
  { section: AthleticsSection.Honours, label: "Honours", icon: Trophy, sectionKey: SectionKey.Athletics },
];

export const ATHLETICS_ICON_SIZE = 20;
export const ATHLETICS_SMALL_ICON_SIZE = 16;
export const ATHLETICS_FALLBACK_YEAR = String(new Date().getFullYear());
export const NUMERIC_YEAR_PATTERN = /^\d+$/;

export const ATHLETICS_PAGE_COPY = {
  title: "Athletics",
  menuLabel: "Athletics sections",
  loading: "Loading athletics",
  addTeam: "Add team",
  teamCount: (count: number) => `${count} ${count === 1 ? "team" : "teams"}`,
  teamsTitle: "Teams",
  honoursTitle: "Honours",
  untitledTeam: "Untitled team",
  reorderTeam: (name: string) => `Reorder ${name}`,
  reorderHonour: (title: string) => `Reorder ${title}`,
  untitledHonour: "New honour",
  editLabel: (name: string) => `Edit ${name}`,
  archive: "Archive",
  restore: "Restore",
  archivedTeams: (count: number) => `Archived (${count})`,
  yearLabel: "Year",
  honourTitleLabel: "Honour",
  yearPlaceholder: "Year",
  titlePlaceholder: "What was achieved",
  groupLabel: (yearLabel: string) => `Honours for ${yearLabel}`,
  addHonour: "Add an honour",
  needsConfirming: "Needs confirming",
};

export const ATHLETICS_EMPTY_COPY = {
  teamsTitle: "No teams yet",
  teamsHint: "Add each sport with a photo.",
  addTeam: "Add a team",
  honoursTitle: "No honours yet",
  honoursHint: "List championships and achievements, newest first.",
  addHonour: "Add an honour",
};

export const TEAM_ISSUE_COPY: Record<TeamIssueKind, string> = {
  [TeamIssueKind.NoPhoto]: "No photo",
  [TeamIssueKind.NoCoach]: "No coach",
  [TeamIssueKind.NeedsConfirming]: "Needs confirming",
};

export const ATHLETICS_STATUS_BADGES: Record<AthleticsStatus, { label: string; color: string | null }> = {
  [AthleticsStatus.Draft]: { label: "Draft", color: "default" },
  [AthleticsStatus.Changed]: { label: "Changed", color: "gold" },
  [AthleticsStatus.Archived]: { label: "Archived", color: "default" },
  [AthleticsStatus.Published]: { label: "Published", color: null },
};
