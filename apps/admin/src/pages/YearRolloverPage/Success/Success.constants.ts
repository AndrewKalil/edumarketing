import { SchoolRoutePath } from "~constants";

export const SUCCESS_COPY = {
  title: (label: string): string => `${label} is in your draft`,
  description: "Nothing is live yet. Review each change, undo any you do not want, then publish.",
  review: "Review changes",
  nextSteps: "Next steps",
};

export const SUCCESS_NEXT_STEPS = [
  { label: "Add the term dates", path: SchoolRoutePath.TermDates },
  { label: "Upload the book lists", path: SchoolRoutePath.Documents },
  { label: "Add the student leaders", path: SchoolRoutePath.AcademicsPeople },
];
