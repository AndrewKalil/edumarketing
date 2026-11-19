import { EventDisplayStatus } from "~services";

export const EVENT_EDIT_PAGE_COPY = {
  newTitle: "New event",
  loading: "Loading event",
  notFound: "This event doesn't exist, or it was deleted.",
  backToList: "Back to events",
};

// One sentence under the title saying who can see the event.
export const EVENT_VISIBILITY_SENTENCES: Record<EventDisplayStatus, string> = {
  [EventDisplayStatus.Draft]: "Not on the website until you publish your changes.",
  [EventDisplayStatus.Upcoming]: "Shown on the website's calendar.",
  [EventDisplayStatus.Past]: "This event is over. The website shows it as a past event.",
  [EventDisplayStatus.Hidden]: "Hidden from the website. It stays here in the admin.",
  [EventDisplayStatus.Archived]: "Archived. Not shown on the website.",
};
