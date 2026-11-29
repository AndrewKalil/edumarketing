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

export interface BuildCourseGridParams {
  levels: CourseLevel[];
  subjects: CourseSubject[];
  cells: CourseCell[];
}

export interface CourseGridCell {
  cellId?: string;
  text: string;
}

export interface CourseGridRow {
  subject: CourseSubject;
  cells: Record<string, CourseGridCell>;
}

export interface CourseGrid {
  levels: CourseLevel[];
  rows: CourseGridRow[];
}
