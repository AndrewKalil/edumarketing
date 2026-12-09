export const CONFIRM_COPY = {
  title: "Ready to create the draft",
  description: "This records the changes below in your draft. You review and publish them on the Review screen.",
  year: (label: string, dates: string): string => `New year ${label} (${dates})`,
  makeCurrent: "It becomes the current year when published",
  keepCurrent: "The current year stays as it is",
  students: (count: number): string => `${count} student leader(s) archived`,
  bookLists: (count: number): string => `${count} book list(s) archived`,
  terms: (count: number): string => `${count} term(s) copied with blank dates`,
  gallery: (counts: { kept: number; evergreen: number; leftBehind: number }): string =>
    `Gallery: ${counts.kept} kept, ${counts.evergreen} evergreen, ${counts.leftBehind} left behind`,
  theme: (text: string): string => `Theme: ${text}`,
};
