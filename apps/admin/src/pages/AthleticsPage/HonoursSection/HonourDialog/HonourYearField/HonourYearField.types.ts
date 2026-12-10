import type { Honour } from "~services";

export interface HonourYearFieldProps {
  honour: Honour;
  // Labels worth offering, current year first, newest after.
  suggestions: string[];
}
