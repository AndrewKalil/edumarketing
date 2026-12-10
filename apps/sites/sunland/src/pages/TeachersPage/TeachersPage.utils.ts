import { getPersonDisplayName } from "@edumarketing/domain";

import type { Person } from "~services";

import { TEACHER_ROLES } from "./TeachersPage.constants";

// Teachers and lead teachers, in the order the school set, then by name.
export const getTeachers = (people: Person[]): Person[] =>
  people
    .filter(({ role }) => TEACHER_ROLES.includes(role))
    .sort(
      (first, second) =>
        first.sortOrder - second.sortOrder || getPersonDisplayName(first).localeCompare(getPersonDisplayName(second)),
    );
