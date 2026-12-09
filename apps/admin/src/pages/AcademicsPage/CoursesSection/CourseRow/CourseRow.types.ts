import type { CourseEntry } from "../CoursesSection.types";

export interface CourseRowProps {
  entry: CourseEntry;
  isReadOnly: boolean;
  // The group's hover-tool class, so Archive shows with the drag handle.
  toolClassName: string;
  onOpen: (courseId: string) => void;
  onArchive: (courseId: string) => void;
}
