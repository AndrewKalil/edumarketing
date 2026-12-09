import { TabKey } from "./CourseMaterials.constants";
import type { NextTabParams } from "./CourseMaterials.types";

// The tab an arrow, Home or End key moves to, wrapping at the ends. Null for any other key.
export const getNextTabIndex = (params: NextTabParams): number | null => {
  const { key, index, count } = params;
  switch (key) {
    case TabKey.Next:
      return (index + 1) % count;
    case TabKey.Previous:
      return (index - 1 + count) % count;
    case TabKey.First:
      return 0;
    case TabKey.Last:
      return count - 1;
    default:
      return null;
  }
};
