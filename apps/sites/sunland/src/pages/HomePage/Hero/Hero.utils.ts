import type { School } from "~services";

import type { HeroText } from "./Hero.types";

// "[Street address], Freeport, Grand Bahama" gives "Freeport, Grand Bahama".
const getTown = (address: string | null): string | null => address?.split(",").slice(1).join(",").trim() || null;

// The theme of the year; without one, the school's name and town.
export const getHeroText = (school: School): HeroText => {
  const { themeText, themeReference, schoolYearLabel, name, address } = school;
  if (!themeText) return { title: name, subtitle: getTown(address) };
  const intro = schoolYearLabel ? `Our theme for the ${schoolYearLabel} school year` : "Our theme for the school year";
  return { title: themeText, subtitle: themeReference ? `${intro}, from ${themeReference}.` : `${intro}.` };
};

export const getNextIndex = (index: number, count: number): number => (index + 1) % count;

export const getPreviousIndex = (index: number, count: number): number => (index - 1 + count) % count;
