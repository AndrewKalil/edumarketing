import { PersonCategory, PersonRole } from "../enums";
import { PERSON_TITLE_TABLE, STAFF_ROLES, STUDENT_ROLES } from "./people.constants";
import type { PersonGender } from "../enums";
import type { PersonNameSource, PersonOption, PersonPrincipalSource, PersonTitleSource } from "./people.types";

// A manual title wins; blank text is ignored. Never guesses gender: unspecified uses the neutral wording.
export const getPersonTitle = (person: PersonTitleSource): string => {
  const override = person.displayTitle?.trim();
  return override ? override : PERSON_TITLE_TABLE[person.role][person.gender];
};

export const getPersonDisplayName = (person: PersonNameSource): string =>
  [person.honorific?.trim(), person.fullName.trim()].filter(Boolean).join(" ");

// The role choices for a category, worded for the chosen gender ("Head girl" / "Head boy" / "Head prefect").
export const getPersonRoleOptions = (category: PersonCategory, gender: PersonGender): PersonOption[] => {
  const roles = category === PersonCategory.Student ? STUDENT_ROLES : STAFF_ROLES;
  return roles.map((role) => ({ value: role, label: PERSON_TITLE_TABLE[role][gender] }));
};

// The first other live person marked principal, in website order, or null. The home page shows only the first.
export const getDuplicatePrincipal = (
  people: PersonPrincipalSource[],
  personId: string,
): PersonPrincipalSource | null => {
  const others = people
    .filter(
      (person) =>
        person.id !== personId &&
        person.category === PersonCategory.Staff &&
        person.role === PersonRole.Principal &&
        person.archivedAt === null,
    )
    .sort((first, second) => first.sortOrder - second.sortOrder);
  return others[0] ?? null;
};
