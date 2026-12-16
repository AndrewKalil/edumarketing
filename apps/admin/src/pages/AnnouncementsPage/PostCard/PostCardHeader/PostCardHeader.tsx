import { formatShortDate } from "@edumarketing/domain";
import { Button, Tag, Tooltip } from "antd";
import { Archive, ArchiveRestore, House, Pencil, Trash2 } from "lucide-react";

import { AnnouncementStatusBadge, ComposerAuthor, FacebookShareButton, ListRowStatus, ListRowStatusKind } from "~components";
import { AnnouncementDisplayStatus } from "~services";

import { POST_CARD_COPY, POST_CARD_ICON_SIZE } from "../PostCard.constants";
import type { PostCardHeaderProps } from "./PostCardHeader.types";

const TOOLS_CLASS =
  "relative z-10 flex shrink-0 items-center gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100";

// Crest and name, date and the post's chips on the left; Edit, Archive/Restore and Delete on the right.
export const PostCardHeader = (props: PostCardHeaderProps) => {
  const {
    publishAt,
    timezone,
    slug,
    status,
    isPinned,
    isWelcome,
    isNew,
    hasPendingChanges,
    needsPhotoDescription,
    showAuthor,
    isArchived,
    canDelete,
    onOpen,
    onArchiveToggle,
    onWelcomeToggle,
    onDelete,
  } = props;
  const archiveLabel = isArchived ? POST_CARD_COPY.restore : POST_CARD_COPY.archive;

  return (
    <header className="flex items-start justify-between gap-2">
      <div className="pointer-events-none flex min-w-0 flex-col gap-1">
        {showAuthor && <ComposerAuthor />}
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[13px] text-[color:var(--color-muted)]">{formatShortDate(publishAt, timezone)}</span>
          {isPinned && <Tag className="!m-0">{POST_CARD_COPY.pinned}</Tag>}
          {isWelcome && <Tag className="!m-0" color="green">{POST_CARD_COPY.homeWelcome}</Tag>}
          {status !== AnnouncementDisplayStatus.Draft && <AnnouncementStatusBadge status={status} />}
          {isNew && <Tag className="!m-0" color="blue">{POST_CARD_COPY.isNew}</Tag>}
          {hasPendingChanges && !isNew && <Tag className="!m-0" color="gold">{POST_CARD_COPY.changed}</Tag>}
          {needsPhotoDescription && (
            <ListRowStatus kind={ListRowStatusKind.Attention} label={POST_CARD_COPY.needsPhotoDescription} />
          )}
        </div>
      </div>
      <div className={TOOLS_CLASS}>
        <FacebookShareButton slug={slug} status={status} iconSize={POST_CARD_ICON_SIZE} />
        <Tooltip title={POST_CARD_COPY.edit}>
          <Button
            type="text"
            aria-label={POST_CARD_COPY.editAnnouncement}
            icon={<Pencil size={POST_CARD_ICON_SIZE} aria-hidden="true" />}
            onClick={onOpen}
          />
        </Tooltip>
        <Tooltip title={isWelcome ? POST_CARD_COPY.removeWelcome : POST_CARD_COPY.makeWelcome}>
          <Button
            type="text"
            aria-pressed={isWelcome}
            aria-label={isWelcome ? POST_CARD_COPY.removeWelcomeAnnouncement : POST_CARD_COPY.makeWelcomeAnnouncement}
            icon={<House size={POST_CARD_ICON_SIZE} aria-hidden="true" />}
            onClick={onWelcomeToggle}
          />
        </Tooltip>
        <Tooltip title={archiveLabel}>
          <Button
            type="text"
            aria-label={isArchived ? POST_CARD_COPY.restoreAnnouncement : POST_CARD_COPY.archiveAnnouncement}
            icon={
              isArchived ? (
                <ArchiveRestore size={POST_CARD_ICON_SIZE} aria-hidden="true" />
              ) : (
                <Archive size={POST_CARD_ICON_SIZE} aria-hidden="true" />
              )
            }
            onClick={onArchiveToggle}
          />
        </Tooltip>
        {canDelete && (
          <Tooltip title={POST_CARD_COPY.delete}>
            <Button
              type="text"
              danger
              aria-label={POST_CARD_COPY.deleteAnnouncement}
              icon={<Trash2 size={POST_CARD_ICON_SIZE} aria-hidden="true" />}
              onClick={onDelete}
            />
          </Tooltip>
        )}
      </div>
    </header>
  );
};
