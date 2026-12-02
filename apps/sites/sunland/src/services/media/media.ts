import { MEDIA_FULL_WIDTH, MEDIA_VARIANT_WIDTH, getResponsiveVariantPath } from "@edumarketing/domain";

import { supabase } from "~integrations/supabase";

import { DOCUMENTS_BUCKET, IMAGES_BUCKET, RESPONSIVE_IMAGE_PATTERN } from "./media.constants";

export const getImageUrl = (path: string): string => supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;

export const getDocumentUrl = (path: string): string =>
  supabase.storage.from(DOCUMENTS_BUCKET).getPublicUrl(path).data.publicUrl;

export const getImageSrcSet = (path: string): string | undefined => {
  if (!RESPONSIVE_IMAGE_PATTERN.test(path)) return undefined;
  const medium = getImageUrl(getResponsiveVariantPath(path, MEDIA_VARIANT_WIDTH));
  return `${medium} ${MEDIA_VARIANT_WIDTH}w, ${getImageUrl(path)} ${MEDIA_FULL_WIDTH}w`;
};
