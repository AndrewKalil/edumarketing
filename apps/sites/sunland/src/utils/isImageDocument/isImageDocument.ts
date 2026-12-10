import { IMAGE_MIME_TYPES } from "~services";
import type { SchoolDocument } from "~services";

export const isImageDocument = (document: SchoolDocument): boolean => IMAGE_MIME_TYPES.includes(document.mimeType);
