import { MOSAIC_LAYOUTS } from "./PhotoMosaic.constants";
import type { MosaicTile } from "./PhotoMosaic.types";

// The layout for exactly `photoCount` photos, or the largest one that fits, so extra photos are left out.
export const getMosaicLayout = (photoCount: number): MosaicTile[] => {
  const fittingCounts = Object.keys(MOSAIC_LAYOUTS)
    .map(Number)
    .filter((count) => count <= photoCount);
  return MOSAIC_LAYOUTS[Math.max(0, ...fittingCounts)] ?? [];
};
