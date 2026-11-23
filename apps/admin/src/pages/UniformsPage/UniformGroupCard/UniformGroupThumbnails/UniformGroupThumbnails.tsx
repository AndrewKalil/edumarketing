import { UNIFORM_THUMBNAIL_LIMIT } from "../../UniformsPage.constants";
import type { UniformGroupThumbnailsProps } from "./UniformGroupThumbnails.types";

// A few small photos of a collapsed group, so it is recognisable at a glance. Decorative: the row names the group.
export const UniformGroupThumbnails = (props: UniformGroupThumbnailsProps) => {
  const { imageUrls } = props;

  return (
    <span className="hidden items-center gap-1 sm:flex" aria-hidden="true">
      {imageUrls.slice(0, UNIFORM_THUMBNAIL_LIMIT).map((imageUrl) => (
        <img
          key={imageUrl}
          src={imageUrl}
          alt=""
          className="h-10 w-6 rounded-sm border border-solid border-[color:var(--color-line)] object-cover object-top"
        />
      ))}
    </span>
  );
};
