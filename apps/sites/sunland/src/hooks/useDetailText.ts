import { useCallback } from "react";
import { resolveSchoolDetails } from "@edumarketing/domain";

import { useSchool } from "~providers";

import type { UseDetailTextResult } from "./useDetailText.types";

// Turns list text into what visitors read, using the school's published details.
export const useDetailText = (): UseDetailTextResult => {
  const school = useSchool();

  const toText = useCallback((text: string) => resolveSchoolDetails({ text, details: school }), [school]);
  const toMarkdown = useCallback(
    (text: string) => resolveSchoolDetails({ text, details: school, isMarkdown: true }),
    [school],
  );

  return { toText, toMarkdown };
};
