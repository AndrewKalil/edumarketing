import { AnnouncementPostKind, getAnnouncementPostKind, isAnnouncementPostValid } from "@edumarketing/domain";

import { ComposerAuthor } from "../../ComposerAuthor";
import { PostPreviewMarkdown } from "../PostPreviewMarkdown";
import { PostPreviewPhoto } from "../PostPreviewPhoto";
import { POST_PREVIEW_FEED_COPY } from "./PostPreviewFeed.constants";
import type { PostPreviewFeedProps } from "./PostPreviewFeed.types";

// A feed card: author, then headline and text, then photo. A photo-only post is just the photo.
export const PostPreviewFeed = (props: PostPreviewFeedProps) => {
  const { announcement } = props;
  const { title, subtitle, bodyMd, imageMediaId, linkUrl, documentId, isPinned } = announcement;
  const hasImage = imageMediaId !== null;
  const fields = { title, bodyMd };

  if (!isAnnouncementPostValid(fields, hasImage)) {
    return <p className="m-0 text-sm text-[color:var(--color-muted)]">{POST_PREVIEW_FEED_COPY.empty}</p>;
  }

  const kind = getAnnouncementPostKind(fields, hasImage);

  return (
    <article className="flex flex-col gap-3 overflow-hidden rounded-lg bg-white p-4">
      {kind !== AnnouncementPostKind.PhotoOnly && (
        <>
          <div className="flex items-center justify-between gap-2">
            <ComposerAuthor />
            {isPinned && <span className="text-xs text-[color:var(--color-muted)]">{POST_PREVIEW_FEED_COPY.pinned}</span>}
          </div>
          {title !== "" && <h4 className="m-0 text-lg font-semibold text-[color:var(--color-ink)]">{title}</h4>}
          {subtitle !== "" && <p className="m-0 text-base text-[color:var(--color-muted)]">{subtitle}</p>}
          {bodyMd !== "" && <PostPreviewMarkdown text={bodyMd} />}
        </>
      )}
      {hasImage && <PostPreviewPhoto mediaId={imageMediaId} className="aspect-video rounded-lg" />}
      {(linkUrl !== null || documentId !== null) && (
        <div className="flex flex-wrap gap-3 text-sm text-[color:var(--color-primary)]">
          {linkUrl !== null && <span>{POST_PREVIEW_FEED_COPY.link}</span>}
          {documentId !== null && <span>{POST_PREVIEW_FEED_COPY.attachment}</span>}
        </div>
      )}
    </article>
  );
};
