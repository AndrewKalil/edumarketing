import { executeQuery } from "@kalortech/shared-logic";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";

import { GALLERY_CATEGORIES_VIEW, GALLERY_PHOTOS_VIEW } from "./gallery.constants";
import { compareGalleryPhotos } from "./gallery.utils";
import type { GalleryData, PublicGalleryCategory, PublicGalleryPhoto } from "./gallery.types";

// The views return only visible photos (live, not archived, described, current year or evergreen).
export const getGalleryPhotos = async (): Promise<PublicGalleryPhoto[]> => {
  const photos = await executeQuery<PublicGalleryPhoto[]>(
    supabase.from(GALLERY_PHOTOS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG),
  );
  return [...photos].sort(compareGalleryPhotos);
};

export const getGalleryCategories = async (): Promise<PublicGalleryCategory[]> => {
  const categories = await executeQuery<PublicGalleryCategory[]>(
    supabase.from(GALLERY_CATEGORIES_VIEW).select("id, name, sort_order").eq("school_slug", SCHOOL_SLUG),
  );
  return [...categories].sort((left, right) => left.sortOrder - right.sortOrder);
};

export const getGalleryData = async (): Promise<GalleryData> => {
  const [photos, categories] = await Promise.all([getGalleryPhotos(), getGalleryCategories()]);
  return { photos, categories };
};
