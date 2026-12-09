import { GALLERY_EMPTY_COPY } from "../GalleryPage.constants";

export const GalleryEmptyState = () => (
  <div className="flex flex-col items-center gap-1 py-4 text-center">
    <h3 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{GALLERY_EMPTY_COPY.title}</h3>
    <p className="m-0 text-sm text-[color:var(--color-muted)]">{GALLERY_EMPTY_COPY.body}</p>
  </div>
);
