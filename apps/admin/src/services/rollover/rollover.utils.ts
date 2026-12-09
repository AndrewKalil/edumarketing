import type { Json } from "@edumarketing/backend/types";

import type { RolloverOptions, RolloverPreview } from "./rollover.types";

// The database reads one jsonb object with snake_case keys.
export const toRolloverOptionsPayload = (options: RolloverOptions): Json => ({
  archive_students: options.archiveStudents,
  archive_book_lists: options.archiveBookLists,
  copy_terms: options.copyTerms,
  make_current: options.makeCurrent,
  theme_text: options.themeText,
  theme_reference: options.themeReference,
  gallery: { keep: options.gallery.keep, evergreen: options.gallery.evergreen },
});

export const toRolloverPreview = (data: Json): RolloverPreview => {
  const counts = typeof data === "object" && data !== null && !Array.isArray(data) ? data : {};
  const toCount = (value: Json | undefined): number => (typeof value === "number" ? value : 0);
  return {
    students: toCount(counts.students), 
    bookLists: toCount(counts.book_lists), terms: toCount(counts.terms),
    galleryKeep: toCount(counts.gallery_keep),
    galleryEvergreen: toCount(counts.gallery_evergreen),
    galleryLeftBehind: toCount(counts.gallery_left_behind),
  };
};
