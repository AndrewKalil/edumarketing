export interface GalleryPhoto {
  id: string;
  schoolId: string;
  imageMediaId: string;
  categoryId: string | null;
  schoolYearId: string | null;
  title: string | null;
  caption: string | null;
  takenOn: string | null;
  homeSortOrder: number | null;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface GalleryCategory {
  id: string;
  name: string;
  sortOrder: number;
  archivedAt: string | null;
}

// Shape of the public_api.gallery_photos view, camelCased.
export interface GalleryPhotoSource {
  id: string;
  schoolId: string;
  categoryId: string | null;
  schoolYearId: string | null;
  title: string | null;
  caption: string | null;
  takenOn: string | null;
  sortOrder: number;
  homeSortOrder: number | null;
  isPinned: boolean;
  imagePath: string;
  imageAlt: string | null;
  imagePosition: string | null;
  width: number | null;
  height: number | null;
}

export interface MosaicPhotoInput {
  id: string;
  homeSortOrder: number | null;
  takenOn: string | null;
  sortOrder: number;
}

export interface GalleryYearVisibilitySource {
  schoolYearId: string | null;
}

export interface PinOrderSource {
  homeSortOrder: number | null;
}
