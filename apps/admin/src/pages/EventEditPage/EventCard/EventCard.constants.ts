import { EVENT_CATEGORY_LABELS } from "@edumarketing/domain";

export const EVENT_CARD_COPY = {
  title: "Event",
  titleLabel: "Title",
  categoryLabel: "Category",
  placeLabel: "Place",
  placePlaceholder: "Where it happens",
  descriptionLabel: "Description",
  descriptionPlaceholder: "Optional. Markdown is supported.",
};

export const EVENT_DESCRIPTION_ROWS = 6;

export const EVENT_CATEGORY_SELECT_OPTIONS = Object.entries(EVENT_CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));
