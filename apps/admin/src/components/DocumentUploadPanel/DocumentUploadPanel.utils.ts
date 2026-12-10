import type { GetTypeValuesOptions } from "./DocumentUploadPanel.types";

// The type a new document starts with: the type the screen asked for, otherwise nothing (the setup modal asks).
export const getTypeValues = (options: GetTypeValuesOptions): Record<string, string> => {
  const { presetType } = options;
  if (presetType !== undefined) return { type: presetType };
  return {};
};
