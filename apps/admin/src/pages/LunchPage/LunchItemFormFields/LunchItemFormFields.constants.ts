import { LUNCH_ITEM_KIND_LABELS } from "@edumarketing/domain";

export const LUNCH_ITEM_FORM_COPY = {
  photo: "Photo",
  name: "Name",
  kind: "Kind",
  price: "Price",
  special: "Special",
  dietaryTags: "Dietary tags",
  dietaryTagsPlaceholder: "Type a tag, then press Enter",
  description: "Description",
  day: "Day",
} as const;

export const LUNCH_ITEM_FORM_FIELDS = {
  name: "name",
  kind: "kind",
  price: "price",
  isSpecial: "isSpecial",
  dietaryTags: "dietaryTags",
  description: "description",
  weekday: "weekday",
  imageMediaId: "imageMediaId",
} as const;

export const LUNCH_ITEM_KIND_OPTIONS = Object.entries(LUNCH_ITEM_KIND_LABELS).map(([value, label]) => ({
  value,
  label,
}));

export const LUNCH_ITEM_DESCRIPTION_ROWS = 3;
