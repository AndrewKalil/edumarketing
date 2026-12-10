import { LEDGER_COPY } from "~constants/copy/achievements";

import { AchievementFilter } from "../AchievementsPage.constants";

export const getEmptyText = (filter: AchievementFilter): string =>
  filter === AchievementFilter.Athletics ? LEDGER_COPY.emptyAthleticsText : LEDGER_COPY.emptyAcademicText;
