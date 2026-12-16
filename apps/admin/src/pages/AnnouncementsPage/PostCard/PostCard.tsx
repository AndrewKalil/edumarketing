import { AnnouncementPostKind, getAnnouncementPostKind } from "@edumarketing/domain";

import { POST_CARD_COPY } from "./PostCard.constants";
import { usePostCard } from "./PostCard.hooks";
import { PostCardHeader } from "./PostCardHeader";
import { PostCardMedia } from "./PostCardMedia";
import type { PostCardProps } from "./PostCard.types";

// One announcement as families see it: author, headline and text, then photo or attachment. A photo-only post
// shows only its photo. The whole card opens the composer; tools show on hover and focus.
export const PostCard = (props: PostCardProps) => {
  const { entry, timezone, documentName } = props;
  const { announcement, status, hasPendingChanges, isNew } = entry;
  const { slug, title, bodyMd, imageMediaId, linkUrl, isPinned, isWelcome, publishAt } = announcement;
  const { photo, isArchived, canDelete, onOpenHandler, onArchiveToggleHandler, onWelcomeToggleHandler, onDeleteHandler } =
    usePostCard(props);
  const kind = getAnnouncementPostKind({ title, bodyMd }, imageMediaId !== null);
  const isPhotoOnly = kind === AnnouncementPostKind.PhotoOnly;
  const isEmpty = title === "" && bodyMd === "" && imageMediaId === null;

  return (
    <article className="group relative flex flex-col gap-3 rounded-2xl border border-solid border-[color:var(--color-row-line)] bg-white p-4 hover:bg-[color:var(--color-row-hover)]">
      <button
        type="button"
        aria-label={POST_CARD_COPY.open(title || POST_CARD_COPY.untitled)}
        className="absolute inset-0 cursor-pointer rounded-2xl border-0 bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)]"
        onClick={onOpenHandler}
      />
      <PostCardHeader
        publishAt={publishAt}
        timezone={timezone}
        slug={slug}
        status={status}
        isPinned={isPinned}
        isWelcome={isWelcome}
        isNew={isNew}
        hasPendingChanges={hasPendingChanges}
        needsPhotoDescription={photo?.needsDescription ?? false}
        showAuthor={!isPhotoOnly}
        isArchived={isArchived}
        canDelete={canDelete}
        onOpen={onOpenHandler}
        onArchiveToggle={onArchiveToggleHandler}
        onWelcomeToggle={onWelcomeToggleHandler}
        onDelete={onDeleteHandler}
      />
      <div className="pointer-events-none flex flex-col gap-3">
        {isEmpty && <p className="m-0 text-sm text-[color:var(--color-muted)]">{POST_CARD_COPY.untitled}</p>}
        {!isPhotoOnly && title !== "" && (
          <h3 className="m-0 text-lg font-semibold text-[color:var(--color-ink)]">{title}</h3>
        )}
        {!isPhotoOnly && bodyMd !== "" && (
          <p className="m-0 line-clamp-6 whitespace-pre-wrap text-sm text-[color:var(--color-ink)]">{bodyMd}</p>
        )}
        <PostCardMedia photo={photo} linkUrl={linkUrl} documentName={documentName} hasDocument={announcement.documentId !== null} />
      </div>
    </article>
  );
};
