import { Button } from "antd";
import { Plus } from "lucide-react";

import { ACHIEVEMENT_ICON_SIZE, ACHIEVEMENTS_EMPTY_COPY } from "../AchievementsSection.constants";
import type { AchievementsEmptyStateProps } from "./AchievementsEmptyState.types";

// Nothing here yet: says what an achievement is and offers the first step.
export const AchievementsEmptyState = (props: AchievementsEmptyStateProps) => {
  const { isReadOnly, onAdd } = props;

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{ACHIEVEMENTS_EMPTY_COPY.title}</h2>
      <p className="m-0 max-w-[48ch] text-sm text-[color:var(--color-muted)]">{ACHIEVEMENTS_EMPTY_COPY.hint}</p>
      <Button
        type="primary"
        disabled={isReadOnly}
        icon={<Plus size={ACHIEVEMENT_ICON_SIZE} aria-hidden="true" />}
        onClick={onAdd}
      >
        {ACHIEVEMENTS_EMPTY_COPY.action}
      </Button>
    </div>
  );
};
