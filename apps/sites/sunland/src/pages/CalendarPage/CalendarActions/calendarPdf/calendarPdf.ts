import { buildCalendarEntries, buildMonthGrids, getYearRange } from "@edumarketing/domain";
import { jsPDF } from "jspdf";

import { AppRoute } from "~constants";
import { formatLongDateWithYear, getPdfColors, loadCrest } from "~utils";

import { getMonthNotes } from "../../CalendarPage.utils";
import { PDF_PAGE_FORMAT } from "./calendarPdf.constants";
import { drawMonthList } from "./calendarPdf.list";
import { drawMonthPage } from "./calendarPdf.month";
import { getDisclaimer, getFileName } from "./calendarPdf.utils";
import type { CalendarPdfOptions, PdfContext } from "./calendarPdf.types";

// One landscape page per month; a month too full for its grid is also listed in full after it.
export const createCalendarPdf = async (options: CalendarPdfOptions): Promise<jsPDF> => {
  const { school, data, now, siteUrl } = options;
  const { timezone } = school;
  const yearContext = { now, timezone, yearStartsOn: school.schoolYearStartsOn, yearEndsOn: school.schoolYearEndsOn };
  const entries = buildCalendarEntries({ terms: data.terms, events: data.events, context: yearContext });
  const grids = buildMonthGrids({ entries, range: getYearRange(yearContext), timezone });

  const pdf = new jsPDF({ orientation: "landscape", unit: "pt", format: PDF_PAGE_FORMAT, compress: true });
  const context: PdfContext = {
    pdf,
    timezone,
    schoolName: school.name,
    colors: getPdfColors(school),
    crest: await loadCrest(school.crestPath),
    disclaimer: getDisclaimer({
      siteUrl,
      path: AppRoute.Calendar,
      printedOn: formatLongDateWithYear(now.toISOString(), timezone),
    }),
  };

  grids.forEach((grid, index) => {
    if (index > 0) pdf.addPage();
    const isComplete = drawMonthPage({ context, grid, notes: getMonthNotes(data.terms, grid.key) });
    if (!isComplete) drawMonthList(context, grid);
  });
  return pdf;
};

export const downloadCalendarPdf = async (options: CalendarPdfOptions): Promise<void> => {
  const pdf = await createCalendarPdf(options);
  pdf.save(getFileName(options.school));
};
