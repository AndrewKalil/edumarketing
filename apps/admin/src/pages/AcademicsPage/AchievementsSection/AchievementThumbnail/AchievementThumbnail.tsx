import { useAchievementThumbnail } from "./AchievementThumbnail.hooks";
import type { AchievementThumbnailProps } from "./AchievementThumbnail.types";

// A small 16:9 photo, or a quiet empty tile when there is none.
export const AchievementThumbnail = (props: AchievementThumbnailProps) => {
  const { imageUrl } = useAchievementThumbnail(props);

  return (
    <span
      aria-hidden="true"
      className="flex aspect-video w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[color:var(--color-tint-2)]"
    >
      {imageUrl && <img src={imageUrl} alt="" className="h-full w-full object-cover" />}
    </span>
  );
};
