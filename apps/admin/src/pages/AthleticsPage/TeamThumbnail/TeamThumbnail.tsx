import cn from "classnames";

import { TEAM_THUMBNAIL_SIZE_CLASSES } from "./TeamThumbnail.constants";
import { useTeamThumbnail } from "./TeamThumbnail.hooks";
import type { TeamThumbnailProps } from "./TeamThumbnail.types";

// A 16:9 team photo, or a quiet empty tile when there is none.
export const TeamThumbnail = (props: TeamThumbnailProps) => {
  const { size } = props;
  const { imageUrl } = useTeamThumbnail(props);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex aspect-video shrink-0 items-center justify-center overflow-hidden rounded-md bg-[color:var(--color-tint-2)]",
        TEAM_THUMBNAIL_SIZE_CLASSES[size],
      )}
    >
      {imageUrl && <img src={imageUrl} alt="" className="h-full w-full object-cover" />}
    </span>
  );
};
