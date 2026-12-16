import type { Announcement, Person, PublicDivision, PublicGalleryPhoto, SchoolEvent } from "~services";

import type { SchoolLeaderGroup } from "./SchoolLeadership";

export interface HomeData {
  announcements: Announcement[];
  events: SchoolEvent[];
  people: Person[];
  divisions: PublicDivision[];
  photos: PublicGalleryPhoto[];
}

export interface HomeView {
  heroAnnouncements: Announcement[];
  events: SchoolEvent[];
  schoolLeaders: SchoolLeaderGroup[];
  students: Person[];
  welcome: Announcement | null;
  mosaicPhotos: PublicGalleryPhoto[];
}
