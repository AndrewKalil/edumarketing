import { MOSAIC_LAYOUTS } from "./PhotoMosaic.constants";
import type { MosaicTile } from "./PhotoMosaic.types";

export const getMosaicLayout = (photoCount: number): MosaicTile[] => MOSAIC_LAYOUTS[photoCount] ?? [];
