import { SaveStatusState } from "~providers";

export const SAVE_STATUS_COPY = {
  [SaveStatusState.Idle]: "",
  [SaveStatusState.Saving]: "Saving…",
  [SaveStatusState.Saved]: "Saved to your draft",
  [SaveStatusState.Offline]: "Offline: changes will sync",
  [SaveStatusState.Error]: "Couldn't save.",
} as const satisfies Record<SaveStatusState, string>;

export const ALL_SAVED_COPY = "All changes saved";
export const RETRY_COPY = "Retry";
export const SAVE_STATUS_ICON_SIZE = 18;
