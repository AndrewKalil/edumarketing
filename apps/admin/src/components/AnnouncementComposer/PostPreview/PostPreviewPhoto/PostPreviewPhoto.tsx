import cn from "classnames";

import { useImagePreview } from "../../../ImageField";
import type { PostPreviewPhotoProps } from "./PostPreviewPhoto.types";

// The post's photo with its description, cropped around its focus point. With `hasCaption` the description
// is also shown under the photo as plain text.
export const PostPreviewPhoto = (props: PostPreviewPhotoProps) => {
  const { mediaId, className, hasCaption = false } = props;
  const { row, imageUrl } = useImagePreview(mediaId);

  if (row === null || imageUrl === null) return <div className={cn("bg-[color:var(--color-tint-1)]", className)} />;

  const altText = row.isDecorative ? "" : (row.altText ?? "");

  return (
    <figure className="m-0 flex flex-col gap-1">
      <img
        src={imageUrl}
        alt={altText}
        className={cn("w-full object-cover", className)}
        style={{ objectPosition: row.focalPoint ?? undefined }}
      />
      {hasCaption && altText !== "" && (
        <figcaption className="text-xs text-[color:var(--color-muted)]">{altText}</figcaption>
      )}
    </figure>
  );
};
