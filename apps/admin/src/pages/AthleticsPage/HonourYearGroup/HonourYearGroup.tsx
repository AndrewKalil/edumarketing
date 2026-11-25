import { SortableList } from "~components";

import { ATHLETICS_PAGE_COPY } from "../AthleticsPage.constants";
import { useHonourYearGroup } from "./HonourYearGroup.hooks";
import type { HonourEntry } from "../AthleticsPage.types";
import type { HonourYearGroupProps } from "./HonourYearGroup.types";

// One year of the ledger: the year sits on an accent rail and its honours hang beneath. Dragging only reorders within
// the year, the way the website lists them.
export const HonourYearGroup = (props: HonourYearGroupProps) => {
  const { yearLabel, honours } = props;
  const { renderItemHandler, getHandleLabelHandler, onReorderHandler } = useHonourYearGroup(props);

  return (
    <section
      aria-label={ATHLETICS_PAGE_COPY.groupLabel(yearLabel)}
      className="flex flex-col gap-3 border-0 border-l-2 border-solid border-[color:var(--color-accent)] pl-4"
    >
      <h3 className="m-0 text-lg font-semibold tabular-nums text-[color:var(--color-primary)]">{yearLabel}</h3>
      <SortableList<HonourEntry>
        items={honours}
        variant="plain"
        renderItem={renderItemHandler}
        getHandleLabel={getHandleLabelHandler}
        onReorder={onReorderHandler}
      />
    </section>
  );
};
