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
