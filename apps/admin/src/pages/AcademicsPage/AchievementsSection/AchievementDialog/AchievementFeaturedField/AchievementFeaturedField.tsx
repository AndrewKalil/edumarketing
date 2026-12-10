import { DisabledReason, SwitchField } from "~components";
import { ACHIEVEMENTS_TABLE, AchievementField } from "~services";

import { FEATURED_FIELD_COPY } from "../AchievementDialog.constants";
import type { AchievementFeaturedFieldProps } from "./AchievementFeaturedField.types";

// Mirrors the three-highlight cap for UX; the database enforces it.
export const AchievementFeaturedField = (props: AchievementFeaturedFieldProps) => {
  const { achievement, featuredCount, featuredMax, isBlocked } = props;

  return (
    <div className="flex flex-col gap-1">
      <DisabledReason reason={isBlocked ? FEATURED_FIELD_COPY.limitReached(featuredMax) : undefined}>
        <SwitchField
          label={FEATURED_FIELD_COPY.label}
          tableName={ACHIEVEMENTS_TABLE}
          rowId={achievement.id}
          field={AchievementField.IsFeatured}
          effectiveValue={achievement.isFeatured}
          isReadOnly={isBlocked}
        />
      </DisabledReason>
      {!isBlocked && (
        <span className="text-sm text-[color:var(--color-muted)]">
          {FEATURED_FIELD_COPY.usage(featuredCount, featuredMax)}
        </span>
      )}
    </div>
  );
};
