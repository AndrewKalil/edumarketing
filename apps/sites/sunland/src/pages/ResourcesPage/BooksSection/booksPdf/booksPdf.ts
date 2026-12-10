import { jsPDF } from "jspdf";

import { formatLongDateWithYear, getPdfColors, loadCrest } from "~utils";

import {
  BOOK_GAP,
  BOOK_INDENT,
  BOOK_LINE_HEIGHT,
  COURSE_GAP,
  COURSE_NAME_LINE_HEIGHT,
  FONT_SIZE,
  FOOTER_HEIGHT,
  HEADER_HEIGHT,
  PAGE_MARGIN,
  PDF_FONT,
  PDF_PAGE_FORMAT,
} from "./booksPdf.constants";
import { drawFrame } from "./booksPdf.frame";
import { getCourseHeight, getFileName, getFooter } from "./booksPdf.utils";
import type { BooksPdfContext, BooksPdfOptions, DrawCourseOptions } from "./booksPdf.types";

// Draws one course from `y` and returns where the next one starts. A course that does not fit the rest of the
// page moves whole to a new page when it would fit there; a longer one splits between books.
const drawCourse = (options: DrawCourseOptions): number => {
  const { context, course, heading } = options;
  const { pdf, colors } = context;
  const top = PAGE_MARGIN + HEADER_HEIGHT + COURSE_NAME_LINE_HEIGHT;
  const bottom = pdf.internal.pageSize.getHeight() - PAGE_MARGIN - FOOTER_HEIGHT;
  const textWidth = pdf.internal.pageSize.getWidth() - PAGE_MARGIN * 2 - BOOK_INDENT;
  let {y} = options;

  const startPage = (): void => {
    pdf.addPage();
    drawFrame(context, heading);
    y = top;
  };

  pdf.setFont(PDF_FONT, "normal").setFontSize(FONT_SIZE.book);
  const books: string[][] = course.books.map((book) => pdf.splitTextToSize(book, textWidth));
  const height = getCourseHeight(books);
  if (y + height > bottom && height <= bottom - top) startPage();

  const drawName = (suffix: string): void => {
    pdf.setFont(PDF_FONT, "bold").setFontSize(FONT_SIZE.course).setTextColor(colors.ink);
    pdf.text(`${course.courseName}${suffix}`, PAGE_MARGIN, y);
    y += COURSE_NAME_LINE_HEIGHT;
  };

  drawName("");
  books.forEach((lines) => {
    const lineHeight = lines.length * BOOK_LINE_HEIGHT + BOOK_GAP;
    if (y + lineHeight > bottom) {
      startPage();
      drawName(" (continued)");
    }
    pdf.setFont(PDF_FONT, "normal").setFontSize(FONT_SIZE.book).setTextColor(colors.ink);
    pdf.text(lines, PAGE_MARGIN + BOOK_INDENT, y);
    y += lineHeight;
  });
  return y + COURSE_GAP;
};

// Each grade starts on its own page; a grade with many books carries on over more pages.
export const createBooksPdf = async (options: BooksPdfOptions): Promise<jsPDF> => {
  const { school, grades, now } = options;
  const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: PDF_PAGE_FORMAT, compress: true });
  const context: BooksPdfContext = {
    pdf,
    colors: getPdfColors(school),
    crest: await loadCrest(school.crestPath),
    schoolName: school.name,
    footer: getFooter({ school, printedOn: formatLongDateWithYear(now.toISOString(), school.timezone) }),
  };

  grades.forEach((bookGrade, index) => {
    const { grade, courses } = bookGrade;
    if (index > 0) pdf.addPage();
    drawFrame(context, grade.title);
    let y = PAGE_MARGIN + HEADER_HEIGHT + COURSE_NAME_LINE_HEIGHT;
    courses.forEach((course) => {
      y = drawCourse({ context, course, heading: grade.title, y });
    });
  });
  return pdf;
};

export const downloadBooksPdf = async (options: BooksPdfOptions): Promise<void> => {
  const pdf = await createBooksPdf(options);
  pdf.save(getFileName(options.school));
};
