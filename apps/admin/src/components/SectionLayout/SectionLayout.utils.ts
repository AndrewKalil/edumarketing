import { PATH_SEPARATOR } from "./SectionLayout.constants";
import type { GetActiveSectionOptions } from "./SectionLayout.types";

// The section the page is on: the path segment right after the page's root segment.
export const getActiveSection = (options: GetActiveSectionOptions): string | null => {
  const { pathname, items, rootSegment } = options;
  const segments = pathname.split(PATH_SEPARATOR);
  const rootIndex = segments.indexOf(rootSegment);
  const segment = rootIndex === -1 ? undefined : segments[rootIndex + 1];
  return items.find((item) => item.section === segment)?.section ?? null;
};
