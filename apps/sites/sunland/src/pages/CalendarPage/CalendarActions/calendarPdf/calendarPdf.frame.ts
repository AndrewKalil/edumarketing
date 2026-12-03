import {
  CREST_SIZE,
  FONT_SIZE,
  FOOTER_HEIGHT,
  HEADER_HEIGHT,
  LINE_WIDTH,
  PAGE_MARGIN,
  PDF_FONT,
} from "./calendarPdf.constants";
import type { PdfContext } from "./calendarPdf.types";

// The header and the disclaimer every page carries.
export const drawFrame = (context: PdfContext, heading: string): void => {
  const { pdf, colors, crest, schoolName, disclaimer } = context;
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();
  const middle = PAGE_MARGIN + CREST_SIZE / 2;
  let nameX = PAGE_MARGIN;

  if (crest) {
    const scale = CREST_SIZE / Math.max(crest.width, crest.height);
    pdf.addImage(crest.dataUrl, "PNG", PAGE_MARGIN, PAGE_MARGIN, crest.width * scale, crest.height * scale, "crest");
    nameX += crest.width * scale + 10;
  }
  pdf.setFont(PDF_FONT, "bold").setTextColor(colors.primary);
  pdf.setFontSize(FONT_SIZE.school).text(schoolName, nameX, middle, { baseline: "middle" });
  pdf.setFontSize(FONT_SIZE.month).text(heading, width - PAGE_MARGIN, middle, { align: "right", baseline: "middle" });
  pdf.setDrawColor(colors.primary).setLineWidth(LINE_WIDTH * 2);
  pdf.line(PAGE_MARGIN, PAGE_MARGIN + HEADER_HEIGHT - 6, width - PAGE_MARGIN, PAGE_MARGIN + HEADER_HEIGHT - 6);

  pdf.setFont(PDF_FONT, "normal").setFontSize(FONT_SIZE.footer).setTextColor(colors.ink);
  const lines: string[] = pdf.splitTextToSize(disclaimer, width - PAGE_MARGIN * 2);
  pdf.text(lines, width / 2, height - PAGE_MARGIN - FOOTER_HEIGHT + 14, { align: "center" });
};
