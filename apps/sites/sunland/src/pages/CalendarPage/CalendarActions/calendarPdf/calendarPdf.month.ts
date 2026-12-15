import { CalendarEntryKind } from "@edumarketing/domain";

import { PDF_COPY } from "~constants/copy/calendar";

import { getEntryText } from "../../CalendarPage.utils";
import {
  CELL_PADDING,
  DAY_NUMBER_HEIGHT,
  ENTRY_GAP,
  ENTRY_LINE_HEIGHT,
  FONT_SIZE,
  FOOTER_HEIGHT,
  HEADER_HEIGHT,
  LINE_WIDTH,
  MAX_LINES_PER_ENTRY,
  NOTES_HEIGHT,
  PAGE_MARGIN,
  PDF_FONT,
  WEEKDAY_ROW_HEIGHT,
  WEEKDAYS,
} from "./calendarPdf.constants";
import { drawFrame } from "./calendarPdf.frame";
import type { DayCellInput, EntryBlock, MonthPageInput } from "./calendarPdf.types";

const isBoldKind = (kind: CalendarEntryKind): boolean => kind !== CalendarEntryKind.Event;

// Draws one day. False when some of its entries did not fit.
const drawDay = (input: DayCellInput): boolean => {
  const { context, day, box } = input;
  const { pdf, colors, timezone } = context;
  const { x, y, width, height } = box;
  const { date, entries } = day;

  if (entries.some((entry) => entry.kind === CalendarEntryKind.Holiday)) {
    pdf.setFillColor(colors.tint).rect(x, y, width, height, "F");
  }
  pdf.setDrawColor(colors.line).setLineWidth(LINE_WIDTH).rect(x, y, width, height, "S");
  if (!date) return true;

  pdf.setFont(PDF_FONT, "bold").setFontSize(FONT_SIZE.day).setTextColor(colors.primary);
  pdf.text(String(Number(date.slice(-2))), x + CELL_PADDING, y + CELL_PADDING, { baseline: "top" });

  pdf.setFontSize(FONT_SIZE.entry);
  const blocks: EntryBlock[] = entries.map((entry) => {
    pdf.setFont(PDF_FONT, isBoldKind(entry.kind) ? "bold" : "normal");
    const all: string[] = pdf.splitTextToSize(getEntryText(entry, { date, timezone }), width - CELL_PADDING * 2);
    const lines = all.slice(0, MAX_LINES_PER_ENTRY);
    if (all.length > lines.length) lines[lines.length - 1] = `${lines[lines.length - 1].slice(0, -2)}…`;
    return { entry, lines };
  });

  const space = height - DAY_NUMBER_HEIGHT - CELL_PADDING * 2;
  const getHeight = (block: EntryBlock): number => block.lines.length * ENTRY_LINE_HEIGHT + ENTRY_GAP;
  const total = blocks.reduce((sum, block) => sum + getHeight(block), 0);
  // When something has to be left out, one line is kept for the "+N more" note.
  const limit = total > space ? space - ENTRY_LINE_HEIGHT : space;
  let used = 0;
  let shown = 0;
  while (shown < blocks.length && used + getHeight(blocks[shown]) <= limit) {
    const { entry, lines } = blocks[shown];
    pdf.setFont(PDF_FONT, isBoldKind(entry.kind) ? "bold" : "normal").setTextColor(colors.ink);
    pdf.text(lines, x + CELL_PADDING, y + CELL_PADDING + DAY_NUMBER_HEIGHT + used, { baseline: "top" });
    used += getHeight(blocks[shown]);
    shown += 1;
  }
  if (shown === blocks.length) return true;
  pdf.setFont(PDF_FONT, "italic").setTextColor(colors.muted);
  pdf.text(`+${blocks.length - shown} ${PDF_COPY.more}`, x + CELL_PADDING, y + CELL_PADDING + DAY_NUMBER_HEIGHT + used, {
    baseline: "top",
  });
  return false;
};

// One month as a grid. False when the month needs its full list on a following page.
export const drawMonthPage = (input: MonthPageInput): boolean => {
  const { context, grid, notes } = input;
  const { pdf, colors } = context;
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const columnWidth = (pageWidth - PAGE_MARGIN * 2) / WEEKDAYS.length;
  const gridTop = PAGE_MARGIN + HEADER_HEIGHT + WEEKDAY_ROW_HEIGHT;
  const notesHeight = notes.length * NOTES_HEIGHT;
  const rowHeight = (pageHeight - gridTop - notesHeight - FOOTER_HEIGHT - PAGE_MARGIN) / grid.weeks.length;

  drawFrame(context, grid.label);
  pdf.setFont(PDF_FONT, "bold").setFontSize(FONT_SIZE.weekday).setTextColor(colors.muted);
  WEEKDAYS.forEach((weekday, index) => {
    pdf.text(weekday, PAGE_MARGIN + columnWidth * index + CELL_PADDING, gridTop - 6);
  });

  let isComplete = true;
  grid.weeks.forEach((week, row) => {
    week.forEach((day, column) => {
      const box = { x: PAGE_MARGIN + columnWidth * column, y: gridTop + rowHeight * row, width: columnWidth, height: rowHeight };
      isComplete = drawDay({ context, day, box }) && isComplete;
    });
  });

  pdf.setFont(PDF_FONT, "normal").setFontSize(FONT_SIZE.note).setTextColor(colors.ink);
  notes.forEach((note, index) => {
    pdf.text(note, PAGE_MARGIN, gridTop + rowHeight * grid.weeks.length + 11 + NOTES_HEIGHT * index);
  });
  return isComplete;
};
