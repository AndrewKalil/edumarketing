import type { RolloverGalleryOption } from "~services";

import { GalleryCarryChoice } from "./GalleryStep.constants";
import type { GalleryChoices, RolloverGalleryPhoto } from "./GalleryStep.types";

// Pinned photos carry over; everything else stays in the old year.
export const getDefaultGalleryChoice = (photo: RolloverGalleryPhoto): GalleryCarryChoice =>
  photo.isPinned ? GalleryCarryChoice.Keep : GalleryCarryChoice.LeaveBehind;

export const resolveGalleryChoices = (photos: RolloverGalleryPhoto[], overrides: GalleryChoices): GalleryChoices =>
  Object.fromEntries(photos.map((photo) => [photo.id, overrides[photo.id] ?? getDefaultGalleryChoice(photo)]));

// The `p_options.gallery` value; a photo in neither list is left behind.
export const buildGalleryRolloverOption = (choices: GalleryChoices): RolloverGalleryOption => {
  const entries = Object.entries(choices);
  return {
    keep: entries.filter(([, choice]) => choice === GalleryCarryChoice.Keep).map(([id]) => id),
    evergreen: entries.filter(([, choice]) => choice === GalleryCarryChoice.Evergreen).map(([id]) => id),
  };
};
