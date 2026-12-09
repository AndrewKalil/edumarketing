import type { Announcement, Person, PublicGalleryPhoto, SchoolEvent } from "~services";

export interface HomeData {
  announcements: Announcement[];
  events: SchoolEvent[];
  people: Person[];
  photos: PublicGalleryPhoto[];
}

export interface HomeView {
  heroAnnouncements: Announcement[];
  events: SchoolEvent[];
  students: Person[];
  welcome: Announcement | null;
  mosaicPhotos: PublicGalleryPhoto[];
}
