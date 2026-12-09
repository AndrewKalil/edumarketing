import { useCallback } from "react";
import { GALLERY_HOME_PIN_LIMIT } from "@edumarketing/domain";
import { Button, Tag, Tooltip } from "antd";
import cn from "classnames";
import { Archive, Star } from "lucide-react";

import { GALLERY_ICON_SIZE, GALLERY_PAGE_COPY } from "../GalleryPage.constants";
import { getPhotoName } from "../GalleryPage.utils";
import type { PhotoTileProps } from "./PhotoTile.types";

// One photo of the grid. The picture opens the dialog; the star and archive tools show on hover and focus.
export const PhotoTile = (props: PhotoTileProps) => {
  const { entry, isPinLimitReached, onOpen, onTogglePin, onArchive } = props;
  const name = getPhotoName(entry, GALLERY_PAGE_COPY.untitled);
  const isStarDisabled = isPinLimitReached && !entry.isPinned;

  const onOpenHandler = useCallback(() => onOpen(entry.id), [onOpen, entry.id]);
  const onTogglePinHandler = useCallback(() => onTogglePin(entry.id), [onTogglePin, entry.id]);
  const onArchiveHandler = useCallback(() => onArchive(entry.id), [onArchive, entry.id]);

  return (
    <div className="group relative overflow-hidden rounded-lg bg-[color:var(--color-tint-2)]">
      <button
        type="button"
        aria-label={GALLERY_PAGE_COPY.openPhoto(name)}
        className="block aspect-[4/3] w-full cursor-pointer border-0 bg-transparent p-0"
        onClick={onOpenHandler}
      >
        {entry.thumbnailUrl && (
          <img
            src={entry.thumbnailUrl}
            alt={entry.media?.isDecorative ? "" : (entry.media?.altText ?? "")}
            className="h-full w-full object-cover"
            style={{ objectPosition: entry.media?.focalPoint ?? undefined }}
          />
        )}
      </button>
      {entry.needsDescription && (
        <Tag color="warning" variant="solid" className="!absolute !bottom-2 !left-2 !m-0">
          {GALLERY_PAGE_COPY.needsDescription}
        </Tag>
      )}
      <div
        className={cn(
          "absolute right-2 top-2 flex gap-1 transition-opacity duration-100",
          !entry.isPinned && "md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100",
        )}
      >
        <Tooltip title={isStarDisabled ? GALLERY_PAGE_COPY.pinLimit(GALLERY_HOME_PIN_LIMIT) : entry.isPinned ? GALLERY_PAGE_COPY.unpin : GALLERY_PAGE_COPY.pin}>
          <span>
            <Button
              size="small"
              aria-label={entry.isPinned ? GALLERY_PAGE_COPY.unpin : GALLERY_PAGE_COPY.pin}
              aria-pressed={entry.isPinned}
              disabled={isStarDisabled}
              icon={<Star size={GALLERY_ICON_SIZE} fill={entry.isPinned ? "currentColor" : "none"} aria-hidden="true" />}
              onClick={onTogglePinHandler}
            />
          </span>
        </Tooltip>
        <Tooltip title={GALLERY_PAGE_COPY.archive}>
          <Button
            size="small"
            aria-label={`${GALLERY_PAGE_COPY.archive} ${name}`}
            icon={<Archive size={GALLERY_ICON_SIZE} aria-hidden="true" />}
            onClick={onArchiveHandler}
          />
        </Tooltip>
      </div>
    </div>
  );
};
