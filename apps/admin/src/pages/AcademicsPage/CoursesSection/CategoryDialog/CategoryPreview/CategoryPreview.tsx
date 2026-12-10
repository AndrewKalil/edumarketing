import { CategoryBadge } from "~components";

import { CATEGORY_DIALOG_COPY } from "../../CoursesSection.constants";
import type { CategoryPreviewProps } from "./CategoryPreview.types";

// How the subject area will look on the website: badge and name.
export const CategoryPreview = (props: CategoryPreviewProps) => {
  const { name, icon, colour } = props;

  return (
    <div className="flex items-center gap-3 rounded-lg bg-[color:var(--color-tint-2)] px-4 py-3" aria-label={CATEGORY_DIALOG_COPY.previewLabel}>
      <CategoryBadge icon={icon} colour={colour} />
      <span className="truncate text-base font-semibold text-[color:var(--color-ink)]">{name.trim() || CATEGORY_DIALOG_COPY.namePlaceholder}</span>
    </div>
  );
};
