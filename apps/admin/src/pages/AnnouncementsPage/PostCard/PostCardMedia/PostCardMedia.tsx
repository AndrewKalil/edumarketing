import { Link, Paperclip } from "lucide-react";

import { POST_CARD_MEDIA_COPY, POST_CARD_MEDIA_ICON_SIZE } from "./PostCardMedia.constants";
import type { PostCardMediaProps } from "./PostCardMedia.types";

// The post's photo (16:9, cropped around its focus point) and its attachment rows.
export const PostCardMedia = (props: PostCardMediaProps) => {
  const { photo, linkUrl, hasDocument, documentName } = props;

  return (
    <>
      {photo !== null &&
        (photo.imageUrl === null ? (
          <div className="aspect-video rounded-lg bg-[color:var(--color-tint-1)]" />
        ) : (
          <img
            src={photo.imageUrl}
            alt={photo.isDecorative ? "" : photo.altText}
            className="aspect-video w-full rounded-lg object-cover"
            style={{ objectPosition: photo.focalPoint ?? undefined }}
          />
        ))}
      {hasDocument && (
        <div className="flex items-center gap-2 text-sm text-[color:var(--color-primary)]">
          <Paperclip size={POST_CARD_MEDIA_ICON_SIZE} aria-hidden="true" />
          <span className="truncate">{documentName ?? POST_CARD_MEDIA_COPY.attachment}</span>
        </div>
      )}
      {linkUrl !== null && (
        <div className="flex items-center gap-2 text-sm text-[color:var(--color-primary)]">
          <Link size={POST_CARD_MEDIA_ICON_SIZE} aria-hidden="true" />
          <span className="truncate">{linkUrl}</span>
        </div>
      )}
    </>
  );
};
