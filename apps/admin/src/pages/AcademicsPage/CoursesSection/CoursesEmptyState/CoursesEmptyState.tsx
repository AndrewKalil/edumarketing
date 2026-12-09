import { Button } from "antd";
import { Plus } from "lucide-react";

import { COURSE_ICON_SIZE, COURSES_COPY } from "../CoursesSection.constants";
import type { CoursesEmptyStateProps } from "./CoursesEmptyState.types";

// No categories yet: courses live in categories, so the first step is a category.
export const CoursesEmptyState = (props: CoursesEmptyStateProps) => {
  const { isReadOnly, onAddCategory } = props;

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{COURSES_COPY.noCategoriesTitle}</h2>
      <p className="m-0 max-w-[48ch] text-sm text-[color:var(--color-muted)]">{COURSES_COPY.noCategoriesHint}</p>
      <Button
        type="primary"
        disabled={isReadOnly}
        icon={<Plus size={COURSE_ICON_SIZE} aria-hidden="true" />}
        onClick={onAddCategory}
      >
        {COURSES_COPY.addCategory}
      </Button>
    </div>
  );
};
