import { SheetGroup, SortableList } from "~components";

import { ACHIEVEMENTS_COPY } from "../AchievementsSection.constants";
import { useAchievementYearGroup } from "./AchievementYearGroup.hooks";
import type { AchievementEntry } from "../AchievementsSection.types";
import type { AchievementYearGroupProps } from "./AchievementYearGroup.types";

// One year: its label, how many achievements it holds, and them in website order. Dragging reorders within the year.
export const AchievementYearGroup = (props: AchievementYearGroupProps) => {
  const { yearLabel, entries, isReadOnly, isDragDisabled } = props;
  const { renderItemHandler, getHandleLabelHandler, onReorderHandler, itemClassName, handleClassName } =
    useAchievementYearGroup(props);

  return (
    <SheetGroup title={yearLabel} subtitle={ACHIEVEMENTS_COPY.yearCount(entries.length)}>
      <SortableList<AchievementEntry>
        items={entries}
        variant="row"
        itemClassName={itemClassName}
        handleClassName={handleClassName}
        isDisabled={isReadOnly || isDragDisabled}
        getHandleLabel={getHandleLabelHandler}
        renderItem={renderItemHandler}
        onReorder={onReorderHandler}
      />
    </SheetGroup>
  );
};
