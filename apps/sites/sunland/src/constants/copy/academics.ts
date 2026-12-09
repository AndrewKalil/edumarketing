export const ACADEMICS_COPY = {
  title: "Academics",
  lede: "Sunland is two schools on one campus: an elementary school from pre-K to Grade 6, and a high school from Grade 7 to Grade 12.",
};

export const ACADEMICS_PHOTO = {
  src: "/images/home/science.jpg",
  alt: "A teacher and elementary students testing a science experiment",
  position: "center 35%",
  caption: "A hands-on science lesson in the elementary school.",
};

export const DIVISION_COPY = {
  ledBy: (leader: string) => `Led by ${leader}.`,
  coursesFor: (grade: string) => `Courses for ${grade}`,
};

export const COURSES_COPY = {
  heading: "Courses",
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
};

export const SCHOOL_DAY_COPY = {
  heading: "The school day",
  note: "Monday to Friday. [Confirm times.]",
  notes: [
    "Chapel is held every [day] for the whole school. Students arriving after 8:20 am sign in at the school office.",
    "Exams: GLAT in Grades 3 and 6, BJC in Grade 9, BGCSE in Grade 12.",
  ],
  emptyTitle: "School day times",
  emptyText: "Times for the school day will be posted soon.",
};
