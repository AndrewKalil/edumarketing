import type { MonthGrid } from "@edumarketing/domain";

import { PDF_COPY } from "~constants/copy/calendar";

import {
  FONT_SIZE,
  FOOTER_HEIGHT,
  HEADER_HEIGHT,
  LIST_DATE_WIDTH,
  LIST_LINE_HEIGHT,
  PAGE_MARGIN,
  PDF_FONT,
} from "./calendarPdf.constants";
import { drawFrame } from "./calendarPdf.frame";
import { getListDate, getListTitle, getMonthEntries } from "./calendarPdf.utils";
import type { ListRow, PdfContext } from "./calendarPdf.types";

// Every entry of a month written out, over as many pages as it takes.
export const drawMonthList = (context: PdfContext, grid: MonthGrid): void => {
  const { pdf, colors, timezone } = context;
  const titleWidth = pdf.internal.pageSize.getWidth() - PAGE_MARGIN * 2 - LIST_DATE_WIDTH;
  const bottom = pdf.internal.pageSize.getHeight() - PAGE_MARGIN - FOOTER_HEIGHT;
  const heading = `${grid.label}: ${PDF_COPY.allEntries}`;
  const top = PAGE_MARGIN + HEADER_HEIGHT + LIST_LINE_HEIGHT;

  pdf.setFont(PDF_FONT, "normal").setFontSize(FONT_SIZE.list);
  const rows: ListRow[] = getMonthEntries(grid).map((entry) => ({
    date: getListDate(entry, timezone),
    lines: pdf.splitTextToSize(getListTitle(entry, timezone), titleWidth),
  }));

  let y = bottom;
  rows.forEach((row) => {
    const height = Math.max(row.lines.length, row.date.split("\n").length) * LIST_LINE_HEIGHT + 3;
    if (y + height > bottom) {
      pdf.addPage();
      drawFrame(context, heading);
      y = top;
    }
    pdf.setFont(PDF_FONT, "normal").setFontSize(FONT_SIZE.list).setTextColor(colors.ink);
    pdf.text(row.date.split("\n"), PAGE_MARGIN, y);
    pdf.text(row.lines, PAGE_MARGIN + LIST_DATE_WIDTH, y);
    y += height;
  });
};
