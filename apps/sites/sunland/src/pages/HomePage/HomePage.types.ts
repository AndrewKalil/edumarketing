import type { Announcement, Person, SchoolEvent } from "~services";

export interface HomeData {
  announcements: Announcement[];
  events: SchoolEvent[];
  people: Person[];
}

export interface HomeView {
  announcements: Announcement[];
  pinned: Announcement | null;
  events: SchoolEvent[];
  students: Person[];
  principal: Person | null;
}
