import type { Achievement } from "~services";

export interface YearLabelFieldProps {
  achievement: Achievement;
  // Labels worth offering, current year first, newest after.
  suggestions: string[];
}
