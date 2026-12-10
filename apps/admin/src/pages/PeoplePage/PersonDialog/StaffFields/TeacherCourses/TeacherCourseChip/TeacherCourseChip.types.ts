import type { Course } from "~services";

export interface TeacherCourseChipProps {
  course: Course;
  isTaught: boolean;
  isReadOnly: boolean;
  onToggle: (courseId: string) => void;
}
