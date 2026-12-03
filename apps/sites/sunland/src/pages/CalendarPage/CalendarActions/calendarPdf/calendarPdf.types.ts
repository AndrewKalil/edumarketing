import type { CalendarEntry, MonthDay, MonthGrid } from "@edumarketing/domain";
import type { jsPDF } from "jspdf";

import type { School, SchoolEvent, Term } from "~services";

export interface CalendarPdfData {
  terms: Term[];
  events: SchoolEvent[];
}

export interface CalendarPdfOptions {
  school: School;
  data: CalendarPdfData;
  now: Date;
  siteUrl: string;
}

export interface PdfColors {
  primary: string;
  ink: string;
  muted: string;
  line: string;
  tint: string;
}

export interface PdfCrest {
  dataUrl: string;
  width: number;
  height: number;
}

export interface PdfContext {
  pdf: jsPDF;
  colors: PdfColors;
  crest: PdfCrest | null;
  schoolName: string;
  timezone: string;
  disclaimer: string;
}

export interface MonthPageInput {
  context: PdfContext;
  grid: MonthGrid;
  notes: string[];
}

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DayCellInput {
  context: PdfContext;
  day: MonthDay;
  box: Box;
}

export interface EntryBlock {
  entry: CalendarEntry;
  lines: string[];
}

export interface ListRow {
  date: string;
  lines: string[];
}
