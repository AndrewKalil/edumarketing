import { EXCERPT_ELLIPSIS, FIRST_SLUG_SUFFIX, PLAIN_TEXT_EXCERPT_LENGTH } from "./text.constants";

// Markdown reduced to one line of words.
export const toPlainText = (markdown: string): string =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_`~]/g, "")
    .replace(/\\(?=\S)/g, "")
    .replace(/\s+/g, " ")
    .trim();

// The first characters of a text, for list cards and link previews.
export const getPlainTextExcerpt = (markdown: string, length: number = PLAIN_TEXT_EXCERPT_LENGTH): string => {
  const text = toPlainText(markdown);
  return text.length > length ? `${text.slice(0, length).trimEnd()}${EXCERPT_ELLIPSIS}` : text;
};

// "Welcome Back, Grade 3!" -> "welcome-back-grade-3"
export const slugify = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// slugify(text), or with "-2", "-3"... when that slug is already taken.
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
