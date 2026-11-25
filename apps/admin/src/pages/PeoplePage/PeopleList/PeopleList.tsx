import { SortableList } from "~components";

import { usePeopleList } from "./PeopleList.hooks";
import type { PeopleListProps, PersonListItem } from "./PeopleList.types";

// The people of one tab in website order. Drag a row's handle (or use the keyboard) to reorder.
export const PeopleList = (props: PeopleListProps) => {
  const { isReorderDisabled } = props;
  const { items, renderItemHandler, getHandleLabelHandler, onReorderHandler } = usePeopleList(props);

  return (
    <SortableList<PersonListItem>
      items={items}
      variant="plain"
      isDisabled={isReorderDisabled}
      renderItem={renderItemHandler}
      getHandleLabel={getHandleLabelHandler}
      onReorder={onReorderHandler}
    />
  );
};
