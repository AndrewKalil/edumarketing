import { useCallback } from "react";
import { Button, Tooltip } from "antd";
import { StarOff } from "lucide-react";

import { GALLERY_ICON_SIZE, GALLERY_PAGE_COPY } from "../GalleryPage.constants";
import { getPhotoName } from "../GalleryPage.utils";
import type { PinnedPhotoRowProps } from "./PinnedPhotoRow.types";

export const PinnedPhotoRow = (props: PinnedPhotoRowProps) => {
  const { entry, onOpen, onUnpin } = props;
  const name = getPhotoName(entry, GALLERY_PAGE_COPY.untitled);

  const onOpenHandler = useCallback(() => onOpen(entry.id), [onOpen, entry.id]);
  const onUnpinHandler = useCallback(() => onUnpin(entry.id), [onUnpin, entry.id]);

  return (
    <div className="flex items-center gap-3 px-1 py-1.5">
      <button
        type="button"
        aria-label={GALLERY_PAGE_COPY.openPhoto(name)}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-left"
        onClick={onOpenHandler}
      >
        <span className="h-12 w-16 shrink-0 overflow-hidden rounded-md bg-[color:var(--color-tint-2)]">
          {entry.thumbnailUrl && (
            <img
              src={entry.thumbnailUrl}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: entry.media?.focalPoint ?? undefined }}
            />
          )}
        </span>
        <span className="truncate text-sm text-[color:var(--color-ink)]">{name}</span>
      </button>
      <Tooltip title={GALLERY_PAGE_COPY.unpin}>
        <Button
          type="text"
          aria-label={`${GALLERY_PAGE_COPY.unpin}: ${name}`}
          icon={<StarOff size={GALLERY_ICON_SIZE} aria-hidden="true" />}
          onClick={onUnpinHandler}
        />
      </Tooltip>
    </div>
  );
};
