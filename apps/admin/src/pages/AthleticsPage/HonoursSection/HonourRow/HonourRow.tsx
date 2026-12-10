import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Star } from "lucide-react";

import { ListRowStatus, ListRowStatusKind } from "~components";

import { HONOUR_EXCERPT_LENGTH, HONOUR_ICON_SIZE, HONOURS_COPY } from "../HonoursSection.constants";
import { getExcerpt } from "../HonoursSection.utils";
import { HonourThumbnail } from "../HonourThumbnail";
import { useHonourRow } from "./HonourRow.hooks";
import type { HonourRowProps } from "./HonourRow.types";

// One honour: photo, title, a short excerpt and its one exception. The row opens the honour; Archive (or
// Restore, in the Archived view) sits beside it.
export const HonourRow = (props: HonourRowProps) => {
  const { entry, isReadOnly, isArchivedView, toolClassName } = props;
  const { onOpenHandler, onArchiveHandler, onRestoreHandler } = useHonourRow(props);
  const title = entry.title.trim() || HONOURS_COPY.untitled;

  return (
    <div className="flex min-w-0 items-center gap-1">
      <button
        type="button"
        aria-label={HONOURS_COPY.openHonour(title)}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-1 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)]"
        onClick={onOpenHandler}
      >
        <HonourThumbnail imageMediaId={entry.imageMediaId} />
        <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium text-[color:var(--color-ink)]">{title}</span>
            <span className="truncate text-[13px] text-[color:var(--color-muted)]">
              {getExcerpt(entry.description, HONOUR_EXCERPT_LENGTH)}
            </span>
          </span>
          {isArchivedView && <ListRowStatus kind={ListRowStatusKind.Hidden} label="" />}
          {!isArchivedView && entry.needsPhoto && (
            <ListRowStatus kind={ListRowStatusKind.Attention} label={HONOURS_COPY.needsPhoto} />
          )}
          {!isArchivedView && entry.isFeatured && !entry.needsPhoto && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[13px] text-[color:var(--color-ink)]">
              <Star size={HONOUR_ICON_SIZE - 2} aria-hidden="true" />
              {HONOURS_COPY.featured}
            </span>
          )}
        </span>
      </button>
      {!isReadOnly && !isArchivedView && (
        <Tooltip title={HONOURS_COPY.archive}>
          <Button
            type="text"
            aria-label={HONOURS_COPY.archiveHonour(title)}
            icon={<Archive size={HONOUR_ICON_SIZE} aria-hidden="true" />}
            className={toolClassName}
            onClick={onArchiveHandler}
          />
        </Tooltip>
      )}
      {!isReadOnly && isArchivedView && (
        <Tooltip title={HONOURS_COPY.restore}>
          <Button
            type="text"
            aria-label={HONOURS_COPY.restoreHonour(title)}
            icon={<ArchiveRestore size={HONOUR_ICON_SIZE} aria-hidden="true" />}
            className={toolClassName}
            onClick={onRestoreHandler}
          />
        </Tooltip>
      )}
    </div>
  );
};
