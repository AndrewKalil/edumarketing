import { Button, Dropdown } from "antd";
import { Ellipsis } from "lucide-react";

import { ANNOUNCEMENT_ACTIONS_COPY } from "./AnnouncementActions.constants";
import { useAnnouncementActions } from "./AnnouncementActions.hooks";
import type { AnnouncementActionsProps } from "./AnnouncementActions.types";

export const AnnouncementActions = (props: AnnouncementActionsProps) => {
  const { menuItems, onMenuClickHandler } = useAnnouncementActions(props);

  return (
    <Dropdown menu={{ items: menuItems, onClick: onMenuClickHandler }} trigger={["click"]}>
      <Button aria-label={ANNOUNCEMENT_ACTIONS_COPY.menuLabel} icon={<Ellipsis aria-hidden="true" />} />
    </Dropdown>
  );
};
