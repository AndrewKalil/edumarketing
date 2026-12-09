import { createElement, useCallback } from "react";
import { GALLERY_HOME_PIN_LIMIT } from "@edumarketing/domain";

import { SheetGroup, SortableList } from "~components";

import { GALLERY_PAGE_COPY } from "../GalleryPage.constants";
import { getPhotoName } from "../GalleryPage.utils";
import { PinnedPhotoRow } from "../PinnedPhotoRow";
import type { PhotoEntry } from "../GalleryPage.types";
import type { HomePinsStripProps } from "./HomePinsStrip.types";

// The photos pinned to the home mosaic, in the order the site shows them. It scrolls inside its own box on a phone.
export const HomePinsStrip = (props: HomePinsStripProps) => {
  const { entries, onReorder, onOpen, onUnpin } = props;

  const getHandleLabel = useCallback(
    (entry: PhotoEntry) => GALLERY_PAGE_COPY.reorderPhoto(getPhotoName(entry, GALLERY_PAGE_COPY.untitled)),
    [],
  );
  const renderItem = useCallback(
    (entry: PhotoEntry) => createElement(PinnedPhotoRow, { entry, onOpen, onUnpin }),
    [onOpen, onUnpin],
  );

  return (
    <SheetGroup
      title={GALLERY_PAGE_COPY.homeTitle}
      subtitle={GALLERY_PAGE_COPY.homeSubtitle(entries.length, GALLERY_HOME_PIN_LIMIT)}
    >
      {entries.length === 0 ? (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{GALLERY_PAGE_COPY.homeEmpty}</p>
      ) : (
        <div className="max-h-80 overflow-y-auto">
          <SortableList
            items={entries}
            variant="row"
            getHandleLabel={getHandleLabel}
            renderItem={renderItem}
            onReorder={onReorder}
          />
        </div>
      )}
    </SheetGroup>
  );
};
