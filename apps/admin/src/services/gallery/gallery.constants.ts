export const GALLERY_TABLE = "gallery_photos";
export const GALLERY_CATEGORIES_TABLE = "gallery_categories";

export const GALLERY_QUERY_KEYS = {
  all: ["content", "gallery"],
  photos: (schoolId: string) => ["content", "gallery", "photos", schoolId],
  categories: (schoolId: string) => ["content", "gallery", "categories", schoolId],
};

// snake_case column names, as record_change expects.
export enum GalleryPhotoField {
  CategoryId = "category_id",
  SchoolYearId = "school_year_id",
  Title = "title",
  Caption = "caption",
  TakenOn = "taken_on",
  HomeSortOrder = "home_sort_order",
}

export enum GalleryCategoryField {
  Name = "name",
}
