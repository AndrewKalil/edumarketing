// One text for every place that explains why a student is blocked: the modal, the roster, Review and the database error.
export const PERSON_CONSENT_REASON = "Can't be published until parental consent is recorded.";

export const CONSENT_CARD_COPY = {
  title: "Parental consent",
  checkboxLabel: "Parental consent for this student's name and photo on the website is recorded",
  noteLabel: "Note (optional)",
  notePlaceholder: "e.g. Form on file, signed by mother, 2 Sep 2026",
  help: "Don't upload consent forms here. Keep them in the school office.",
  recorded: (date: string) => `Recorded on ${date}.`,
};

export const REMOVE_CONSENT_COPY = {
  title: "Remove consent?",
  body: "This student will be taken off the website immediately.",
  confirm: "Remove consent",
  cancel: "Keep consent",
};
