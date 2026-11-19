import type { MenuProps } from "antd";

import { EVENT_ACTIONS_COPY, EventAction } from "./EventActions.constants";
import type { GetEventMenuItemsOptions } from "./EventActions.types";

export const getEventMenuItems = (options: GetEventMenuItemsOptions): MenuProps["items"] => {
  const { isArchived, canDelete, isDeletable } = options;
  const items: MenuProps["items"] = [
    isArchived
      ? { key: EventAction.Restore, label: EVENT_ACTIONS_COPY.restore }
      : { key: EventAction.Archive, label: EVENT_ACTIONS_COPY.archive },
    { key: EventAction.Duplicate, label: EVENT_ACTIONS_COPY.duplicate },
  ];
  if (canDelete) {
    items.push({
      key: EventAction.Delete,
      danger: true,
      disabled: !isDeletable,
      label: isDeletable ? EVENT_ACTIONS_COPY.delete : EVENT_ACTIONS_COPY.deleteDisabled,
    });
  }
  return items;
};
