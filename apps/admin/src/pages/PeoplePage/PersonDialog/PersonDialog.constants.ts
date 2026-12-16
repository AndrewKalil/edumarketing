export const PERSON_DIALOG_FOCUSABLE_SELECTOR = 'input:not([tabindex="-1"]), button:not(:disabled), select, textarea, [tabindex]:not([tabindex="-1"])';
export const PERSON_DIALOG_MAX_WIDTH = "min(860px, calc(100vw - 16px))";
export const PERSON_DIALOG_ICON_SIZE = 16;

export const PERSON_DIALOG_COPY = {
  detailsTitle: "Details",
  studentDetailsTitle: "Student leader",
  honorificLabel: "Honorific",
  honorificNone: "None",
  nameLabel: "Name",
  namePlaceholder: "Full name",
  pluralLabel: "This card is for more than one person",
  pluralNamesLabel: "Names",
  pluralNamesPlaceholder: "Every name, with any titles",
  roleLabel: "Role",
  roleHint: "Worded by gender: Head girl / Head boy.",
  genderLabel: "Gender",
  divisionLabel: "Division",
  divisionPlaceholder: "Choose a division",
  schoolYearLabel: "School year",
  showOnSiteLabel: "Show on website",
  bioLabel: "About",
  bioHint: "A short bio. The courses taught are listed beside it on the Teachers page.",
  photoLabel: "Photo",
  removePhoto: "Remove photo",
  titleLabel: "Title shown on the website",
  useAutomaticTitle: "Use automatic title",
  principalWarning: (name: string) => `${name} is already the principal. The home page shows the first principal in the list.`,
  archive: "Archive",
  restore: "Restore",
  delete: "Delete",
  deleteConfirm: "Delete this person? They have never been published.",
  deleteYes: "Delete",
  deleteNo: "Keep",
  previewLabel: "How this person appears on the website",
  previewTitle: "On the website",
  previewEmptyName: "Name",
};

// A hint under the name when the person is archived: staff restore them from here.
export const PERSON_ARCHIVED_NOTE = "Archived people are not on the website. Restore to bring them back.";
