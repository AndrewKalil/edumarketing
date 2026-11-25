import cn from "classnames";

import { getInitials } from "../PeoplePage.utils";
import { PERSON_AVATAR_SIZE_CLASSES } from "./PersonAvatar.constants";
import { usePersonAvatar } from "./PersonAvatar.hooks";
import type { PersonAvatarProps } from "./PersonAvatar.types";

// A 4:5 photo, or an initials tile when there is no photo (the same fallback as the public site).
export const PersonAvatar = (props: PersonAvatarProps) => {
  const { name, size } = props;
  const { imageUrl } = usePersonAvatar(props);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex aspect-[4/5] shrink-0 items-center justify-center overflow-hidden rounded-md bg-[color:var(--color-tint-2)] font-semibold text-[color:var(--color-primary)]",
        PERSON_AVATAR_SIZE_CLASSES[size],
      )}
    >
      {imageUrl ? <img src={imageUrl} alt="" className="h-full w-full object-cover object-top" /> : getInitials(name)}
    </span>
  );
};
