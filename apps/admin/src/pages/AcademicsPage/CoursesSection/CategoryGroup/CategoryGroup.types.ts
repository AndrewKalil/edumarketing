import type { CategoryEntry, CourseEntry } from "../CoursesSection.types";

export interface CategoryGroupProps {
  entry: CategoryEntry;
  isReadOnly: boolean;
  // Off while a filter is set: the list is partial then.
  isDragDisabled: boolean;
  onAddCourse: (categoryId: string) => void;
  onRename: (categoryId: string) => void;
  onArchive: (categoryId: string) => void;
  onOpenCourse: (courseId: string) => void;
  onArchiveCourse: (courseId: string) => void;
  onReorderCourses: (entries: CourseEntry[]) => void;
}
