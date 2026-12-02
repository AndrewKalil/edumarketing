import { EXCERPT_ELLIPSIS, PLAIN_TEXT_EXCERPT_LENGTH } from "./text.constants";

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
