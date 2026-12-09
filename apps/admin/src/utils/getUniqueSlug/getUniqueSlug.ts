import { slugify } from "../slugify";
import { FIRST_SLUG_SUFFIX } from "./getUniqueSlug.constants";


// slugify(text), or with "-2", "-3"... when that slug is already taken in the school.
export const getUniqueSlug = (text: string, takenSlugs: Set<string>): string => {
  const base = slugify(text);
  let suffix = FIRST_SLUG_SUFFIX;
  let slug = base;
  while (takenSlugs.has(slug)) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }
  return slug;
};
