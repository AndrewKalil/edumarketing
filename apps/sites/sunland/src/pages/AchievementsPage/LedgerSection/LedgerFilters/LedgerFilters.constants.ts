import { LEDGER_COPY } from "~constants/copy/achievements";

import { AchievementFilter } from "../../AchievementsPage.constants";

export const LEDGER_FILTER_OPTIONS = [
  { filter: AchievementFilter.All, label: LEDGER_COPY.all },
  { filter: AchievementFilter.Academic, label: LEDGER_COPY.academic },
  { filter: AchievementFilter.Athletics, label: LEDGER_COPY.athletics },
];
