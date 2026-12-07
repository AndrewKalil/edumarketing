const plural = (count: number, noun: [string, string]): string => `${count} ${count === 1 ? noun[0] : noun[1]}`;

export const REVIEW_CHANGES_COPY = {
  title: "What changes",
  description: "Untick anything you want to leave as it is. Nothing goes live until you publish.",
  loading: "Counting what changes",
  archiveStudents: (count: number, year: string): string =>
    `Archive ${plural(count, ["student leader", "student leaders"])} from ${year}`,
  archiveBookLists: (count: number): string => `Archive ${plural(count, ["book list", "book lists"])}`,
  copyTerms: (count: number): string => `Copy ${plural(count, ["term", "terms"])} with blank dates`,
  makeCurrent: "Make the new year the current year",
  untouched: "Staff, teams, uniforms and admissions stay as they are.",
  previousYear: "the current year",
};
