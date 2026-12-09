import { GraduationCap } from "lucide-react";

import { GRADE_ICON_SIZE } from "../GradesSection.constants";
import { useGradeThumbnail } from "./GradeThumbnail.hooks";
import type { GradeThumbnailProps } from "./GradeThumbnail.types";

// The grade's photo, small and rounded; a tinted tile with a cap when there is none.
export const GradeThumbnail = (props: GradeThumbnailProps) => {
  const { imageUrl } = useGradeThumbnail(props);

  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[color:var(--color-tint-1)] text-[color:var(--color-primary)]"
    >
      {imageUrl === null ? (
        <GraduationCap size={GRADE_ICON_SIZE} />
      ) : (
        <img src={imageUrl} alt="" className="h-full w-full object-cover" />
      )}
    </span>
  );
};
