export const DROPPED_NOTE_COPY = {
  dismiss: "Dismiss",
  message: (count: number): string =>
    `${count} ${count === 1 ? "change was" : "changes were"} already published and removed from your draft.`,
} as const;
