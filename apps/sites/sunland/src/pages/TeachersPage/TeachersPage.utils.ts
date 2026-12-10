import { getCoursesOfPerson, getPersonDisplayName } from "@edumarketing/domain";

import { getCourses, getPeople, getPersonCourses } from "~services";

import { TEACHER_ROLES } from "./TeachersPage.constants";
import type { Teacher, TeachersData } from "./TeachersPage.types";

export const getTeachersPageData = async (): Promise<TeachersData> => {
  const [people, courses, personCourses] = await Promise.all([getPeople(), getCourses(), getPersonCourses()]);
  return { people, courses, personCourses };
};

// Teachers and lead teachers, in the order the school set, then by name, each with the courses they teach.
export const getTeachers = (data: TeachersData | undefined): Teacher[] => {
  if (!data) return [];
  const { people, courses, personCourses } = data;
  return people
    .filter(({ role }) => TEACHER_ROLES.includes(role))
    .sort(
      (first, second) =>
        first.sortOrder - second.sortOrder || getPersonDisplayName(first).localeCompare(getPersonDisplayName(second)),
    )
    .map((person) => ({
      person,
      courses: getCoursesOfPerson({
        personId: person.id,
        links: personCourses.map((link) => ({ ...link, schoolId: "" })),
        courses,
      }),
    }));
};
