import { SchoolBrandingField } from "~services";

export const BRAND_COLOUR_ROW_COPY = {
  title: "Brand colours",
  select: "Include this colour change",
  undo: "Undo colour changes",
};

// The columns a person recognises; theme_tokens travels with them unseen.
export const SHOWN_COLOUR_FIELDS = [
  { field: SchoolBrandingField.BrandPrimary, label: "Primary" },
  { field: SchoolBrandingField.BrandAccent, label: "Accent" },
];
