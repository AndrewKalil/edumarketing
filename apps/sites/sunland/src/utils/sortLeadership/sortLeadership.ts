import { PersonCategory } from "@edumarketing/domain";

import type { Person } from "~services";

import { MAX_STUDENT_LEADERS } from "./sortLeadership.constants";

const byOrder = (first: Person, second: Person): number =>
  first.sortOrder - second.sortOrder || first.fullName.localeCompare(second.fullName);

// The view already limits students to the current year with recorded consent.
export const getStudentLeaders = (people: Person[]): Person[] =>
  people
    .filter((person) => person.category === PersonCategory.Student)
    .sort(byOrder)
    .slice(0, MAX_STUDENT_LEADERS);

