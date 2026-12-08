import { PATH_SEPARATOR, SCHOOL_PATH_SEGMENT_COUNT } from "./isNavigationPathActive.constants";

// True when the page is the menu path or below it. School paths are relative to "/s/:schoolSlug",
// platform paths are absolute, so a school slug that happens to equal a screen name never matches.
export const isNavigationPathActive = (pathname: string, path: string): boolean => {
  const pathSegments = path.split(PATH_SEPARATOR).filter(Boolean);
  const pageSegments = pathname.split(PATH_SEPARATOR).filter(Boolean);
  const screenSegments = path.startsWith(PATH_SEPARATOR) ? pageSegments : pageSegments.slice(SCHOOL_PATH_SEGMENT_COUNT);
  return pathSegments.length > 0 && pathSegments.every((segment, index) => screenSegments[index] === segment);
};
