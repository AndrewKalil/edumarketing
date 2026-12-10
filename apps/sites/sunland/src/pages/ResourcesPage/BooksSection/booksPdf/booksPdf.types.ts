import type { jsPDF } from "jspdf";

import type { School } from "~services";
import type { PdfColors, PdfCrest } from "~utils";

import type { BookCourse, BookGrade } from "../../ResourcesPage.types";

export interface BooksPdfOptions {
  school: School;
  grades: BookGrade[];
  now: Date;
}

export interface BooksPdfContext {
  pdf: jsPDF;
  colors: PdfColors;
  crest: PdfCrest | null;
  schoolName: string;
  footer: string;
}

export interface DrawCourseOptions {
  context: BooksPdfContext;
  course: BookCourse;
  heading: string;
  y: number;
}
