import type { MosaicTile } from "./PhotoMosaic.types";

const tile = (column: string, row: string): MosaicTile => ({ column, row });

// Tile placements for each photo count on a four-column grid, so a short list never leaves an empty slot.
// A count with no layout of its own uses the largest layout that fits (see getMosaicLayout).
export const MOSAIC_LAYOUTS: Record<number, MosaicTile[]> = {
  1: [tile("1 / span 4", "1 / span 2")],
  2: [tile("1 / span 2", "1 / span 2"), tile("3 / span 2", "1 / span 2")],
  3: [tile("1 / span 2", "1 / span 2"), tile("3 / span 2", "1"), tile("3 / span 2", "2")],
  4: [tile("1 / span 2", "1 / span 2"), tile("3 / span 2", "1"), tile("3", "2"), tile("4", "2")],
  5: [tile("1", "1 / span 2"), tile("2 / span 2", "1"), tile("4", "1 / span 2"), tile("2", "2"), tile("3", "2")],
  6: [
    tile("1 / span 2", "1 / span 2"),
    tile("3", "1"),
    tile("4", "1 / span 2"),
    tile("3", "2"),
    tile("1", "3"),
    tile("2 / span 3", "3"),
  ],
  10: [
    tile("1", "1 / span 2"),
    tile("2 / span 2", "1"),
    tile("4", "1 / span 2"),
    tile("2", "2"),
    tile("3", "2 / span 2"),
    tile("1", "3 / span 2"),
    tile("2", "3"),
    tile("4", "3"),
    tile("2", "4"),
    tile("3 / span 2", "4"),
  ],
};
