import { HERO_COPY } from "~constants/copy/home";

// "Welcome" for the hero, "Announcement 2 of 6" for the posts.
export const getDotLabel = (index: number, slideCount: number): string =>
  index === 0 ? HERO_COPY.introDot : `${HERO_COPY.announcement} ${index} of ${slideCount - 1}`;
