import type { Announcement, Person, PublicGalleryPhoto, SchoolEvent } from "~services";

export interface HomeData {
  announcements: Announcement[];
  events: SchoolEvent[];
  people: Person[];
  photos: PublicGalleryPhoto[];
}

export interface HomeView {
  announcements: Announcement[];
  pinned: Announcement | null;
  events: SchoolEvent[];
  students: Person[];
  principal: Person | null;
  mosaicPhotos: PublicGalleryPhoto[];
}
