import type { PhotoRatio } from "~components";
import type { PublicGalleryPhoto } from "~services";
import type { Band } from "~utils";

export interface PhotoMosaicProps {
  band?: Band;
  photos: PublicGalleryPhoto[];
}

export interface MosaicTile {
  span: string;
  ratio: PhotoRatio;
}
