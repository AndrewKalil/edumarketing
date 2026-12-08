export interface CourseLevel {
  id: string;
  schoolId: string;
  heading: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface CourseSubject {
  id: string;
  schoolId: string;
  name: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface CourseCell {
  id: string;
  schoolId: string;
  subjectId: string;
  levelId: string;
  text: string;
}

// One school-day schedule, e.g. "Elementary" or "High school".
export interface TimetableSchedule {
  id: string;
  schoolId: string;
  heading: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface TimetableSlot {
  id: string;
  schoolId: string;
  scheduleId: string;
  // Free text on purpose: "7:45 am".
  timeText: string;
  activity: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

// What the grid builder reads. The public views leave out archived rows and so omit archivedAt.
export interface CourseGridAxisSource {
  id: string;
  sortOrder: number;
  archivedAt?: string | null;
}

export type CourseGridCellSource = Pick<CourseCell, "id" | "subjectId" | "levelId" | "text">;

export interface BuildCourseGridParams<TLevel extends CourseGridAxisSource, TSubject extends CourseGridAxisSource> {
  levels: TLevel[];
  subjects: TSubject[];
  cells: CourseGridCellSource[];
}

export interface CourseGridCell {
  cellId?: string;
  text: string;
}

export interface CourseGridRow<TSubject extends CourseGridAxisSource = CourseSubject> {
  subject: TSubject;
  cells: Record<string, CourseGridCell>;
}

export interface CourseGrid<
  TLevel extends CourseGridAxisSource = CourseLevel,
  TSubject extends CourseGridAxisSource = CourseSubject,
> {
  levels: TLevel[];
  rows: CourseGridRow<TSubject>[];
}

export interface Division {
  id: string;
  schoolId: string;
  parentId: string | null;
  name: string;
  leaderTitle: string | null;
  leaderPersonId: string | null;
  imageMediaId: string | null;
  description: string | null;
  showOnSite: boolean;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Grade {
  id: string;
  schoolId: string;
  divisionId: string;
  title: string;
  description: string | null;
  imageMediaId: string | null;
  showOnSite: boolean;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface CourseCategory {
  id: string;
  schoolId: string;
  name: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Course {
  id: string;
  schoolId: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  imageMediaId: string | null;
  showOnSite: boolean;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface CourseGrade {
  id: string;
  schoolId: string;
  courseId: string;
  gradeId: string;
  // One book per line, shown as typed.
  bookList: string | null;
  curriculumDocumentId: string | null;
}

// What the tree builder needs; the public views have fewer columns.
export interface DivisionTreeSource {
  id: string;
  parentId: string | null;
  sortOrder: number;
}

export interface DivisionNode<TDivision extends DivisionTreeSource> {
  division: TDivision;
  depth: number;
  children: DivisionNode<TDivision>[];
}

export interface GradeLabelSource {
  id: string;
  title: string;
  sortOrder: number;
}

// A grade title split into "<word> <number>", e.g. "Grade" and "7".
export interface GradeTitleParts {
  word: string;
  number: string;
}

export interface SharedMaterialsSource {
  bookList: string | null;
  curriculumDocumentId: string | null;
}

// The getters let admin rows (curriculumDocumentId) and public rows (curriculumPath) both fit.
export interface HasSharedMaterialsParams<TRow> {
  rows: TRow[];
  getBookList: (row: TRow) => string | null;
  getCurriculumKey: (row: TRow) => string | null;
}
