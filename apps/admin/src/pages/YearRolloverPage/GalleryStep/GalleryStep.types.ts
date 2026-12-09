import type { GalleryCarryChoice } from "./GalleryStep.constants";

// One photo of the closing year, with what its row shows.
export interface RolloverGalleryPhoto {
  id: string;
  name: string | null;
  categoryName: string | null;
  thumbnailUrl: string | null;
  isPinned: boolean;
}

// Photo id to its choice.
export type GalleryChoices = Record<string, GalleryCarryChoice>;

export interface GalleryStepProps {
  photos: RolloverGalleryPhoto[];
  choices: GalleryChoices;
  currentYearLabel: string | null;
  onChoiceChange: (photoId: string, choice: GalleryCarryChoice) => void;
  onSetAll: (choice: GalleryCarryChoice) => void;
}

export interface GalleryStepRowProps {
  photo: RolloverGalleryPhoto;
  choice: GalleryCarryChoice;
  onChoiceChange: (photoId: string, choice: GalleryCarryChoice) => void;
}
