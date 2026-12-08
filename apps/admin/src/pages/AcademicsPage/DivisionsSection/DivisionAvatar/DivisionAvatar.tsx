import cn from "classnames";

import { getInitials } from "../DivisionsSection.utils";
import { DIVISION_AVATAR_SIZE_CLASSES } from "./DivisionAvatar.constants";
import { useDivisionAvatar } from "./DivisionAvatar.hooks";
import type { DivisionAvatarProps } from "./DivisionAvatar.types";

// The leader's round photo, else their initials, else a dashed empty circle when nobody leads the division.
export const DivisionAvatar = (props: DivisionAvatarProps) => {
  const { name, size } = props;
  const { imageUrl } = useDivisionAvatar(props);

  if (imageUrl === null && name === null) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "block shrink-0 border border-dashed border-[color:var(--color-line)] bg-[color:var(--color-white)]",
          DIVISION_AVATAR_SIZE_CLASSES[size],
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden bg-[color:var(--color-tint-1)] font-semibold text-[color:var(--color-primary)]",
        DIVISION_AVATAR_SIZE_CLASSES[size],
      )}
    >
      {imageUrl === null ? getInitials(name ?? "") : <img src={imageUrl} alt="" className="h-full w-full object-cover object-top" />}
    </span>
  );
};
