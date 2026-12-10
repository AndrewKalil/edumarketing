export const ACADEMICS_COPY = {
  title: "Academics",
};

export const DIVISION_COPY = {
  ledBy: (leader: string) => `Led by ${leader}.`,
  coursesFor: (grade: string) => `Courses for ${grade}`,
};

export const COURSES_PAGE_COPY = {
  title: "Courses",
  lede: "Every course we teach, by subject area. Choose a grade to see what is taught in it.",
};

export const SUBJECT_AREAS_COPY = {
  heading: "Courses",
  lede: "We teach courses across these subject areas.",
  seeAll: "See all courses",
  courseCount: (count: number) => (count === 1 ? "1 course" : `${count} courses`),
};

export const COURSES_COPY = {
  grade: "Grade",
  allGrades: "All grades",
  subjectArea: "Subject area",
  allSubjectAreas: "All subject areas",
  details: "Details",
  noCoursesFor: (grade: string) => `No courses for ${grade} yet.`,
  emptyTitle: "Course list being updated",
  emptyText: "Contact the office for the current list of subjects.",
};

export const COURSE_PAGE_COPY = {
  subjectArea: "Subject area",
  taughtIn: "Taught in",
  materials: "Books and curriculum",
  gradeTabs: "Grades",
  noBooksFor: (grade: string) => `No books listed for ${grade} yet.`,
  noBooks: "No books listed yet.",
  moreIn: (category: string) => `More in ${category}`,
  backToCourses: "Courses",
  allInCategory: (category: string) => `All ${category} courses`,
};

export const SCHOOL_DAY_COPY = {
  heading: "The school day",
  note: "Monday to Friday, 8:25 am to 3:00 pm.",
  notes: [
    "Devotion is held every day for the whole school. Students arriving after 8:20 am sign in at the school office.",
    "Exams: GLAT in Grades 3 and 6, BJC in Grade 9, BGCSE in Grade 12.",
  ],
  emptyTitle: "School day times",
  emptyText: "Times for the school day will be posted soon.",
};
