import type { PublicCourse, Person, PublicPersonCourse } from "~services";

export interface TeachersData {
  people: Person[];
  courses: PublicCourse[];
  personCourses: PublicPersonCourse[];
}

export interface Teacher {
  person: Person;
  courses: PublicCourse[];
}
