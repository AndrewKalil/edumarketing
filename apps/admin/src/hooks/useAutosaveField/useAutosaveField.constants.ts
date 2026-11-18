export enum AutosaveMode {
  // Saves when the field loses focus and the value changed: text, textarea, markdown, number.
  Blur = "blur",
  // Saves on every discrete change: select, switch, date and time pickers.
  Change = "change",
}

export const AUTOSAVE_COPY = {
  invalidValue: "This value isn't valid.",
};
