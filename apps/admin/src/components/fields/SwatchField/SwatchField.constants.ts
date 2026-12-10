import { CategoryColour } from "@edumarketing/domain";

export const SWATCH_FIELD_COLOURS: readonly CategoryColour[] = Object.values(CategoryColour);

export const SWATCH_FIELD_LABELS: Record<CategoryColour, string> = {
  [CategoryColour.Brand]: "School colour",
  [CategoryColour.Accent]: "School accent",
  [CategoryColour.Red]: "Red",
  [CategoryColour.Orange]: "Orange",
  [CategoryColour.Amber]: "Amber",
  [CategoryColour.Green]: "Green",
  [CategoryColour.Teal]: "Teal",
  [CategoryColour.Blue]: "Blue",
  [CategoryColour.Indigo]: "Indigo",
  [CategoryColour.Purple]: "Purple",
  [CategoryColour.Pink]: "Pink",
  [CategoryColour.Slate]: "Slate",
};

export const SWATCH_FIELD_CHECK_SIZE = 16;
export const SWATCH_FIELD_GROUP_LABEL = "Colour";
