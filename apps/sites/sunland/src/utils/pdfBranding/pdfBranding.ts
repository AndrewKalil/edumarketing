import { getThemeTokens } from "~providers";
import { getImageUrl } from "~services";
import type { School } from "~services";

import { CREST_PIXELS, THEME_TOKEN } from "./pdfBranding.constants";
import type { PdfColors, PdfCrest } from "./pdfBranding.types";

// A canvas turns any CSS colour the theme may use into the hex form the PDF understands.
export const getPdfColors = (school: School): PdfColors => {
  const tokens = getThemeTokens(school);
  const canvas = document.createElement("canvas").getContext("2d");
  const toHex = (value: string): string => {
    if (!canvas) return value;
    canvas.fillStyle = value;
    return String(canvas.fillStyle);
  };
  return {
    primary: toHex(tokens[THEME_TOKEN.primary]),
    ink: toHex(tokens[THEME_TOKEN.ink]),
    muted: toHex(tokens[THEME_TOKEN.muted]),
    line: toHex(tokens[THEME_TOKEN.line]),
    tint: toHex(tokens[THEME_TOKEN.tint]),
  };
};

const loadImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${url}`));
    image.src = url;
  });

// A PDF is still worth making without a crest, so any failure here gives none.
export const loadCrest = async (path: string | null): Promise<PdfCrest | null> => {
  if (!path) return null;
  try {
    const image = await loadImage(getImageUrl(path));
    const scale = CREST_PIXELS / Math.max(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return { dataUrl: canvas.toDataURL("image/png"), width: canvas.width, height: canvas.height };
  } catch {
    return null;
  }
};
