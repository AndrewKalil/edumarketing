import type { PersonEntry } from "../../PeoplePage.types";

export interface ConsentCardProps {
  entry: PersonEntry;
  // A person made in this draft was never live, so removing consent needs no confirmation and no archive.
  isNewPerson: boolean;
}
