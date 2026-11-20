import { object, string } from "yup";

export const LUNCH_ITEM_DRAWER_COPY = {
  newTitle: "New item",
  editTitle: "Edit item",
  save: "Save",
  cancel: "Cancel",
  delete: "Delete item",
  deleteConfirm: "Delete this item?",
  deleteOk: "Delete",
  nameRequired: "Enter a name for this item.",
  discardTitle: "Discard changes?",
  discardContent: "What you changed for this item will be lost.",
  discardOk: "Discard",
  discardCancel: "Keep editing",
} as const;

export const LUNCH_ITEM_DRAWER_TITLE_SEPARATOR = " · ";
export const LUNCH_ITEM_DRAWER_WIDTH = 448;
export const LUNCH_ITEM_DRAWER_ICON_SIZE = 16;
export const LUNCH_ITEM_IMAGE_FIELD = "imageMediaId";
// The drawer sits below the topbar, so the page title and actions stay reachable.
export const LUNCH_ITEM_DRAWER_ROOT_STYLE = { top: "var(--topbar-height)" } as const;

export const LUNCH_ITEM_FORM_SCHEMA = object({
  name: string().trim().required(LUNCH_ITEM_DRAWER_COPY.nameRequired),
});
