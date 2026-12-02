import { Band } from "./alternateBackgrounds.types";
import type { BandSection } from "./alternateBackgrounds.types";

// Hidden sections drop out; a coloured band that would repeat its neighbour's colour is rendered white.
export const alternateBackgrounds = <TId extends string>(sections: BandSection<TId>[]): Partial<Record<TId, Band>> => {
  const bands: Partial<Record<TId, Band>> = {};
  let previous: Band | null = null;
  sections
    .filter((section) => section.isShown)
    .forEach((section) => {
      const band = section.band === previous ? Band.White : section.band;
      bands[section.id] = band;
      previous = band;
    });
  return bands;
};
