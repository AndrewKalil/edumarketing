export const REPEATER_SOFT_LIMIT = 12;
export const REPEATER_ICON_SIZE = 16;
export const REPEATER_TOAST_SECONDS = 6;
export const REPEATER_TOAST_KEY = "repeater-removed";
export const REPEATER_MARKDOWN_ROWS = 3;

// The line above the first label that holds the "Needs confirming" chip. Always there, so a row never changes height.
export const REPEATER_CHIP_LINE_CLASS = "flex min-h-[22px] justify-end";
// Centre the drag handle and the number badge on the first input, which sits below the chip line and the label.
export const REPEATER_HANDLE_OFFSET_CLASS = "mt-[62px]";
export const REPEATER_BADGE_OFFSET_CLASS = "mt-[50px]";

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
