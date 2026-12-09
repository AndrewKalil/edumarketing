import { GALLERY_PAGE_COPY } from "../GalleryPage.constants";
import { PhotoTile } from "../PhotoTile";
import type { PhotoGridProps } from "./PhotoGrid.types";

export const PhotoGrid = (props: PhotoGridProps) => {
  const { entries, isPinLimitReached, onOpen, onTogglePin, onArchive } = props;

  if (entries.length === 0) {
    return <p className="m-0 py-6 text-center text-sm text-[color:var(--color-muted)]">{GALLERY_PAGE_COPY.emptyGrid}</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
      {entries.map((entry) => (
        <PhotoTile
          key={entry.id}
          entry={entry}
          isPinLimitReached={isPinLimitReached}
          onOpen={onOpen}
          onTogglePin={onTogglePin}
          onArchive={onArchive}
        />
      ))}
    </div>
  );
};
