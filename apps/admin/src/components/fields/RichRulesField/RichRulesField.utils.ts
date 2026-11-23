import { RICH_RULES_UNSUPPORTED_PATTERNS } from "./RichRulesField.constants";

export const hasUnsupportedMarkdown = (markdown: string | null): boolean =>
  markdown !== null && RICH_RULES_UNSUPPORTED_PATTERNS.some((pattern) => pattern.test(markdown));

// Two Markdown texts that read the same. Ignores line endings, trailing spaces, blank-line runs and the bullet
// character, which is all the editor may change when it writes the text back.
export const normalizeMarkdown = (markdown: string | null): string =>
  (markdown ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+$/gm, "")
    .replace(/^(\s*)[*+](\s)/gm, "$1-$2")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export const isSameMarkdown = (first: string | null, second: string | null): boolean =>
  normalizeMarkdown(first) === normalizeMarkdown(second);
