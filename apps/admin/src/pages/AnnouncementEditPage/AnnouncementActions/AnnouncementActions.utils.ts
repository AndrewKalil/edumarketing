import type { MenuProps } from "antd";

import { ANNOUNCEMENT_ACTIONS_COPY, AnnouncementAction } from "./AnnouncementActions.constants";
import type { GetAnnouncementMenuItemsOptions } from "./AnnouncementActions.types";

export const getAnnouncementMenuItems = (options: GetAnnouncementMenuItemsOptions): MenuProps["items"] => {
  const { isArchived, canDelete, isDeletable } = options;
  const items: MenuProps["items"] = [
    isArchived
      ? { key: AnnouncementAction.Restore, label: ANNOUNCEMENT_ACTIONS_COPY.restore }
      : { key: AnnouncementAction.Archive, label: ANNOUNCEMENT_ACTIONS_COPY.archive },
    { key: AnnouncementAction.Duplicate, label: ANNOUNCEMENT_ACTIONS_COPY.duplicate },
  ];
  if (canDelete) {
    items.push({
      key: AnnouncementAction.Delete,
      danger: true,
      disabled: !isDeletable,
      label: isDeletable ? ANNOUNCEMENT_ACTIONS_COPY.delete : ANNOUNCEMENT_ACTIONS_COPY.deleteDisabled,
    });
  }
  return items;
};
