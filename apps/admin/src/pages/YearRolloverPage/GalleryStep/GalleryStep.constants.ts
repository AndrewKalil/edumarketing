export enum GalleryCarryChoice {
  Keep = "keep",
  Evergreen = "evergreen",
  LeaveBehind = "leave-behind",
}

export const GALLERY_STEP_THUMBNAIL_WIDTH = 1200;

export const GALLERY_STEP_COPY = {
  title: "Gallery photos",
  description: (yearLabel: string): string => `Choose what happens to the photos from ${yearLabel}. Photos you leave behind leave the website.`,
  keepAll: "Keep all",
  leaveAll: "Leave all",
  untitled: "Untitled photo",
  uncategorised: "No category",
  choiceLabel: (name: string): string => `What happens to ${name}`,
  stillOnHome: "Still shown on the home page",
  pinDropped: "Leaves the site; its home pin is dropped when the year changes",
  options: {
    [GalleryCarryChoice.Keep]: "Keep",
    [GalleryCarryChoice.Evergreen]: "Evergreen",
    [GalleryCarryChoice.LeaveBehind]: "Leave behind",
  },
  previousYear: "the current year",
};
