export const FALLBACK_YEAR_START_SUFFIX = "-08-01";
export const FALLBACK_YEAR_END_SUFFIX = "-07-31";

// Schools name terms "One" or "Christmas term"; only the first needs the word added.
export const TERM_WORD = "Term";
export const TERM_WORD_PATTERN = new RegExp(`(^|[^a-z])${TERM_WORD}([^a-z]|$)`, "i");
export const TERM_START_TITLE_SUFFIX = "begins";
export const TERM_END_TITLE_SUFFIX = "ends";
export const MIDTERM_NOTE_PREFIX = "Mid-term break:";
