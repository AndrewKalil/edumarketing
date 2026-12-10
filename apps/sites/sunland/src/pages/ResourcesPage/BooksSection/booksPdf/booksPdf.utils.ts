import { BOOKS_COPY } from "~constants/copy/resources";
import type { School } from "~services";

import { BOOK_GAP, BOOK_LINE_HEIGHT, COURSE_NAME_LINE_HEIGHT } from "./booksPdf.constants";

// "sunland-book-lists-2026-2027.pdf"
export const getFileName = (school: School): string => {
  const year = school.schoolYearLabel?.replace(/[^0-9a-z]+/gi, "-").replace(/^-|-$/g, "");
  return `${[school.schoolSlug, BOOKS_COPY.pdfDocumentTitle, year].filter(Boolean).join("-")}.pdf`;
};

export const getFooter = (options: { school: School; printedOn: string }): string => {
  const { school, printedOn } = options;
  return [school.schoolYearLabel, `${BOOKS_COPY.pdfPrinted} ${printedOn}`].filter(Boolean).join(" · ");
};

// The height of a course block given how many lines each of its books takes.
export const getCourseHeight = (books: string[][]): number =>
  COURSE_NAME_LINE_HEIGHT + books.reduce((total, lines) => total + lines.length * BOOK_LINE_HEIGHT + BOOK_GAP, 0);
