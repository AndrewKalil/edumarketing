import { Tooltip } from "antd";
import { BookOpen, FileText } from "lucide-react";

import { BOOKS_COPY, COURSE_ICON_SIZE, CURRICULUM_COPY } from "../CoursesSection.constants";
import { getMaterialsIconClassName, getMaterialsLabel } from "../CoursesSection.utils";
import type { MaterialsIconsProps } from "./MaterialsIcons.types";

// Book and document icons: green when every grade of the course has books / a curriculum, grey otherwise.
export const MaterialsIcons = (props: MaterialsIconsProps) => {
  const { books, curriculum } = props;
  const booksLabel = getMaterialsLabel(books, BOOKS_COPY);
  const curriculumLabel = getMaterialsLabel(curriculum, CURRICULUM_COPY);

  return (
    <span className="flex shrink-0 items-center gap-1">
      <Tooltip title={booksLabel}>
        <span role="img" aria-label={booksLabel} className={getMaterialsIconClassName(books)}>
          <BookOpen size={COURSE_ICON_SIZE} aria-hidden="true" />
        </span>
      </Tooltip>
      <Tooltip title={curriculumLabel}>
        <span role="img" aria-label={curriculumLabel} className={getMaterialsIconClassName(curriculum)}>
          <FileText size={COURSE_ICON_SIZE} aria-hidden="true" />
        </span>
      </Tooltip>
    </span>
  );
};
