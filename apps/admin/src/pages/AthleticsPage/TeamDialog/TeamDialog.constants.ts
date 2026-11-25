export const TEAM_DIALOG_FOCUSABLE_SELECTOR =
  'input:not([tabindex="-1"]), button:not(:disabled), select, textarea, [tabindex]:not([tabindex="-1"])';
export const TEAM_DIALOG_MAX_WIDTH = "min(860px, calc(100vw - 16px))";
export const TEAM_DIALOG_ICON_SIZE = 16;

export const TEAM_DIALOG_COPY = {
  done: "Done",
  teamTitle: "Team",
  nameLabel: "Name",
  namePlaceholder: "Basketball",
  groupsLabel: "Groups",
  groupsPlaceholder: "Junior and senior, boys and girls",
  coachLabel: "Coach",
  archive: "Archive",
  restore: "Restore",
  delete: "Delete",
  deleteConfirm: "Delete this team? It has never been published.",
  deleteYes: "Delete",
  deleteNo: "Keep",
  previewLabel: "How this team appears on the website",
  previewTitle: "On the website",
  previewEmptyName: "Team name",
};

export const COACH_PICKER_COPY = {
  staffPlaceholder: "Choose a staff member",
  typedPlaceholder: "Coach name",
  typeName: "Type a name instead",
  chooseStaff: "Choose from staff",
  clear: "Clear coach",
  archivedWarning: "This person is archived. Choose another coach.",
  coachLine: (name: string) => `Coach ${name}`,
};
