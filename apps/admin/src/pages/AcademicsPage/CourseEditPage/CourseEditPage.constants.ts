export const COURSE_PAGE_ICON_SIZE = 16;
export const COURSE_ACTION_ICON_SIZE = 15;
export const BOOK_LIST_ROWS = 6;
export const DESCRIPTION_ROWS = 4;
// The book list of each grade gets its own input id, so the label never points at another grade's field.
export const BOOK_LIST_INPUT_PREFIX = "book_list_";

export const COURSE_PAGE_COPY = {
  loading: "Loading course",
  notFound: "This course does not exist or was archived.",
  backToCourses: "Courses",
  untitled: "New course",
  detailsTitle: "Course",
  nameLabel: "Course name",
  categoryLabel: "Category",
  descriptionLabel: "Description",
  showOnSiteLabel: "Show on website",
  showOnSiteHelp: "Hidden courses stay here but leave the Academics page.",
  photoLabel: "Photo (optional)",
  photoHelp: "Shown at the top of the course page.",
  gradesTitle: "Grades and materials",
  gradesSubtitle: "Pick the grades this course is taught in, then set each grade's books and curriculum.",
  taughtIn: "Taught in",
  noGrades: "No grades yet",
  noSchoolGrades: "Add grades in the Grades section first.",
  otherGrades: "Other grades",
  gradeListLabel: "Grades this course is taught in",
  copyToOtherGrades: "Copy to other grades",
  bookListLabel: "Book list",
  bookListHelp: "One book per line. The website lists them exactly as typed.",
  curriculumLabel: "Curriculum",
  curriculumHelp: "The website offers a download only for grades that have one.",
  removeGradeTitle: (gradeTitle: string) => `Remove ${gradeTitle}?`,
  removeGradeContent: "Its book list and curriculum link are removed too.",
  removeGradeOk: "Remove",
  cancel: "Cancel",
  hasBooks: "Has a book list",
  noBooks: "No book list yet",
  hasCurriculum: "Has a curriculum",
  noCurriculum: "No curriculum yet",
  copyDialogTitle: (gradeTitle: string) => `Copy ${gradeTitle}'s books and curriculum`,
  copyDialogHint: "Replaces the book list and curriculum of the grades you tick.",
  copyDialogOk: "Copy",
  copyNameSuffix: "(copy)",
  copySlugSuffix: "copy",
};

export const COURSE_ACTIONS_COPY = {
  archive: "Archive",
  duplicate: "Duplicate",
  delete: "Delete",
  deleteDisabled: "Delete (archive it first)",
  confirmTitle: "Delete this course?",
  confirmContent: "It was made in your draft and is removed from it, with its grades.",
  confirmOk: "Delete",
  confirmCancel: "Cancel",
};
