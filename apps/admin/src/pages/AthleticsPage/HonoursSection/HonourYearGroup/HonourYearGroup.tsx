import { SheetGroup, SortableList } from "~components";

import { HONOURS_COPY } from "../HonoursSection.constants";
import { useHonourYearGroup } from "./HonourYearGroup.hooks";
import type { HonourEntry } from "../HonoursSection.types";
import type { HonourYearGroupProps } from "./HonourYearGroup.types";

// One year: its label, how many honours it holds, and them in website order. Dragging reorders within the year.
export const HonourYearGroup = (props: HonourYearGroupProps) => {
  const { yearLabel, entries, isReadOnly, isDragDisabled } = props;
  const { renderItemHandler, getHandleLabelHandler, onReorderHandler, itemClassName, handleClassName } =
    useHonourYearGroup(props);

  return (
    <SheetGroup title={yearLabel} subtitle={HONOURS_COPY.yearCount(entries.length)}>
      <SortableList<HonourEntry>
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
