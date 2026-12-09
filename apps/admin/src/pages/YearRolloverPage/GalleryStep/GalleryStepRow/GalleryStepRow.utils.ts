import { GALLERY_STEP_COPY, GalleryCarryChoice } from "../GalleryStep.constants";
import type { PinNoteOptions } from "./GalleryStepRow.types";

// A pinned photo keeps its pin whatever is chosen; say what that means for the home page.
export const getPinNote = (options: PinNoteOptions): string | null => {
  const { isPinned, choice } = options;
  if (!isPinned) return null;
  if (choice === GalleryCarryChoice.Evergreen) return GALLERY_STEP_COPY.stillOnHome;
  if (choice === GalleryCarryChoice.LeaveBehind) return GALLERY_STEP_COPY.pinDropped;
  return null;
};
