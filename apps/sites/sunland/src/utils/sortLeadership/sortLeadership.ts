import { PersonCategory, PersonRole } from "@edumarketing/domain";

import type { Person } from "~services";

import { LEADERSHIP_ROLES, MAX_STUDENT_LEADERS } from "./sortLeadership.constants";

const byOrder = (first: Person, second: Person): number =>
  first.sortOrder - second.sortOrder || first.fullName.localeCompare(second.fullName);

// The view already limits students to the current year with recorded consent.
export const getStudentLeaders = (people: Person[]): Person[] =>
  people
    .filter((person) => person.category === PersonCategory.Student)
    .sort(byOrder)
    .slice(0, MAX_STUDENT_LEADERS);

export const getPrincipal = (people: Person[]): Person | null =>
  people
    .filter((person) => person.category === PersonCategory.Staff && person.role === PersonRole.Principal)
    .sort(byOrder)[0] ?? null;

export const getStaffLeaders = (people: Person[]): Person[] =>
  people
    .filter((person) => person.category === PersonCategory.Staff && LEADERSHIP_ROLES.includes(person.role))
    .sort((first, second) => LEADERSHIP_ROLES.indexOf(first.role) - LEADERSHIP_ROLES.indexOf(second.role) || byOrder(first, second));
