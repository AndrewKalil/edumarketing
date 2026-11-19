import { MEDIA_ALLOWED_EXTENSIONS, MEDIA_FALLBACK_SLUG, MEDIA_SLUG_MAX_LENGTH } from "./media.constants";
import type { BuildMediaPathOptions, ResponsiveVariantWidth } from "./media.types";

const slugify = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MEDIA_SLUG_MAX_LENGTH)
    .replace(/-+$/g, "");

// `{schoolId}/{year}/{uuid}-{slug}.{ext}`: the first segment is what the storage policies check.
export const buildMediaPath = (options: BuildMediaPathOptions): string => {
  const { schoolId, fileName, uniqueId, year } = options;
  const dotIndex = fileName.lastIndexOf(".");
  const extension = dotIndex >= 0 ? fileName.slice(dotIndex + 1).toLowerCase() : "";
  if (!MEDIA_ALLOWED_EXTENSIONS.includes(extension)) throw new Error(`File type not allowed: .${extension}`);
  const baseName = dotIndex >= 0 ? fileName.slice(0, dotIndex) : fileName;
  return `${schoolId}/${year}/${uniqueId}-${slugify(baseName) || MEDIA_FALLBACK_SLUG}.${extension}`;
};

const VARIANT_SUFFIX_PATTERN = /-(1200|2000)(?=\.[^./]+$)/;

// "...-2000.webp" is stored in media.path; the 1200 px variant sits next to it ("...-1200.webp").
export const getResponsiveVariantPath = (path: string, width: ResponsiveVariantWidth): string => {
  if (VARIANT_SUFFIX_PATTERN.test(path)) return path.replace(VARIANT_SUFFIX_PATTERN, `-${width}`);
  const dotIndex = path.lastIndexOf(".");
  return `${path.slice(0, dotIndex)}-${width}${path.slice(dotIndex)}`;
};
