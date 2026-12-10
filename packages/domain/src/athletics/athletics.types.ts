import type { EventCategory } from "../enums";
import type { PersonNameSource } from "../people";

export interface Team {
  id: string;
  schoolId: string;
  name: string;
  groupsText: string | null;
  coachPersonId: string | null;
  coachName: string | null;
  imageMediaId: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Honour {
  id: string;
  schoolId: string;
  yearLabel: string;
  title: string;
  description: string | null;
  imageMediaId: string | null;
  isFeatured: boolean;
  teamId: string | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

// What grouping reads from an honour. The public view has no draft fields.
export type HonourOrderSource = Pick<Honour, "yearLabel" | "sortOrder">;

export interface HonourYearGroup<THonour extends HonourOrderSource = Honour> {
  yearLabel: string;
  honours: THonour[];
}

export interface TeamCoachSource {
  coachPersonId: string | null;
  coachName: string | null;
}

export interface TeamCoachPerson extends PersonNameSource {
  id: string;
}

export interface EventTeamSource {
  category: EventCategory;
  teamId: string | null;
}

export interface EventTeamLink {
  teamName: string;
  // The public path of the team's box, hash included.
  path: string;
}
