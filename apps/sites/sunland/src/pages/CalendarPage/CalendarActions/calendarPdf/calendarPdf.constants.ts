import { WEEKDAY_NAMES_SHORT } from "@edumarketing/domain";

export const PDF_PAGE_FORMAT = "letter";
export const PDF_FONT = "helvetica";
export const WEEKDAYS = WEEKDAY_NAMES_SHORT;

// All measures in points.
export const PAGE_MARGIN = 28;
export const HEADER_HEIGHT = 48;
export const CREST_SIZE = 36;
export const WEEKDAY_ROW_HEIGHT = 18;
export const NOTES_HEIGHT = 16;
export const FOOTER_HEIGHT = 28;
export const CELL_PADDING = 3;
export const DAY_NUMBER_HEIGHT = 11;
export const ENTRY_LINE_HEIGHT = 8.4;
export const ENTRY_GAP = 1.5;
export const MAX_LINES_PER_ENTRY = 2;
export const LIST_LINE_HEIGHT = 13;
export const LIST_DATE_WIDTH = 130;
export const LINE_WIDTH = 0.5;
export const CREST_PIXELS = 200;

export const FONT_SIZE = {
  school: 15,
  month: 18,
  weekday: 9,
  day: 9,
  entry: 7,
  list: 9.5,
  note: 8,
  footer: 8,
};

export const THEME_TOKEN = {
  primary: "--color-primary",
  ink: "--color-ink",
  muted: "--color-muted",
  line: "--color-line",
  tint: "--color-tint-1",
} as const;
