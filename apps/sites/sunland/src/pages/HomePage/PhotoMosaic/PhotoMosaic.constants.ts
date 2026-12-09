import { PhotoRatio } from "~components";

import styles from "./PhotoMosaic.module.scss";
import type { MosaicTile } from "./PhotoMosaic.types";

const WIDE_SEVEN: MosaicTile = { span: styles.span7, ratio: PhotoRatio.Wide };
const WIDE_FIVE: MosaicTile = { span: styles.span5, ratio: PhotoRatio.Wide };
const WIDE_SIX: MosaicTile = { span: styles.span6, ratio: PhotoRatio.Wide };
const SQUARE_FOUR: MosaicTile = { span: styles.span4, ratio: PhotoRatio.Square };

// The tiles for each photo count, so a short list never leaves an empty slot.
export const MOSAIC_LAYOUTS: Record<number, MosaicTile[]> = {
  1: [{ span: styles.span12, ratio: PhotoRatio.Wide }],
  2: [WIDE_SEVEN, WIDE_FIVE],
  3: [SQUARE_FOUR, SQUARE_FOUR, SQUARE_FOUR],
  4: [WIDE_SIX, WIDE_SIX, WIDE_SIX, WIDE_SIX],
  5: [WIDE_SEVEN, WIDE_FIVE, SQUARE_FOUR, SQUARE_FOUR, SQUARE_FOUR],
};
