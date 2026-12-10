import { ACADEMICS_COURSE_PATH } from "~constants";

import type { MaterialsCopy } from "./CoursesSection.types";

export const COURSE_ICON_SIZE = 16;
export const SEARCH_DEBOUNCE_MS = 250;
// From the Courses section to one course's page (ticket 87).
export const COURSE_PAGE_LINK = `../${ACADEMICS_COURSE_PATH}`;

// How many of a course's grades have something set.
export enum MaterialsCoverage {
  All = "all",
  Some = "some",
  None = "none",
}

export enum CategoryDialogMode {
  New = "new",
  Rename = "rename",
}

export const COURSES_COPY = {
  title: "Courses",
  loading: "Loading courses",
  searchPlaceholder: "Search courses",
  categoryChip: "Category",
  gradeChip: "Grade",
  allCategories: "All categories",
  allGrades: "All grades",
  addCourse: "Add course",
  addCourseTo: (categoryName: string) => `Add course to ${categoryName}`,
  addCategory: "Add category",
  noCategoriesTitle: "No categories yet",
  noCategoriesHint: "Courses sit in categories, like Sciences or Languages. Add a category, then add its courses.",
  renameCategory: "Rename category",
  renameCategoryNamed: (name: string) => `Rename ${name}`,
  archive: "Archive",
  archiveCategory: (name: string) => `Archive ${name}`,
  archiveCourse: (name: string) => `Archive ${name}`,
  reorderCategory: (name: string) => `Reorder ${name}`,
  reorderCourse: (name: string) => `Reorder ${name}`,
  openCourse: (name: string) => `Edit ${name}`,
  courseCount: (count: number) => (count === 1 ? "1 course" : `${count} courses`),
  emptyCategory: "No courses yet. Empty categories stay off the website.",
  noMatches: "No courses match these filters.",
  noGrades: "No grades yet",
  needsDescription: "Needs a description",
  newCourse: "New course",
  booksAll: "Books for all grades",
  booksSome: (count: number, total: number) => `Books for ${count} of ${total} grades`,
  booksNone: "No books yet",
  curriculumAll: "Curriculum for all grades",
  curriculumSome: (count: number, total: number) => `Curriculum for ${count} of ${total} grades`,
  curriculumNone: "No curriculum yet",
};

export const CATEGORY_DIALOG_COPY = {
  newTitle: "Add category",
  renameTitle: "Rename category",
  newConfirm: "Add category",
  renameConfirm: "Rename",
  cancel: "Cancel",
  nameLabel: "Name",
  namePlaceholder: "Sciences",
  nameField: "categoryName",
  iconLabel: "Icon",
  iconField: "icon",
  colourLabel: "Colour",
  colourField: "colour",
  previewLabel: "On the website",
};

export const BOOKS_COPY: MaterialsCopy = {
  all: COURSES_COPY.booksAll,
  some: COURSES_COPY.booksSome,
  none: COURSES_COPY.booksNone,
};

export const CURRICULUM_COPY: MaterialsCopy = {
  all: COURSES_COPY.curriculumAll,
  some: COURSES_COPY.curriculumSome,
  none: COURSES_COPY.curriculumNone,
};
