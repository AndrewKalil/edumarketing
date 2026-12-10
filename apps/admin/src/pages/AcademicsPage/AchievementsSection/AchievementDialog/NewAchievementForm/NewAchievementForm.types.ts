import type { NewAchievementValues } from "../AchievementDialog.types";

export interface NewAchievementFormProps {
  suggestions: string[];
  onCreate: (values: NewAchievementValues) => void;
}
