import cn from "classnames";

import { useImagePreview } from "../../../ImageField";
import type { PostPreviewPhotoProps } from "./PostPreviewPhoto.types";

// The post's photo with its description, cropped around its focus point.
export const PostPreviewPhoto = (props: PostPreviewPhotoProps) => {
  const { mediaId, className } = props;
  const { row, imageUrl } = useImagePreview(mediaId);

  if (row === null || imageUrl === null) return <div className={cn("bg-[color:var(--color-tint-1)]", className)} />;

  return (
    <img
      src={imageUrl}
      alt={row.isDecorative ? "" : (row.altText ?? "")}
      className={cn("w-full object-cover", className)}
      style={{ objectPosition: row.focalPoint ?? undefined }}
    />
  );
};
