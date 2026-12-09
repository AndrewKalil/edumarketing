import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { GALLERY_CATEGORIES_TABLE, GALLERY_TABLE } from "./gallery.constants";
import type { GalleryCategory, GalleryPhoto } from "./gallery.types";

// Every live photo of the school, archived included. The page hides the archived ones.
export const getGalleryPhotos = (schoolId: string): Promise<GalleryPhoto[]> =>
  executeQuery<GalleryPhoto[]>(
    supabase.from(GALLERY_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );

export const getGalleryCategories = (schoolId: string): Promise<GalleryCategory[]> =>
  executeQuery<GalleryCategory[]>(
    supabase.from(GALLERY_CATEGORIES_TABLE).select("*").eq("school_id", schoolId).order("sort_order", { ascending: true }),
  );
