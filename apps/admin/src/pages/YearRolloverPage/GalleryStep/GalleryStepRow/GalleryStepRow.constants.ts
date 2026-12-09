import { GALLERY_STEP_COPY, GalleryCarryChoice } from "../GalleryStep.constants";

export const GALLERY_STEP_CHOICE_OPTIONS = [GalleryCarryChoice.Keep, GalleryCarryChoice.Evergreen, GalleryCarryChoice.LeaveBehind].map(
  (choice) => ({ value: choice, label: GALLERY_STEP_COPY.options[choice] }),
);
