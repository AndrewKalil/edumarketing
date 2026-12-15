import { COMBINED_MIME_TYPE, CombineRefusal, PHOTO_ATTEMPTS } from "./combineDocuments.constants";
import { buildPdf, encodePhoto, isPdfFile, toPdfFileName, willCombineFiles } from "./combineDocuments.utils";
import type { CombineDocumentsOptions, CombineDocumentsResult, EncodedPhoto } from "./combineDocuments.types";

const refuse = (refusal: CombineRefusal, sizeBytes: number | null = null): CombineDocumentsResult => ({
  isCombined: false,
  refusal,
  sizeBytes,
});

// Photos dropped together (or with one PDF) become one PDF; anything else is left alone.
export const combineDocuments = async (options: CombineDocumentsOptions): Promise<CombineDocumentsResult> => {
  const { files, maxBytes } = options;
  if (!willCombineFiles(files)) return { isCombined: false, files };

  const pdfs = files.filter(isPdfFile);
  const photos = files.filter((file) => !isPdfFile(file));
  if (pdfs.length > 1) return refuse(CombineRefusal.TooManyPdfs);

  const pdfBytes = pdfs.length === 1 ? new Uint8Array(await pdfs[0].arrayBuffer()) : null;
  const bitmaps: ImageBitmap[] = [];
  try {
    for (const photo of photos) bitmaps.push(await createImageBitmap(photo));
  } catch {
    bitmaps.forEach((bitmap) => bitmap.close());
    return refuse(CombineRefusal.PhotoUnreadable);
  }

  let lastSize = 0;
  try {
    for (const attempt of PHOTO_ATTEMPTS) {
      const encoded: EncodedPhoto[] = [];
      for (const bitmap of bitmaps) encoded.push(await encodePhoto({ bitmap, ...attempt }));
      let bytes: Uint8Array;
      try {
        bytes = await buildPdf({ pdfBytes, photos: encoded });
      } catch {
        return refuse(CombineRefusal.PdfUnreadable);
      }
      lastSize = bytes.byteLength;
      if (lastSize <= maxBytes) {
        const name = toPdfFileName((pdfs[0] ?? photos[0]).name);
        return { isCombined: true, file: new File([bytes], name, { type: COMBINED_MIME_TYPE }) };
      }
    }
    return refuse(CombineRefusal.TooLarge, lastSize);
  } finally {
    bitmaps.forEach((bitmap) => bitmap.close());
  }
};
