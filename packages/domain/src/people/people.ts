import { PersonCategory, PersonRole } from "../enums";
import { PERSON_PLURAL_TITLES, PERSON_TITLE_TABLE, STAFF_ROLES, STUDENT_ROLES } from "./people.constants";
import type { PersonGender } from "../enums";
import type {
  GetCoursesOfPersonOptions,
  PersonCourseSource,
  PersonNameSource,
  PersonOption,
  PersonPrincipalSource,
  PersonTitleSource,
} from "./people.types";

// A manual title wins; blank text is ignored. Never guesses gender: unspecified uses the neutral wording.
export const getPersonTitle = (person: PersonTitleSource): string => {
  const override = person.displayTitle?.trim();
  if (override) return override;
  return person.isPlural ? PERSON_PLURAL_TITLES[person.role] : PERSON_TITLE_TABLE[person.role][person.gender];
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

// The courses a person teaches, in course order then name. A link whose course is missing is skipped.
export const getCoursesOfPerson = <TCourse extends PersonCourseSource>(
  options: GetCoursesOfPersonOptions<TCourse>,
): TCourse[] => {
  const { personId, links, courses } = options;
  const courseIds = new Set(links.filter((link) => link.personId === personId).map((link) => link.courseId));
  return courses
    .filter((course) => courseIds.has(course.id))
    .sort((first, second) => first.sortOrder - second.sortOrder || first.name.localeCompare(second.name));
};
