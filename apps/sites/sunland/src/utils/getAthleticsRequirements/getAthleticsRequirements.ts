import type { GetAthleticsRequirementsParams } from "./getAthleticsRequirements.types";

// The text for "Joining a team", or "" when staff have it switched off or have written nothing. "" hides the section.
export const getAthleticsRequirements = (params: GetAthleticsRequirementsParams): string => {
  const { isShown, markdown } = params;
  return isShown ? (markdown?.trim() ?? "") : "";
};
