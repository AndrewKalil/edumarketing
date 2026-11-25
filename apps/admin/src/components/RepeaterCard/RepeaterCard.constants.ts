export const REPEATER_SOFT_LIMIT = 12;
export const REPEATER_ICON_SIZE = 16;
export const REPEATER_TOAST_SECONDS = 6;
export const REPEATER_TOAST_KEY = "repeater-removed";

export enum RepeaterMenuKey {
  MoveUp = "move-up",
  MoveDown = "move-down",
  Duplicate = "duplicate",
  Remove = "remove",
}

export const REPEATER_COPY = {
  needsConfirming: "Needs confirming",
  moveUp: "Move up",
  moveDown: "Move down",
  duplicate: "Duplicate",
  remove: "Remove",
  actionsFor: (name: string) => `Actions for ${name}`,
  reorder: (name: string) => `Reorder ${name}`,
  moved: (position: number, total: number) => `Moved to position ${position} of ${total}`,
};
