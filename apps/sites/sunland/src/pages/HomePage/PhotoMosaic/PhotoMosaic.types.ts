import type { PublicGalleryPhoto } from "~services";
import type { Band } from "~utils";

export interface PhotoMosaicProps {
  band?: Band;
  photos: PublicGalleryPhoto[];
}

// Where a tile sits on the four-column grid, as CSS grid-column / grid-row values.
export interface MosaicTile {
  column: string;
  row: string;
}
